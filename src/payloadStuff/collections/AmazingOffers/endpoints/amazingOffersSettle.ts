import { Endpoint } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { getLocalApi } from "@/lib/getLocalApi";
import { AmazingOffersInvoice } from "@/payload-types";

const amazingOffersSettle: Endpoint = {
  path: "/amazing-offers/settle",
  method: "post",
  handler: async (req) => {
    if (!req.user) {
      return Response.json({ message: "عملیات غیر مجاز" }, { status: 403 });
    }

    const userRole = new RoleChecker(req.user?.roles);
    if (!userRole.isUserL2()) {
      return Response.json({ message: "عملیات غیر مجاز" }, { status: 403 });
    }

    try {
      const data = await req.json();
      const invoiceId = data?.invoice;

      if (!invoiceId) {
        return Response.json({ message: "فاکتور انتخاب نشده است" }, { status: 400 });
      }

      const localApi = await getLocalApi();
      // Get the invoice
      const invoiceDoc = (await localApi.findByID({
        collection: "amazingOffersInvoice",
        id: invoiceId,
      })) as AmazingOffersInvoice;

      if (!invoiceDoc) {
        return Response.json({ message: "فاکتور یافت نشد" }, { status: 404 });
      }

      // Check inventory
      if (invoiceDoc?.buyer?.id !== req.user.id) {
        return Response.json(
          { message: "شما میتوانید فقط خود خریدار خود را تسویه کنید" },
          { status: 400 },
        );
      }

      await localApi.update({
        collection: "amazingOffersInvoice",
        id: invoiceId,
        data: {
          state: "settled",
          paidAmount: Number(invoiceDoc?.paidAmount) + Number(invoiceDoc?.remainingAmount),
          remainingAmount: 0,
          settledPaymentInfo: {
            paymentDate: new Date().toISOString(),
            paymentAmount: Number(invoiceDoc?.remainingAmount),
            trackingCode: "1234567890",
            paymentGateway: "zarinpal",
          },
        },
      });

      return Response.json({
        orderCode: invoiceDoc.orderCode,
        status: "success",
      });
    } catch (error) {
      console.error("Purchase error:", error);
      return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
    }
  },
};

export default amazingOffersSettle;

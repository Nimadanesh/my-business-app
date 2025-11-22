import { Endpoint } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { getLocalApi } from "@/lib/getLocalApi";
import { OrderFormInvoice } from "@/payload-types";

const orderFormSettle: Endpoint = {
  path: "/order-form/settle",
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
        collection: "orderFormInvoice",
        id: invoiceId,
      })) as OrderFormInvoice;

      if (!invoiceDoc) {
        return Response.json({ message: "فاکتور یافت نشد" }, { status: 404 });
      }

      // Check if user is the buyer
      if (invoiceDoc?.buyer?.id !== req.user.id) {
        return Response.json({ message: "سفارش متعلق به شما نمی‌باشد" }, { status: 400 });
      }

      const remainingAmount =
        Number(invoiceDoc?.paymentAmount) - Number(invoiceDoc?.paidAmount || 0);

      await localApi.update({
        collection: "orderFormInvoice",
        id: invoiceId,
        data: {
          state: "in-production-line",
          paidAmount: Number(invoiceDoc?.paidAmount || 0) + remainingAmount,
          settledPaymentInfo: {
            paymentDate: new Date().toISOString(),
            paymentAmount: remainingAmount,
            trackingCode: "1234567890",
            paymentGateway: "zarinpal",
          },
        },
      });

      return Response.json({
        orderCode: invoiceDoc.orderCode,
        status: "success",
        message: "پرداخت با موفقیت انجام شد",
      });
    } catch (error) {
      console.error("Settle error:", error);
      return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
    }
  },
};

export default orderFormSettle;

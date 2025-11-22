import { Endpoint } from "payload";
import { getLocalApi } from "@/lib/getLocalApi";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { object, string } from "zod";

const requestBodySchema = object({
  inquryId: string().min(1, "شناسه سفارش انتخاب نشده است"),
});

const orderFormReInquiry: Endpoint = {
  path: "/order-form/re-inquiry",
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
      if (!req.json) {
        return Response.json(
          {
            message: "درخواست نامعتبر است",
            error: "No JSON body provided",
          },
          {
            status: 400,
          },
        );
      }

      const data = await req.json();
      const parsedData = requestBodySchema.safeParse(data);

      if (!parsedData.success) {
        console.error(
          "[Order Form] Validation errors:",
          JSON.stringify(parsedData.error.format(), null, 2),
        );
        return Response.json(
          {
            message: "درخواست نامعتبر است",
            errors: parsedData.error.format(),
          },
          {
            status: 400,
          },
        );
      }

      const { inquryId } = parsedData.data;

      const localApi = await getLocalApi();

      const invoice = await localApi.find({
        collection: "orderFormInvoice",
        where: {
          and: [
            {
              id: {
                equals: inquryId,
              },
            },
            {
              buyer: {
                equals: req.user.id,
              },
            },
          ],
        },
      });
      console.log(` invoice:`, invoice);

      if (invoice.docs.length === 0) {
        return Response.json({ message: "سفارش یافت نشد" }, { status: 404 });
      }

      const updatedInvoice = await localApi.update({
        collection: "orderFormInvoice",
        id: inquryId,
        data: {
          ...invoice.docs[0],
          state: "wating-for-answer",
        },
      });

      return Response.json({
        orderCode: updatedInvoice.orderCode,
        status: "success",
        message: "عملیات با موفقیت انجام شد",
      });
    } catch (error) {
      console.error("Re-inquiry request error:", error);
      return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
    }
  },
};
export default orderFormReInquiry;

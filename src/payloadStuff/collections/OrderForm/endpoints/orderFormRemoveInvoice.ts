import { Endpoint, Where } from "payload";
import { getLocalApi } from "@/lib/getLocalApi";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { object, string } from "zod";

const requestBodySchema = object({
  inquryId: string().min(1, "شناسه سفارش انتخاب نشده است"),
});

const orderFormRemoveInvoice: Endpoint = {
  path: "/order-form/remove-invoice",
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

      const query: Where = {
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
      };

      const invoice = await localApi.find({
        collection: "orderFormInvoice",
        where: query,
      });

      if (invoice.docs.length === 0) {
        return Response.json({ message: "سفارش یافت نشد" }, { status: 404 });
      }

      const deletedInvoice = await localApi.delete({
        collection: "orderFormInvoice",
        where: query,
      });

      return Response.json({
        status: "success",
        message: "سفارش حذف شد",
        deletedInvoice,
      });
    } catch (error) {
      console.error("Remove invoice error:", error);
      return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
    }
  },
};
export default orderFormRemoveInvoice;

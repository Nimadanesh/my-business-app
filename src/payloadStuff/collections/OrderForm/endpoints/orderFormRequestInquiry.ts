import { Endpoint } from "payload";
import { getLocalApi } from "@/lib/getLocalApi";
import { OrderFormInvoice } from "@/payload-types";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { array, number, object, string } from "zod";

const requestBodySchema = object({
  items: array(
    object({
      product: string().min(1, "محصول انتخاب نشده است"),
      colorName: string().min(1, "نام رنگ انتخاب نشده است"),
      colorValue: string().min(1, "مقدار رنگ انتخاب نشده است"),
      thickness: number().nullable(),
      count: number().min(1, "تعداد نامعتبر است"),
      length: number().nullable(),
      descriptions: string().nullable(),
    }),
  ).min(1, "حداقل یک آیتم باید انتخاب شود"),
  shippingMethod: string().min(1, "روش تحویل انتخاب نشده است"),
  requestedProductionDate: string().datetime("تاریخ درخواستی تولید نامعتبر است"),
  address: string().nullable(),
  latitude: number().nullable(),
  longitude: number().nullable(),
});

const orderFormRequestInquiry: Endpoint = {
  path: "/order-form/request-inquiry",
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
      console.log(` data:`, data);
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

      const { items, shippingMethod, requestedProductionDate, address, latitude, longitude } =
        parsedData.data;

      const localApi = await getLocalApi();

      const invoice = await localApi.create({
        collection: "orderFormInvoice",
        data: {
          buyer: req.user.id,
          items: items.map((item) => ({
            product: item.product,
            colorName: item.colorName,
            colorValue: item.colorValue,
            thickness: item.thickness,
            count: item.count,
            length: item.length,
            descriptions: item.descriptions,
          })),
          shippingMethod: shippingMethod as OrderFormInvoice["shippingMethod"],
          requestedProductionDate,
          address,
          latitude,
          longitude,
        },
      });

      return Response.json({
        orderCode: invoice.orderCode,
        status: "success",
      });
    } catch (error) {
      console.error("Register an inquiry request error:", error);
      return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
    }
  },
};
export default orderFormRequestInquiry;

import { Endpoint } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { getLocalApi } from "@/lib/getLocalApi";
import { AmazingOffersInvoice } from "@/payload-types";

const customAmazingOffers: Endpoint = {
  path: "/amazing-offers/custom",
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
      const productId = data?.productId;
      const count = data?.count;
      const height = data?.height;
      const description = data?.description;

      if (!productId) {
        return Response.json({ message: "محصول انتخاب نشده است" }, { status: 400 });
      }

      if (!count || count < 1) {
        return Response.json({ message: "تعداد نامعتبر است" }, { status: 400 });
      }

      if (!height || height < 1) {
        return Response.json({ message: "طول پانل نامعتبر است" }, { status: 400 });
      }

      const localApi = await getLocalApi();

      // Get the offer
      const product = await localApi.findByID({
        collection: "products",
        id: productId,
      });

      if (!product) {
        return Response.json({ message: "محصول یافت نشد" }, { status: 404 });
      }

      // // Check inventory
      // if (!offer.inventory || offer.inventory < quantity) {
      //   return Response.json({ message: 'موجودی کافی نیست!' }, { status: 400 })
      // }

      const invoice = (await localApi.create({
        collection: "amazingOffersCustomInvoice",
        data: {
          product: product.id,
          buyer: req.user.id,
          state: "sent",
          count: count,
          height: height,
          description: description,
        },
      })) as AmazingOffersInvoice;

      return Response.json({
        status: "success",
      });
    } catch (error) {
      console.error("Purchase error:", error);
      return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
    }
  },
};

export default customAmazingOffers;

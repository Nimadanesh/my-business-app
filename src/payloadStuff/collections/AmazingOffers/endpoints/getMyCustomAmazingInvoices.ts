import { Endpoint } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { getLocalApi } from "@/lib/getLocalApi";

const getMyCustomAmazingInvoices: Endpoint = {
  path: "/amazing-offers/get-my-custom-invoices",
  method: "get",
  handler: async (req) => {
    if (!req.user) {
      return Response.json({ message: "عملیات غیر مجاز" }, { status: 403 });
    }

    const userRole = new RoleChecker(req.user?.roles);
    if (!userRole.isUserL2()) {
      return Response.json({ message: "عملیات غیر مجاز" }, { status: 403 });
    }

    try {
      const localApi = await getLocalApi();

      const invoices = await localApi.find({
        collection: "amazingOffersCustomInvoice",
        depth: 2,
        sort: "-createdAt",
        where: {
          and: [
            {
              buyer: {
                equals: req.user.id,
              },
            },
          ],
        },
      });

      return Response.json({
        status: "success",
        data: invoices.docs || [],
      });
    } catch (error) {
      console.error("Get invoices error:", error);
      return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
    }
  },
};

export default getMyCustomAmazingInvoices;

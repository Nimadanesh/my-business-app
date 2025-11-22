import { Endpoint } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { getLocalApi } from "@/lib/getLocalApi";
import { AmazingOffersInvoice } from "@/payload-types";

const amazingOffersPurchase: Endpoint = {
  path: "/amazing-offers/purchase",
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
      const offerId = data?.offer;
      const quantity = data?.quantity;

      if (!offerId) {
        return Response.json({ message: "محصول انتخاب نشده است" }, { status: 400 });
      }

      if (!quantity || quantity < 1) {
        return Response.json({ message: "تعداد نامعتبر است" }, { status: 400 });
      }

      const localApi = await getLocalApi();

      // Get the offer
      const offer = await localApi.findByID({
        collection: "amazingOffers",
        id: offerId,
      });

      if (!offer) {
        return Response.json({ message: "محصول یافت نشد" }, { status: 404 });
      }

      // Check inventory
      if (!offer.inventory || offer.inventory < quantity) {
        return Response.json({ message: "موجودی کافی نیست" }, { status: 400 });
      }

      // Calculate price
      const price = offer.price || 0;
      const discount = offer.discount || 0;
      const finalPrice = price * (1 - discount / 100) * quantity;
      // const finalPrice = price * (1 - discount / 100) * quantity * 0.2

      // Create invoice
      const invoice = (await localApi.create({
        collection: "amazingOffersInvoice",
        data: {
          offer: offer.id,
          buyer: req.user.id,
          state: "open",
          paymentAmount: finalPrice,
          paidAmount: finalPrice * 0.2, // users should pay 20% at first for insurance
          remainingAmount: finalPrice - finalPrice * 0.2,
          quantity: quantity,
          openPaymentInfo: {
            paymentDate: new Date().toISOString(),
            paymentAmount: finalPrice * 0.2,
            trackingCode: "1234567890",
            paymentGateway: "zarinpal",
          },
        },
      })) as AmazingOffersInvoice;

      // Update inventory
      await localApi.update({
        collection: "amazingOffers",
        id: offerId,
        data: {
          inventory: offer.inventory - quantity,
        },
      });

      // const zarinpal = new ZarinPal({
      //   merchantId: process.env.ZARINPAL_MERCHANT_ID,
      //   sandbox: process.env.ZARINPAL_SANDBOX === 'true',
      //   accessToken: process.env.ZARINPAL_ACCESS_TOKEN,
      // });

      // try {
      //   const response = await zarinpal.payments.create({
      //     amount: finalPrice * 1000,
      //     callback_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/features/amazing-offers/purchase/${invoice.id}`,
      //     description: `پرداخت فاکتور ${invoice?.offer?.product?.title}`,
      //   });
      //
      // } catch (error) {
      //   console.error(error);
      // }

      // const paymentUrl = response?.data?.link

      return Response.json({
        orderCode: invoice.orderCode,
        status: "success",
      });
    } catch (error) {
      console.error("Purchase error:", error);
      return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
    }
  },
};

export default amazingOffersPurchase;

// storage-adapter-import-placeholder
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

// TODO: Decrease imports by using index technique for each category of modules
import { seoPlugin } from "@payloadcms/plugin-seo";
import { s3Storage } from "@payloadcms/storage-s3";
import { fa } from "@payloadcms/translations/languages/fa";
import { AmazingOffers } from "./payloadStuff/collections/AmazingOffers/collections/AmazingOffers";
import { AmazingOffersInvoice } from "./payloadStuff/collections/AmazingOffers/collections/AmazingOffersInvoice";
import { CustomAmazingOffersInvoice } from "./payloadStuff/collections/AmazingOffers/collections/CustomAmazingOffersInvoice";
import amazingOffersPurchase from "./payloadStuff/collections/AmazingOffers/endpoints/amazingOffersPurchase";
import amazingOffersSettle from "./payloadStuff/collections/AmazingOffers/endpoints/amazingOffersSettle";
import customAmazingOffers from "./payloadStuff/collections/AmazingOffers/endpoints/customAmazingOffers";
import getMyAmazingInvoices from "./payloadStuff/collections/AmazingOffers/endpoints/getMyAmazingInvoices";
import getMyAmazingInvoicesCustom from "./payloadStuff/collections/AmazingOffers/endpoints/getMyCustomAmazingInvoices";
import { Media } from "./payloadStuff/collections/Media";
import { Avatars } from "./payloadStuff/collections/Avatars";
import { OrderFormInvoice } from "./payloadStuff/collections/OrderForm/collections/OrderFormInvoice";
import orderFormGetMyInvoices from "./payloadStuff/collections/OrderForm/endpoints/orderFormGetMyInvoices";
import orderFormRequestInquiry from "./payloadStuff/collections/OrderForm/endpoints/orderFormRequestInquiry";
import orderFormReInquiry from "./payloadStuff/collections/OrderForm/endpoints/orderFormReInquiry";
import { PreInvoices } from "./payloadStuff/collections/PreInvoices/PreInvoices";
import { PriceChanges } from "./payloadStuff/collections/PriceChanges";
import { Products } from "./payloadStuff/collections/Products";
import { ProductCategories } from "./payloadStuff/collections/ProductsCategories";
import { ProductsInsulations } from "./payloadStuff/collections/ProductsInsulations";
import { RoofTypes } from "./payloadStuff/collections/RoofTypes";
import { Solutions } from "./payloadStuff/collections/Solutions";
import { Tutorials } from "./payloadStuff/collections/Tutorials";
import { Users } from "./payloadStuff/collections/Users/Users";
import { otpAuthenticate } from "./payloadStuff/endpoints/auth/otp/otpAuthenticate";
import { verifyOtp } from "./payloadStuff/endpoints/auth/otp/otpVerify";
import { AppSetting } from "./payloadStuff/globals/AppSetting";
import orderFormRemoveInvoice from "./payloadStuff/collections/OrderForm/endpoints/orderFormRemoveInvoice";
import orderFormSettle from "./payloadStuff/collections/OrderForm/endpoints/orderFormSettle";
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "",
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || "",
  }),
  admin: {
    user: Users.slug,
    avatar: "default",
    autoLogin:
      process.env.ENABLE_AUTOLOGIN === "true"
        ? {
            email: process.env.AUTOLOGIN_ADMIN_EMAIL,
            password: process.env.AUTOLOGIN_ADMIN_PASSWORD,
            prefillOnly: true,
          }
        : false,
    meta: {
      titleSuffix: "| پنل ادمین",
      description: "پنل ادمین",
      icons: [
        {
          rel: "icon",
          type: "image/ico",
          url: "/admin_favicon.ico",
        },
      ],
      defaultOGImageType: "off",
    },
    components: {
      graphics: {
        Logo: {
          path: "@/components/admin/LoginPageLogo",
        },
        Icon: {
          path: "@/components/admin/BreadCrumbsIcon",
        },
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: "fa",
    supportedLanguages: { fa },
  },
  cors: [process.env.NEXT_PUBLIC_SERVER_URL || ""].filter(Boolean),
  csrf: [process.env.NEXT_PUBLIC_SERVER_URL || ""].filter(Boolean),
  collections: [
    Products,
    PriceChanges,
    PreInvoices,
    AmazingOffers,
    AmazingOffersInvoice,
    CustomAmazingOffersInvoice,
    OrderFormInvoice,
    Tutorials,
    Media,
    Avatars,
    Users,
    Solutions,
    ProductCategories,
    RoofTypes,
    ProductsInsulations,
  ],
  globals: [AppSetting],
  endpoints: [
    // Auth
    otpAuthenticate,
    verifyOtp,
    // Amazing Offers
    amazingOffersPurchase,
    getMyAmazingInvoices,
    amazingOffersSettle,
    customAmazingOffers,
    getMyAmazingInvoicesCustom,
    // Online Form
    orderFormRequestInquiry,
    orderFormGetMyInvoices,
    orderFormReInquiry,
    orderFormRemoveInvoice,
    orderFormSettle,
  ],
  sharp,
  editor: lexicalEditor({}),
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  plugins: [
    seoPlugin({
      collections: ["news", "products", "tutorials"],
      uploadsCollection: "media",
      generateTitle: ({ doc }) => doc.title,
      generateDescription: ({ doc }) => doc.plaintext,
      generateURL: ({ doc, collectionSlug }) =>
        `${process.env.NEXT_PUBLIC_SERVER_URL}/${collectionSlug}/${doc.slug}`,
      tabbedUI: true,
    }),
    s3Storage({
      collections: {
        media: {
          prefix: "panelhub/media",
        },
        avatars: {
          prefix: "panelhub/avatars",
        },
      },
      bucket: process.env.S3_BUCKET || "",
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
        },
        region: "default",
        endpoint: process.env.S3_ENDPOINT || "",
        // ... Other S3 configuration
      },
    }),
  ],
});

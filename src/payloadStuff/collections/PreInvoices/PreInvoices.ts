import type { CollectionConfig } from "payload";
import { admins } from "@/payloadStuff/access/admins";
import readPreInvoice from "./access/read";
import create from "./access/create";
import updateAndDeletePreorder from "./access/updateAndDelete";

export const PreInvoices: CollectionConfig = {
  slug: "pre-invoices",
  labels: {
    singular: "پیش فاکتور",
    plural: "📜 پیش فاکتور ها",
  },
  admin: {
    useAsTitle: "by",
    description: "پیش فاکتور های ثبت شده توسط کاربران",
    defaultColumns: [
      "by",
      "solution",
      "roofType",
      "roofSelectedProduct",
      "roofForm",
      "wallSelectedProduct",
      "updatedAt",
    ],
  },
  defaultSort: "updatedAt",
  access: {
    read: readPreInvoice,
    create: create,
    update: updateAndDeletePreorder,
    delete: updateAndDeletePreorder,
    admin: admins,
  },
  fields: [
    {
      name: "by",
      type: "relationship",
      relationTo: "users",
      required: true,
      label: "توسط",
    },
    {
      name: "solution",
      type: "relationship",
      relationTo: "solutions",
      label: "کاربری",
    },
    {
      name: "roofType",
      type: "relationship",
      relationTo: "roofTypes",
      label: "نوع سقف",
    },
    {
      name: "dimensions",
      type: "group",
      label: "ابعاد",
      fields: [
        {
          name: "A",
          type: "number",
          label: "ارتفاع دهانه",
        },
        {
          name: "B",
          type: "number",
          label: "ارتفاع تاج",
        },
        {
          name: "C",
          type: "number",
          label: "عرض دهانه",
        },
        {
          name: "D",
          type: "number",
          label: "طول سالن",
        },
        {
          name: "B1",
          type: "number",
        },
        {
          name: "B2",
          type: "number",
        },
      ],
    },
    {
      name: "roofSelectedProduct",
      type: "relationship",
      relationTo: "products",
      label: "پوشش سقف",
    },
    {
      name: "roofForm",
      type: "text",
      label: "فرم پوشش سقف",
    },
    {
      name: "roofThickness",
      type: "text",
      label: "ضخامت پوشش سقف",
    },
    {
      name: "roofColorName",
      type: "text",
      label: "نام رنگ سقف",
    },
    {
      name: "roofColorValue",
      type: "text",
      label: "کد رنگ سقف",
    },
    //
    {
      name: "wallSelectedProduct",
      type: "relationship",
      relationTo: "products",
      label: "پوشش دیواری",
    },
    {
      name: "wallForm",
      type: "text",
      label: "فرم پوشش دیواری",
    },
    {
      name: "wallInstallationDirection",
      type: "text",
      label: "جهت نصب پوشش دیواری",
    },
    {
      name: "wallConnection",
      type: "text",
      label: "اتصال پوشش دیواری",
    },
    {
      name: "wallThickness",
      type: "text",
      label: "ضخامت پوشش دیواری",
    },
    {
      name: "wallColorName",
      type: "text",
      label: "نام رنگ دیواری",
    },
    {
      name: "wallColorValue",
      type: "text",
      label: "کد رنگ دیواری",
    },
  ],
};

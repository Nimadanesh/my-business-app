import type { CollectionConfig } from "payload";
import { admins } from "@/payloadStuff/access/admins";
import { text } from "@/payloadStuff/fields/text";
import { noOne } from "@/payloadStuff/access/noOne";
import { generateRandomRefferingCode } from "@/lib/utils";
import { userL2AndAdmins } from "@/payloadStuff/access/userL2AndAdmins";

export const AmazingOffers: CollectionConfig = {
  slug: "amazingOffers",
  labels: {
    singular: "محصول فروش ویژه",
    plural: "🎉 فروش ویژه",
  },
  disableDuplicate: true,
  admin: {
    useAsTitle: "productCode",
    description: "محصولات مربوط به اتاق معملات - فروش ویژه",
    defaultColumns: [
      "productCode",
      "product",
      "state",
      "price",
      "discount",
      "panelWidth",
      "panelLength",
      "inventory",
      "updatedAt",
    ],
  },
  defaultSort: "updatedAt",
  access: {
    read: userL2AndAdmins,
    create: admins,
    update: admins,
    delete: admins,
    admin: admins,
  },
  fields: [
    {
      name: "productCode",
      type: "text",
      label: "کد محصول",
      unique: true,
      access: {
        read: admins,
        create: noOne,
        update: noOne,
      },
      // TODO switch to incremental hex number
      defaultValue: () => generateRandomRefferingCode(),
    },
    {
      name: "product",
      type: "relationship",
      relationTo: "products",
      label: "محصول",
      required: true,
    },
    {
      name: "inventory",
      label: "موجودی (تعداد)",
      type: "number",
      min: 0,
      defaultValue: 0,
    },
    {
      name: "price",
      type: "number",
      label: "قیمت",
    },
    {
      name: "discount",
      type: "number",
      label: "درصد تخفیف",
    },
    {
      name: "color-name",
      type: "text",
      label: {
        fa: "نام رنگ",
      },
    },
    {
      name: "color-value",
      type: "text",
      label: {
        fa: "کد رنگ",
      },
    },
    {
      name: "panelWidth",
      type: "number",
      label: "عرض پانل (cm)",
      min: 0,
    },
    {
      name: "panelLength",
      type: "number",
      label: "طول پانل (cm)",
      min: 0,
    },
    text({ name: "forming", label: "فرمینگ" }),
    {
      name: "thickness",
      type: "number",
      label: "ضخامت (cm)",
      min: 0,
    },
  ],
};

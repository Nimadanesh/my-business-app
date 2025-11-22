import type { CollectionConfig, Field } from "payload";
import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import { customStateOptions, amazingOfferOrderStates } from "@/lib/config";
import { noOne } from "@/payloadStuff/access/noOne";
import { generateRandomRefferingCode } from "@/lib/utils";
import { developer } from "@/payloadStuff/access/developer";
import { userL2AndAdmins } from "@/payloadStuff/access/userL2AndAdmins";

export const CustomAmazingOffersInvoice: CollectionConfig = {
  slug: "amazingOffersCustomInvoice",
  labels: {
    singular: "سفارش اختصاصی",
    plural: "🛒 سفارشات اختصاصی",
  },
  admin: {
    useAsTitle: "orderCode",
    description: "پیگیری و مدیریت سفارشات اتاق معملات - فروش ویژه",
    defaultColumns: [
      "orderCode",
      "product",
      "state",
      "buyer",
      "count",
      "height",
      "description",
      "adminNotes",
      "updatedAt",
    ],
  },
  defaultSort: "updatedAt",
  access: {
    read: admins,
    create: userL2AndAdmins,
    update: admins,
    delete: admins,
    admin: admins,
  },
  fields: [
    {
      name: "orderCode",
      type: "text",
      label: "کد سفارش",
      unique: true,
      // TODO switch to incremental hex number
      defaultValue: () => generateRandomRefferingCode(),
      access: {
        read: admins,
        create: noOne,
        update: noOne,
      },
    },
    {
      name: "product",
      type: "relationship",
      relationTo: "products",
      label: "محصول",
    },
    {
      name: "buyer",
      type: "relationship",
      relationTo: "users",
      label: "خریدار",
    },
    {
      name: "state",
      type: "select",
      label: "وضعیت",
      options: customStateOptions,
      defaultValue: "sent",
    },
    {
      name: "count",
      type: "number",
      label: "تعداد",
      min: 0,
    },
    {
      name: "height",
      type: "number",
      label: "طول پانل (m)",
      min: 0,
    },
    {
      name: "description",
      type: "textarea",
      label: "توضیحات",
    },
    {
      access: {
        read: admins,
        create: admins,
        update: admins,
      },
      name: "adminNotes",
      type: "textarea",
      label: "یادداشت های ادمین",
      defaultValue: "",
    },
  ],
};

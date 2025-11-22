import type { CollectionConfig, Field } from "payload";
import { admins } from "@/payloadStuff/access/admins";
import { amazingOfferOrderStates } from "@/lib/config";
import { noOne } from "@/payloadStuff/access/noOne";
import { generateRandomRefferingCode } from "@/lib/utils";
import { developer } from "@/payloadStuff/access/developer";

const paymentGatewayInfo: Field[] = [
  {
    name: "paymentDate",
    type: "date",
    label: "تاریخ",
    admin: {
      date: {
        pickerAppearance: "dayAndTime",
      },
    },
  },
  {
    name: "paymentAmount",
    type: "number",
    label: "مبلغ",
  },
  {
    name: "trackingCode",
    label: "کد رهگیری",
    type: "text",
  },
  {
    name: "paymentGateway",
    label: "درگاه",
    type: "text",
  },
];

const commonAccess = {
  access: {
    read: admins,
    create: noOne,
    update: noOne,
    delete: developer,
  },
};

export const AmazingOffersInvoice: CollectionConfig = {
  slug: "amazingOffersInvoice",
  labels: {
    singular: "سفارش فروش ویژه",
    plural: "🛒 سفارشات فروش ویژه",
  },
  disableDuplicate: true,

  admin: {
    useAsTitle: "orderCode",
    description: "پیگیری و مدیریت سفارشات اتاق معملات - فروش ویژه",
    defaultColumns: [
      "orderCode",
      "product",
      "state",
      "buyer",
      "paymentDate",
      "paymentAmount",
      "trackingCode",
      "updatedAt",
    ],
  },
  defaultSort: "updatedAt",
  access: {
    read: admins,
    create: noOne,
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
      ...commonAccess,
    },
    {
      name: "offer",
      type: "relationship",
      relationTo: "amazingOffers",
      label: "محصول",
      ...commonAccess,
    },
    {
      name: "buyer",
      type: "relationship",
      relationTo: "users",
      label: "خریدار",
      ...commonAccess,
    },
    {
      // todo prevent admin from messing with state
      access: {
        read: admins,
        create: noOne,
        update: admins,
      },
      name: "state",
      type: "select",
      label: "وضعیت",
      options: amazingOfferOrderStates,
      defaultValue: "pending",
    },
    {
      name: "quantity",
      label: "تعداد",
      type: "number",
      ...commonAccess,
    },
    {
      name: "paymentAmount",
      label: "قابل پرداخت",
      type: "number",
      ...commonAccess,
    },
    {
      name: "paidAmount",
      label: "پرداخت شده",
      type: "number",
      ...commonAccess,
    },
    {
      name: "remainingAmount",
      label: "باقیمانده",
      type: "number",
      ...commonAccess,
    },
    {
      label: "پرداخت بیعانه",
      name: "openPaymentInfo",
      type: "group",
      fields: paymentGatewayInfo,
      ...commonAccess,
    },
    {
      label: "تسویه حساب",
      name: "settledPaymentInfo",
      type: "group",
      fields: paymentGatewayInfo,
      ...commonAccess,
    },
  ],
};

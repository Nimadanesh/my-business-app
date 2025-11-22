import type { CollectionConfig, Field } from "payload";
import { admins } from "@/payloadStuff/access/admins";
import { orderFormOrderStates, shippingMethodOptions } from "@/lib/config";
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

export const OrderFormInvoice: CollectionConfig = {
  slug: "orderFormInvoice",
  labels: {
    singular: "سفارش فرم آنلاین",
    plural: "🛒 سفارشات فرم آنلاین",
  },
  disableDuplicate: true,
  access: {
    read: admins,
    create: noOne, // handled by custom endpoints
    update: admins,
    delete: admins,
    admin: admins,
  },
  admin: {
    useAsTitle: "orderCode",
    description: "پیگیری و مدیریت سفارشات فرم سفارش آنلاین",
    defaultColumns: ["orderCode", "state", "buyer", "paymentDate", "paymentAmount", "trackingCode"],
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
      options: orderFormOrderStates,
      defaultValue: "wating-for-answer",
    },
    {
      name: "items",
      label: "جزئیات سفارش",
      labels: {
        singular: "جزئیات سفارش",
        plural: "جزئیات سفارشات",
      },
      type: "array",
      fields: [
        {
          name: "product",
          type: "relationship",
          relationTo: "products",
          label: "محصول",
          ...commonAccess,
        },
        {
          name: "colorName",
          type: "text",
          label: "نام رنگ",
          ...commonAccess,
        },
        {
          name: "colorValue",
          type: "text",
          label: "کد رنگ",
          ...commonAccess,
        },
        {
          name: "thickness",
          type: "number",
          label: "ضخامت",
          ...commonAccess,
        },
        {
          name: "count",
          label: "تعداد",
          type: "number",
          ...commonAccess,
        },
        {
          name: "length",
          type: "number",
          label: "طول (m)",
          min: 0,
          ...commonAccess,
        },
        {
          name: "totalLength",
          label: "جمع متراژ",
          type: "number",
          ...commonAccess,
        },
        {
          name: "descriptions",
          label: "توضیحات",
          type: "textarea",
          ...commonAccess,
        },
        {
          name: "announcedPrice",
          // TODO: type: price
          type: "number",
          label: "قیمت اعلامی",
          access: {
            read: admins,
            // read: anyone, // TODO only admins and buyer shuold be able to read
            update: admins,
          },
        },
        {
          name: "price",
          label: "مبلغ",
          type: "number",
          ...commonAccess,
        },
      ],
    },
    {
      name: "shippingMethod",
      type: "select",
      label: "روش ارسال",
      options: shippingMethodOptions,
      ...commonAccess,
    },
    {
      name: "requestedProductionDate",
      type: "date",
      label: "تاریخ درخواستی تولید",
      ...commonAccess,
    },
    {
      name: "productionDate",
      type: "date",
      label: "تاریخ تولید",
      access: {
        read: admins,
        // read: anyone, // TODO only admins and buyer shuold be able to read
        update: admins,
      },
    },
    {
      name: "address",
      type: "text",
      label: "آدرس",
      // TODO user can create and admin should be able to update if necessary
      ...commonAccess,
    },
    {
      name: "latitude",
      type: "number",
      label: "طول جغرافیایی",
      ...commonAccess,
      admin: { hidden: true },
    },
    {
      name: "longitude",
      type: "number",
      label: "عرض جغرافیایی",
      ...commonAccess,
      admin: { hidden: true },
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
      label: "تسویه حساب",
      name: "settledPaymentInfo",
      type: "group",
      fields: paymentGatewayInfo,
      ...commonAccess,
    },
  ],
  hooks: {
    beforeChange: [
      /**
       * Calculates the total payment amount based on items in the order
       * For each item: announcedPrice * count
       * Updates the paymentAmount field automatically
       */
      ({ data, operation }) => {
        // Only run on update operations
        if (data.items && (operation === "update" || operation === "create")) {
          const total = data.items.reduce(
            (
              sum: number,
              item: {
                announcedPrice: number;
                count: number;
                length: number;
                totalLength?: number;
                price?: number;
              },
            ) => {
              // Calculate totalLength and price for each item
              const price = Number(item.announcedPrice) || 0;
              const count = Number(item.count) || 0;
              const length = Number(item.length) || 0;

              // Calculate totalLength if missing but count and length are present
              if (!item.totalLength && count > 0 && length > 0) {
                item.totalLength = length * count;
              }

              // Calculate price based on length or count
              item.price = length > 0 ? length * count * price : count * price;

              return sum + item.price;
            },
            0,
          );
          data.paymentAmount = total;
        }
        return data;
      },
    ],
  },
};

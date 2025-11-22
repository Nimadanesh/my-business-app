import type { CollectionConfig } from "payload";
import { anyone } from "@/payloadStuff/access/anyone";
import { admins } from "@/payloadStuff/access/admins";

export const PriceChanges: CollectionConfig = {
  slug: "price-changes",
  labels: {
    singular: "تغییر قیمت",
    plural: "💲 تغییرات قیمت",
  },
  admin: {
    useAsTitle: "price",
    defaultColumns: ["type", "date", "price"],
  },
  defaultSort: "-date",
  access: {
    read: anyone,
    create: admins,
    update: admins,
    delete: admins,
    admin: admins,
  },
  fields: [
    {
      name: "type",
      type: "relationship",
      relationTo: "products",
      required: true,
      label: "نوع",
    },
    {
      name: "date",
      type: "date",
      label: "تاریخ",
      defaultValue: new Date().toString(),
      required: true,
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
      },
    },
    {
      name: "price",
      type: "number",
      required: true,
      label: "قیمت",
    },
  ],
};

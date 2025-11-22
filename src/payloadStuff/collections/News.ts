import type { CollectionConfig } from "payload";
import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";

export const News: CollectionConfig = {
  slug: "news",
  access: {
    read: anyone,
    create: admins,
    update: admins,
    delete: admins,
    admin: admins,
  },
  labels: {
    singular: "خبر",
    plural: "اخبار",
  },
  admin: {
    useAsTitle: "title",
  },

  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "عنوان",
    },
    {
      name: "content",
      type: "richText",
      label: "محتوا",
    },
  ],
};

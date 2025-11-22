import type { CollectionConfig } from "payload";
import { anyone } from "@/payloadStuff/access/anyone";
import { admins } from "@/payloadStuff/access/admins";

export const uploadSharedConfig = {
  disableLocalStorage: true,
  mimeTypes: ["image/*"],
};

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: anyone,
    create: admins,
    update: admins,
    delete: admins,
    admin: admins,
  },
  labels: {
    singular: "رسانه",
    plural: "📸 رسانه ها",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "شرح تصویر",
      required: false,
    },
  ],
  upload: {
    ...uploadSharedConfig,
    imageSizes: [
      {
        name: "thumbnail",
        width: 400,
        height: 300,
        position: "centre",
      },
      {
        name: "card",
        width: 768,
        height: 1024,
        position: "centre",
      },
      {
        name: "tablet",
        width: 1024,
        // By specifying `undefined` or leaving a height undefined,
        // the image will be sized to a certain width,
        // but it will retain its original aspect ratio
        // and calculate a height automatically.
        height: undefined,
        position: "centre",
      },
    ],
  },
};

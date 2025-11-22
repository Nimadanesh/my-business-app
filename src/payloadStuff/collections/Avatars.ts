import type { CollectionConfig } from "payload";
import { admins } from "@/payloadStuff/access/admins";
import { allUsers } from "@/payloadStuff/access/allUsers";
import { showOnlyForDeveloper } from "@/payloadStuff/access/showOnlyForDeveloper";
import { uploadSharedConfig } from "./Media";
import { anyone } from "../access/anyone";
export const Avatars: CollectionConfig = {
  slug: "avatars",
  access: {
    read: anyone,
    create: allUsers,
    update: admins,
    delete: admins,
    admin: admins,
  },
  admin: {
    hidden: showOnlyForDeveloper,
  },
  labels: {
    singular: "تصویر کاربر",
    plural: "تصاویر کاربران",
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
  },
};

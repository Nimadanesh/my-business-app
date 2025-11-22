import type { CollectionConfig } from "payload";
import { anyone } from "@/payloadStuff/access/anyone";
import { developer } from "@/payloadStuff/access/developer";
import { text } from "@/payloadStuff/fields/text";
import { media } from "@/payloadStuff/fields/media";
import { priority } from "@/payloadStuff/fields/priority";
import { showOnlyForDeveloperOrSuperAdmin } from "@/payloadStuff/access/showOnlyForDeveloperOrSuperAdmin";

export const RoofTypes: CollectionConfig = {
  slug: "roofTypes",
  labels: {
    singular: "نوع سقف",
    plural: "انواع سقف",
  },
  access: {
    read: anyone,
    create: developer,
    update: developer,
    delete: developer,
    admin: developer,
  },
  admin: {
    useAsTitle: "title",
    hidden: showOnlyForDeveloperOrSuperAdmin,
  },
  fields: [
    text({ required: true, unique: true }),
    media({}),
    priority(),
    {
      name: "sizes",
      type: "array",
      label: "اندازه ها",
      labels: {
        plural: "اندازه ها",
        singular: "اندازه",
      },
      fields: [text({ name: "value", label: "مقدار" }), text({ name: "name", label: "نام" })],
    },
  ],
};

import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import type { GlobalConfig } from "payload";

export const AboutUs: GlobalConfig = {
  slug: "aboutUs",
  label: "درباره ما",
  access: {
    read: anyone,
    update: admins,
  },
  fields: [
    {
      name: "content",
      type: "richText",
      label: "محتوا",
    },
  ],
};

import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import { media } from "@/payloadStuff/fields/media";
import { text } from "@/payloadStuff/fields/text";
import type { GlobalConfig } from "payload";

export const Certificates: GlobalConfig = {
  slug: "certificates",
  label: "گواهینامه‌ ها",
  access: {
    read: anyone,
    update: admins,
  },
  fields: [
    {
      name: "certificates",
      type: "array",
      label: "گواهینامه‌ ها",
      labels: {
        singular: "گواهینامه‌",
        plural: "گواهینامه‌ ها",
      },
      fields: [text({}), media({})],
    },
  ],
};

import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import { media } from "@/payloadStuff/fields/media";
import { text } from "@/payloadStuff/fields/text";
import type { GlobalConfig } from "payload";

export const Exhibitions: GlobalConfig = {
  slug: "exhibitions",
  label: "نمایشگاه‌ ها",
  access: {
    read: anyone,
    update: admins,
  },
  fields: [
    {
      name: "exhibitions",
      type: "array",
      label: "نمایشگاه‌ ها",
      labels: {
        singular: "نمایشگاه",
        plural: "نمایشگاه‌ ها",
      },
      fields: [text({}), media({})],
    },
  ],
};

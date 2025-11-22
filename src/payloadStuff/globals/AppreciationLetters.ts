import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import { media } from "@/payloadStuff/fields/media";
import { text } from "@/payloadStuff/fields/text";
import type { GlobalConfig } from "payload";

export const AppreciationLetters: GlobalConfig = {
  slug: "appreciationLetters",
  label: "تقدیرنامه‌ ها",
  access: {
    read: anyone,
    update: admins,
  },
  fields: [
    {
      name: "appreciationLetters",
      type: "array",
      label: "تقدیرنامه‌ ها",
      labels: {
        singular: "تقدیرنامه‌",
        plural: "تقدیرنامه‌ ها",
      },
      fields: [text({}), media({})],
    },
  ],
};

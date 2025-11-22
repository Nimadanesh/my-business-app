import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import type { GlobalConfig } from "payload";

export const ManagementSpeech: GlobalConfig = {
  slug: "management-speech",
  label: "سخن مدیریت",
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

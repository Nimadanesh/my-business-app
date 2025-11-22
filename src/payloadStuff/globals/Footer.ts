import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import type { GlobalConfig } from "payload";

export const Footer: GlobalConfig = {
  slug: "footer",
  label: "تنظیمات فوتر",
  access: {
    read: anyone,
    update: admins,
  },
  fields: [
    {
      name: "salesUnitAddress",
      type: "textarea",
      label: "آدرس واحد فروش",
    },
    {
      name: "phoneNumber",
      type: "text",
      label: "شماره موبایل",
    },
    {
      name: "fax",
      type: "text",
      label: "فکس",
    },
    {
      name: "email",
      type: "email",
      label: "ایمیل",
    },
    {
      name: "endingText",
      type: "text",
      label: "متن پایانی",
    },
  ],
};

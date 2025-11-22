import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import { media } from "@/payloadStuff/fields/media";
import { text } from "@/payloadStuff/fields/text";
import type { Field, GlobalConfig } from "payload";

const sharedBannerFields: Field[] = [
  media({ name: "background", label: "پس زمینه" }),
  text({ maxLength: 50 }),
  text({ name: "description", label: "توضیحات", maxLength: 70 }),
  {
    name: "cta",
    label: "CTA",
    type: "group",
    fields: [
      text({}),
      media({ name: "icon", label: "آیکون" }),
      text({ name: "link", label: "لینک" }),
      text({ name: "color", label: "رنگ" }),
    ],
  },
];

export const Landing: GlobalConfig = {
  slug: "landing",
  label: "تنظیمات صفحه اصلی",
  access: {
    read: anyone,
    update: admins,
  },
  fields: [
    {
      name: "firstBannersGroup",
      type: "array",
      label: "گروه اول بنر ها",
      labels: {
        singular: "بنر",
        plural: "گروه اول بنر ها",
      },
      fields: [...sharedBannerFields],
      access: {
        read: anyone,
        update: admins,
        create: admins,
      },
    },
    {
      name: "secondBannersGroup",
      type: "array",
      label: "گروه دوم بنر ها",

      labels: {
        singular: "بنر",
        plural: "گروه دوم بنر ها",
      },
      fields: [...sharedBannerFields],
      access: {
        read: anyone,
        update: admins,
        create: admins,
      },
    },
  ],
};

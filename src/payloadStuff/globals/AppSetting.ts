import { anyone } from "@/payloadStuff/access/anyone";
import { developerOrSuperAdmin } from "@/payloadStuff/access/developerOrSuperAdmin";
import { media } from "@/payloadStuff/fields/media";
import { text } from "@/payloadStuff/fields/text";
import type { Field, GlobalConfig } from "payload";
import { admins } from "../access/admins";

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

export const AppSetting: GlobalConfig = {
  slug: "app-setting",
  label: "⚙️ تنظیمات برنامه",
  access: {
    read: anyone,
    update: developerOrSuperAdmin,
  },
  fields: [
    text({ name: "app_title", label: "عنوان برنامه" }),
    text({ name: "app_description", label: "شرح برنامه" }),
    media({ name: "logo", label: "لوگو برنامه" }),
    media({ name: "favicon", label: "فاوآیکون برنامه" }),
    media({ name: "og_image", label: "تصویر OpenGraph" }),
    text({ name: "ctaNumber", label: "شماره تماس مشاوره رایگان" }),
    {
      name: "linkedin",
      type: "text",
      label: "آدرس لینکدین",
    },
    {
      name: "aparat",
      type: "text",
      label: "آدرس آپارات",
    },
    {
      name: "telegram",
      type: "text",
      label: "آدرس تلگرام",
    },
    {
      name: "instagram",
      type: "text",
      label: "آدرس اینستاگرام",
    },
    {
      name: "youtube",
      type: "text",
      label: "آدرس یوتیوب",
    },
    {
      name: "facebook",
      type: "text",
      label: "آدرس فیسبوک",
    },
    {
      name: "pre-invoice-setting",
      type: "group",
      label: "تنظیمات پیش فاکتور",
      fields: [
        {
          name: "welcome-message",
          type: "textarea",
          label: "پیام خوش آمد گوشی",
        },
      ],
    },
    {
      name: "amazing-offers-setting",
      type: "group",
      label: "تنظیمات فروش ویژه",
      fields: [
        {
          name: "welcome-message",
          type: "textarea",
          label: {
            fa: "متن خوش‌آمد گویی",
          },
        },
        media({ label: "بنر", name: "banner" }),
        text({ label: "شماره تماس فروش", name: "phoneNumber" }),
      ],
    },
    {
      name: "online-order-setting",
      type: "group",
      label: "تنظیمات فرم سفارش آنلاین",
      fields: [
        {
          name: "welcome-message",
          type: "textarea",
          label: "پیام خوش آمد گوشی",
        },
      ],
    },
    {
      name: "landing",
      type: "group",
      label: "تنظیمات صفحه اصلی",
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
    },
    {
      name: "mobile-onboarding",
      type: "group",
      label: "تنظیمات راهنمای اولیه اپلیکیشن",
      fields: [
        {
          name: "steps",
          type: "array",
          label: "اسلایدهای راهنما",
          labels: {
            singular: "اسلاید",
            plural: "اسلایدهای راهنما",
          },
          fields: [
            text({ name: "title", label: "عنوان اسلاید" }),
            {
              name: "description",
              type: "textarea",
              label: "توضیحات اسلاید",
              maxLength: 200,
            },
            media({ name: "image", label: "تصویر اسلاید" }),
          ],
          minRows: 3,
          maxRows: 3,
        },
      ],
    },
    {
      name: "footer",
      type: "group",
      label: "تنظیمات فوتر",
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
    },
    // {
    //   name: "time-to-launch",
    //   type: "date",
    //   label: {
    //     fa: "زمان انتشار",
    //   },
    //   admin: {
    //     date: {
    //       pickerAppearance: "dayAndTime",
    //     },
    //   },
    //   access: {
    //     read: anyone,
    //     update: developerOrSuperAdmin,
    //     create: noOne,
    //   },
    // },
    // {
    //   name: "show-init-password",
    //   type: "checkbox",
    //   label: {
    //     fa: "نمایش پسورد اولیه",
    //   },
    //   access: {
    //     read: anyone,
    //     update: developerOrSuperAdmin,
    //     create: noOne,
    //   },
    // },
  ],
};

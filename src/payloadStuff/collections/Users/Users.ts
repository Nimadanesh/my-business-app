import type { CollectionConfig } from "payload";
import readUser from "./access/readUser";
import createUser from "./access/createUser";
import updateUser from "./access/updateUser";
import { developerOrSuperAdmin } from "@/payloadStuff/access/developerOrSuperAdmin";
import { admins } from "@/payloadStuff/access/admins";
import { noOne } from "@/payloadStuff/access/noOne";
import { states, userRolesOptions } from "@/lib/config";

export const Users: CollectionConfig = {
  slug: "users",
  labels: {
    singular: "کاربر",
    plural: "کاربران",
  },
  auth: {
    tokenExpiration: 2592000, // 30 days
    maxLoginAttempts: 10,
    verify: false, // Require email verification before being allowed to authenticate
    lockTime: 600000, // 10 minutes,
    cookies: {
      sameSite: "Lax",
      secure: true,
      domain: process.env.COOKIE_DOMAIN,
    },
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "lastName", "roles"],
  },
  access: {
    read: readUser,
    create: createUser,
    update: updateUser,
    delete: developerOrSuperAdmin,
    admin: admins,
  },

  fields: [
    // Email added by default
    // Add more fields as needed
    {
      name: "name",
      type: "text",
      label: "نام",
      minLength: 1,
    },
    {
      name: "lastName",
      type: "text",
      label: "نام خانوادگی",
      minLength: 1,
    },
    {
      name: "avatar",
      type: "upload",
      label: "تصویر پروفایل",
      relationTo: "avatars",
    },
    {
      name: "state",
      type: "select",
      label: "استان",
      options: states,
    },
    {
      name: "roles",
      type: "select",
      label: "نقش",
      options: userRolesOptions,
      hasMany: true,
      saveToJWT: true,
    },
    {
      name: "info",
      type: "group",
      label: "اطلاعات بیشتر",
      fields: [
        {
          name: "businessName",
          type: "text",
          label: "نام بنگاه اقتصادی",
        },
        {
          name: "address",
          type: "text",
          label: "آدرس",
        },
        {
          name: "businessActivity",
          type: "text",
          label: "راسته فعالیت",
        },
      ],
    },
    //
    //
    // TODO add preInvoices to user
    // TODO add amazing offers to user
    //
    //
    // {
    //   access: {
    //     read: admins,
    //     create: admins,
    //     update: admins,
    //   },
    //   name: 'preInvoices',
    //   type: 'relationship',
    //   relationTo: 'preInvoices',
    //   hasMany: true,
    // },
    {
      name: "otp",
      type: "group",
      label: "کد یکبار مصرف",
      fields: [
        {
          access: {
            create: noOne,
            update: noOne,
          },
          name: "phoneNumber",
          type: "text",
          label: "شماره موبایل",
          unique: true,
        },
        {
          access: {
            read: admins,
            create: noOne,
            update: noOne,
          },
          name: "code",
          type: "text",
          label: "کد یکبار مصرف",
        },
        {
          access: {
            read: admins,
            create: noOne,
            update: noOne,
          },
          name: "expiry",
          type: "date",
          label: "تاریخ انقضا کد",
          admin: {
            date: {
              pickerAppearance: "dayAndTime",
            },
          },
        },
      ],
    },
    {
      name: "savedAmazingOffers",
      type: "relationship",
      relationTo: "amazingOffers",
      hasMany: true,
      admin: {
        hidden: true,
      },
    },
    // {
    //   name: 'active',
    //   type: 'checkbox',
    //   label: 'فعال',
    //   saveToJWT: true,
    //   access: {
    //     read: admins,
    //     create: admins,
    //     update: admins,
    //   },
    //   defaultValue: true,
    // },
  ],
};

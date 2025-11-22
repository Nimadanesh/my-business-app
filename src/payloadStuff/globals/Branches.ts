import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import type { GlobalConfig } from "payload";

export const Branches: GlobalConfig = {
  slug: "branches",
  label: "لیست شعب",
  access: {
    read: anyone,
    update: admins,
  },
  fields: [
    {
      name: "branches",
      type: "array",
      label: "شعب",
      labels: {
        singular: "شعبه",
        plural: "شعب",
      },
      fields: [
        {
          name: "title",
          type: "text",
          label: {
            fa: "عنوان",
          },
          required: true,
        },
        {
          name: "address",
          type: "textarea",
          label: {
            fa: "آدرس",
          },
        },
        {
          name: "phone-numbers",
          type: "array",
          label: {
            fa: "شماره موبایل ها",
          },
          labels: {
            singular: {
              fa: "شماره موبایل",
            },
            plural: {
              fa: "شماره موبایل ها",
            },
          },
          fields: [
            {
              name: "title",
              type: "text",
              label: {
                fa: "شماره موبایل",
              },
              required: true,
            },
          ],
        },
        {
          name: "fax-numbers",
          type: "array",
          label: {
            fa: "شماره فکس ها",
          },
          labels: {
            singular: {
              fa: "شماره فکس",
            },
            plural: {
              fa: "شماره فکس ها",
            },
          },
          fields: [
            {
              name: "title",
              type: "text",
              label: {
                fa: "شماره فکس",
              },
              required: true,
            },
          ],
        },
      ],
    },
  ],
};

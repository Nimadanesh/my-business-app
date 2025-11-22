import { countUnitOptions, whereItStandsOptions } from "@/lib/config";
import { generateSlug } from "@/lib/generateSlug";
import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import { color } from "@/payloadStuff/fields/color";
import { media } from "@/payloadStuff/fields/media";
import { text } from "@/payloadStuff/fields/text";
import type { CollectionConfig } from "payload";

export const Products: CollectionConfig = {
  slug: "products",
  labels: {
    singular: "محصول",
    plural: "🛍️ محصولات",
  },
  defaultSort: "createdAt",
  admin: {
    useAsTitle: "title",
    defaultColumns: [
      "title",
      "usefulWidth",
      "category",
      "insulation",
      "whereItStands",
      "createdAt",
      "slug",
    ],
  },

  access: {
    read: anyone,
    create: admins,
    update: admins,
    delete: admins,
    admin: admins,
  },

  fields: [
    text({ unique: true, required: true }),
    {
      name: "slug",
      type: "text",
      label: "اسلاگ",
      required: true,
      unique: true,
      hooks: {
        beforeChange: [
          ({ data }) => {
            if (data?.title && !data.slug) {
              return generateSlug(data.title);
            }

            if (data.slug) {
              return generateSlug(data.slug);
            }

            return undefined;
          },
        ],
      },
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "productCategories",
      label: "دسته بندی",
    },
    {
      name: "whereItStands",
      type: "select",
      hasMany: true,
      options: whereItStandsOptions,
      label: "محل قرار گیری",
    },
    {
      name: "insulation",
      type: "relationship",
      relationTo: "productsInsulations",
      label: "عایق",
    },
    media({ label: "عکس محصول" }),
    {
      name: "connectable",
      type: "checkbox",
      label: "قابل اتصال",
    },
    {
      name: "adjustable_thickness",
      type: "checkbox",
      label: "ضخامت قابل تنظیم (cm)",
    },
    {
      name: "thicknesses",
      label: "ضخامت ها (cm)",
      type: "number",
      hasMany: true,
    },
    {
      name: "usefulWidth",
      type: "number",
      label: "عرض مفید (m)",
      min: 0,
    },
    {
      name: "countUnit",
      type: "select",
      hasMany: false,
      options: countUnitOptions,
      label: "واحد شمارش",
    },
    {
      name: "minHeight",
      type: "number",
      label: "حداقل طول (m)",
      min: 0,
    },
    {
      name: "maxHeight",
      type: "number",
      label: "حداکثر طول (m)",
      min: 0,
    },
    {
      type: "number",
      name: "heightOptions",
      label: "طول های مجاز",
      hasMany: true,
    },
    {
      name: "colors",
      type: "array",
      label: "رنگ ها",
      labels: {
        singular: "رنگ",
        plural: "رنگ ها",
      },
      fields: [
        {
          name: "colorName",
          type: "text",
          label: "نام رنگ",
        },
        color({ name: "colorValue", label: "مقدار رنگ" }),
      ],
    },
    {
      name: "forms",
      type: "array",
      label: "فرم ها",
      required: false,
      labels: {
        singular: "فرم",
        plural: "فرم ها",
      },
      fields: [text({}), media({ label: "عکس محصول", name: "image" })],
    },
    {
      // only for making landing beautiful for now
      name: "discount",
      type: "number",
      label: "تخفیف (%)",
      min: 0,
      max: 100,
    },
    {
      name: "prices",
      type: "join",
      collection: "price-changes",
      on: "type",
      label: "قیمت ها",
      admin: {
        defaultColumns: ["type", "date", "price"],
      },
    },
  ],
};

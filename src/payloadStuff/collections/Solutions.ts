import { generateSlug } from "@/lib/generateSlug";
import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import { showOnlyForDeveloperOrSuperAdmin } from "@/payloadStuff/access/showOnlyForDeveloperOrSuperAdmin";
import { priority } from "@/payloadStuff/fields/priority";
import { text } from "@/payloadStuff/fields/text";
import type { CollectionConfig } from "payload";

export const Solutions: CollectionConfig = {
  slug: "solutions",
  labels: {
    singular: "راهکار",
    plural: "راهکار ها",
  },
  defaultSort: "createdAt",

  access: {
    read: anyone,
    create: admins,
    update: admins,
    delete: admins,
    admin: admins,
  },
  admin: {
    useAsTitle: "title",
    hidden: showOnlyForDeveloperOrSuperAdmin,
  },
  fields: [
    text({ required: true, unique: true }),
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
    priority(),
    {
      name: "product",
      type: "relationship",
      relationTo: "products",
      label: "محصولات مرتبط",
      hasMany: true,
    },
    // {
    //   name: 'relatedProducts',
    //   type: 'array',
    //   label: 'محصولات مرتبط',
    //   labels: {
    //     plural: 'محصولات مرتبط',
    //     singular: 'محصول مرتبط',
    //   },
    //   fields: [

    //   ],
    // },
  ],
};

import { generateSlug } from "@/lib/generateSlug";
import { admins } from "@/payloadStuff/access/admins";
import { anyone } from "@/payloadStuff/access/anyone";
import type { CollectionConfig } from "payload";

export const Tutorials: CollectionConfig = {
  slug: "tutorials",
  access: {
    read: anyone,
    create: admins,
    update: admins,
    delete: admins,
    admin: admins,
  },
  labels: {
    singular: "آموزش",
    plural: "آموزش ها",
  },
  admin: {
    useAsTitle: "title",
  },

  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "عنوان",
    },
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
      name: "content",
      type: "richText",
      label: "محتوا",
    },
  ],
};

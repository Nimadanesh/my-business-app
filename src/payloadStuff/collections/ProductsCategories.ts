import type { CollectionConfig } from "payload";
import { anyone } from "@/payloadStuff/access/anyone";
import { developer } from "@/payloadStuff/access/developer";
import { text } from "@/payloadStuff/fields/text";
import { showOnlyForDeveloperOrSuperAdmin } from "@/payloadStuff/access/showOnlyForDeveloperOrSuperAdmin";
import { media } from "@/payloadStuff/fields/media";

export const ProductCategories: CollectionConfig = {
  slug: "productCategories",
  labels: {
    singular: "دسته بندی محصول",
    plural: "دسته بندی محصولات",
  },
  access: {
    read: anyone,
    create: developer,
    update: developer,
    delete: developer,
    admin: developer,
  },
  admin: {
    useAsTitle: "title",
    hidden: showOnlyForDeveloperOrSuperAdmin,
  },
  fields: [
    text({ required: true, unique: true }),
    media({}),
    text({ name: "slug", label: "اسلاگ", unique: true }),
  ],
};

import type { CollectionConfig } from "payload";
import { anyone } from "@/payloadStuff/access/anyone";
import { admins } from "@/payloadStuff/access/admins";
import { showOnlyForDeveloperOrSuperAdmin } from "@/payloadStuff/access/showOnlyForDeveloperOrSuperAdmin";

export const ProductsInsulations: CollectionConfig = {
  slug: "productsInsulations",
  labels: {
    singular: "عایق محصول",
    plural: "عایق محصولات",
  },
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
    {
      name: "title",
      type: "text",
      required: true,
      unique: true,
      label: "عنوان",
    },
  ],
};

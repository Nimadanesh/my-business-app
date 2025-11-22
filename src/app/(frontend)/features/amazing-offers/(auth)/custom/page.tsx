import React from "react";
import { getLocalApi } from "@/lib/getLocalApi";
import Custom from "@/components/features/AmazingOffer/components/Custom";
import { ProductCategory } from "@/payload-types";
import { Product } from "@/payload-types";
import { CollectionSlug, GlobalSlug } from "payload";
export const revalidate = 0;

export default async function Page() {
  const localApi = await getLocalApi();

  const [appSettings, productCategories, products] = await Promise.all([
    localApi.findGlobal({ slug: "app-setting" as GlobalSlug }),
    (await localApi.find({ collection: "productCategories" as CollectionSlug, sort: "createdAt" }))
      .docs as ProductCategory[],
    (
      await localApi.find({
        collection: "products" as CollectionSlug,
        sort: "createdAt",
        pagination: false,
      })
    ).docs as Product[],
  ]);

  return <Custom {...{ appSettings, productCategories, products }} />;
}

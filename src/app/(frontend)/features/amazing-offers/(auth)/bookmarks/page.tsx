import Bookmarks from "@/components/features/AmazingOffer/components/Bookmarks";
import React from "react";
import { getLocalApi } from "@/lib/getLocalApi";
import { AmazingOffer as AmazingOfferT } from "@/payload-types";
import { CollectionSlug, GlobalSlug } from "payload";
export const revalidate = 0;

export default async function Page() {
  const localApi = await getLocalApi();

  const [appSettings, amazingOffers] = await Promise.all([
    localApi.findGlobal({ slug: "app-setting" as GlobalSlug }),
    (await localApi.find({ collection: "amazingOffers" as CollectionSlug, sort: "-updatedAt" }))
      .docs as AmazingOfferT[],
  ]);

  return <Bookmarks {...{ appSettings, amazingOffers }} />;
}

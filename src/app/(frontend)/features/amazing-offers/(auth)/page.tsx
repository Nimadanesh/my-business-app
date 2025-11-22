import React from "react";
import { getLocalApi } from "@/lib/getLocalApi";
import { AmazingOffer as AmazingOfferT } from "@/payload-types";
import AmazingOffers from "@/components/features/AmazingOffer/AmazingOffers";
import { CollectionSlug, GlobalSlug } from "payload";
import { Metadata } from "next";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "اتاق معاملات - فروش ویژه",
};

export default async function Page() {
  const localApi = await getLocalApi();

  const [appSettings, amazingOffers] = await Promise.all([
    localApi.findGlobal({ slug: "app-setting" as GlobalSlug }),
    (await localApi.find({ collection: "amazingOffers" as CollectionSlug, sort: "-updatedAt" }))
      .docs as AmazingOfferT[],
  ]);

  return <AmazingOffers {...{ amazingOffers, appSettings }} />;
}

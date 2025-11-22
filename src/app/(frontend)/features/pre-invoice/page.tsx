import React from "react";
import PreInvoice from "@/components/features/PreInvoice/PreInvoice";
import { getLocalApi } from "@/lib/getLocalApi";
import { Metadata } from "next";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "پیش فاکتور آنلاین",
};

export default async function Page() {
  const localApi = await getLocalApi();

  const [appSetting, products, solutions, roofTypes] = await Promise.all([
    localApi.findGlobal({ slug: "app-setting" }),
    (await localApi.find({ collection: "products", sort: "createdAt", pagination: false })).docs,
    (await localApi.find({ collection: "solutions", sort: "priority", depth: 2 })).docs,
    (await localApi.find({ collection: "roofTypes", sort: "priority" })).docs,
  ]);

  return <PreInvoice {...{ solutions, products, appSetting, roofTypes }} />;
}

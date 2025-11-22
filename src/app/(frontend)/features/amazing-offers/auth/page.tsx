import React from "react";
import { getLocalApi } from "@/lib/getLocalApi";
import AmazingOffersAuth from "@/components/features/AmazingOffer/AmazingOffersAuth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { roles } from "@/lib/config";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "فروش ویژه - احراز هویت",
};

export const revalidate = 0;

export default async function Page() {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has("isLoggedIn");
  const coockieRoles = cookieStore.get("roles")?.value.split(",");

  if (isLoggedIn && coockieRoles?.includes(roles.userL2)) {
    redirect("/features/amazing-offers");
  }

  const localApi = await getLocalApi();
  const [appSetting, products, solutions] = await Promise.all([
    localApi.findGlobal({ slug: "app-setting" }),
    (
      await localApi.find({
        collection: "products",
        sort: "createdAt",
        pagination: false,
      })
    ).docs,
    (
      await localApi.find({
        collection: "solutions",
        sort: "priority",
        depth: 2,
      })
    ).docs,
  ]);

  return <AmazingOffersAuth {...{ solutions, products, appSetting }} />;
}

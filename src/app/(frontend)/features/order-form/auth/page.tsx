import React from "react";
import { getLocalApi } from "@/lib/getLocalApi";
import OrderFormAuth from "@/components/features/OrderForm/OrderFormAuth";
import { cookies } from "next/headers";
import { roles } from "@/lib/config";
import { redirect } from "next/navigation";
import { Metadata } from "next";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "فرم سفارش آنلاین - احراز هویت",
};

export default async function Page() {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has("isLoggedIn");
  const coockieRoles = cookieStore.get("roles")?.value.split(",");

  if (isLoggedIn && coockieRoles?.includes(roles.userL2)) {
    redirect("/features/order-form");
  }

  const localApi = await getLocalApi();

  const [appSetting] = await Promise.all([localApi.findGlobal({ slug: "app-setting" })]);

  return <OrderFormAuth {...{ appSetting }} />;
}

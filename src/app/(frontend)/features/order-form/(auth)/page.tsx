import React from "react";
import Index from "@/components/features/OrderForm/Index";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "فرم سفارش آنلاین",
};

export default async function Page() {
  return <Index />;
}

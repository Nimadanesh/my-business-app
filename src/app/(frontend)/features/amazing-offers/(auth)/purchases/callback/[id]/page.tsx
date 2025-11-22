import React from "react";
import { Args } from "@/lib/types/types";

export const revalidate = 0;

export default async function Page({ params: paramsPromise }: Args) {
  const { id = "" } = await paramsPromise;
  return (
    <div>
      <h1>Purchase</h1>
      <p>Invoice ID: {id}</p>
    </div>
  );
}

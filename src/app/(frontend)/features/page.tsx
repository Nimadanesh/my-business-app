import Dot from "@/components/Dot";
import MainLayout from "@/components/MainLayout";
import FeaturesCards from "@/components/features/FeaturesCards";
import React from "react";
import { Metadata } from "next";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "خدمات ما",
};

export default async function page() {
  return (
    <MainLayout>
      <main className="flex flex-col gap-1">
        <div className="flex px-3 gap-2 justify-start align-middle items-center pb-1">
          <Dot />
          <div className="">خدمات ما</div>
        </div>
        <FeaturesCards />
      </main>
    </MainLayout>
  );
}

"use client";

import React from "react";
import { AmazingOffer as AmazingOfferT, AppSetting as AppSettingT } from "@/payload-types";
import ProductCard from "@/components/features/AmazingOffer/components/ProductCard";
import TheImage from "@/components/TheImage";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Wrapper from "./components/Wrapper";
import { Navigation } from "./components/Navigation";
import IconLightening from "@/components/icons/IconLightening";
export default function AmazingOffers({
  amazingOffers,
  appSettings,
}: {
  amazingOffers: AmazingOfferT[];
  appSettings: AppSettingT;
}) {
  return (
    <Wrapper title="اتاق معاملات">
      <div className="w-full h-auto p-4 mx-auto ">
        <TheImage className="w-full " image={appSettings["amazing-offers-setting"]?.banner} />
      </div>
      <div className="flex items-center gap-2 px-4 pt-8 ">
        <div>
          <IconLightening />
        </div>
        <div className="text-sm font-bold">پیشنهادات شگفت انگیز</div>
      </div>
      <div className="w-full flex flex-col items-center justify-center gap-4 p-4 pb-20 ">
        {amazingOffers?.map((offer) => (
          <ProductCard appSettings={appSettings} key={offer.id} offer={offer} />
        ))}
      </div>
      <div className="w-full p-4  flex justify-between gap-3 fixed bottom-0 left-0 z-10 bg-background">
        {/* <AmazingOffersNavigation icon="horizontal" /> */}
        <Link href={"/features/amazing-offers/custom"} className="w-full flex-1">
          <Button className="w-full">سفارش اختصاصی</Button>
        </Link>
      </div>
    </Wrapper>
  );
}

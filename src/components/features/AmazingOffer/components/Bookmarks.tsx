"use client";

import React from "react";
import Wrapper from "./Wrapper";
import useAuth from "@/lib/Auth";
import ProductCard from "./ProductCard";
import { AppSetting, AmazingOffer } from "@/payload-types";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ProductNotFoundIcon from "@/components/icons/ProductNotFoundIcon";
import ProductNotFound from "@/components/common/ProductNotFound";

export default function Bookmarks({
  appSettings,
  amazingOffers,
}: {
  appSettings: AppSetting;
  amazingOffers: AmazingOffer[];
}) {
  const { auth } = useAuth();

  //

  return (
    <>
      <Wrapper title={"نشان شده ها"}>
        <div className="flex flex-col gap-3 p-4 bg-background">
          {auth?.user?.savedAmazingOffers?.length === 0 ? (
            <div className="flex flex-col gap-2 p-4 bg-background items-center justify-center">
              <ProductNotFound
                title="سفارشی یافت نشد"
                description="فهرست نشان شده های شما خالی است"
                link="/features/amazing-offers"
                buttonText="ثبت سفارش"
              />
            </div>
          ) : (
            auth?.user?.savedAmazingOffers?.map((offer) => (
              <ProductCard appSettings={appSettings} key={offer.id} offer={offer} />
            ))
          )}
        </div>
        <div className="py-20 bg-background"></div>
      </Wrapper>
    </>
  );
}

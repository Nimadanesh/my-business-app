"use client";
import { cn } from "@/lib/utils";
import { AppSetting } from "@/payload-types";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "../ui/carousel";

type FirstBannersGroup = NonNullable<
  NonNullable<AppSetting["landing"]>["firstBannersGroup" | "secondBannersGroup"]
>;

export default function LandingCarousel({ banners }: { banners: FirstBannersGroup }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [autoScroll, setAutoScroll] = useState(true);

  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="p-[0.7rem]">
      <Carousel
        setApi={setApi}
        opts={{
          direction: "rtl",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 3000,
            active: autoScroll,
          }),
        ]}
        onDrag={() => {
          setAutoScroll(false);
        }}
      >
        <CarouselContent className="flex items-center">
          {banners?.map((banner, index) => (
            <CarouselItem
              key={index}
              className="w-full flex justify-center align-middle items-center"
            >
              <div className="relative w-full h-full flex justify-center align-middle items-center">
                <Image
                  className="w-full h-auto object-contain rounded-xl"
                  loading="eager"
                  // @ts-ignore
                  src={banner?.background?.url}
                  // @ts-ignore
                  alt={banner?.background?.alt || "banner background"}
                  // @ts-ignore
                  width={banner?.background?.width}
                  // @ts-ignore
                  height={banner?.background?.height}
                />
                {/* <div className="absolute start-0 top-0 bg-gradient-to-l from-black/90 to-transparent rounded-xl w-full h-full"></div> */}
                <div className="absolute flex flex-col px-6 w-full h-full justify-end items-start align-bottom p-4">
                  <h3 className="font-bold max-w-[70%] text-base sm:text-2xl">{banner.title}</h3>
                  <p className="text-sm sm:text-base max-w-[70%] font-light">
                    {banner.description}
                  </p>
                  {banner.cta?.title && banner.cta?.link && (
                    <Link href={banner.cta.link}>
                      <button
                        className="inline-flex gap-1 rounded-md text-sm py-1 px-2 font-normal text-white mt-2"
                        style={{
                          backgroundColor: banner?.cta?.color || "",
                        }}
                      >
                        <div>
                          <img
                            className="w-[20px] max-w-[20px] h-auto max-h-[20px] object-contain"
                            // @ts-ignore
                            src={banner?.cta?.icon?.url} //TODO: This should be revised
                            alt="cta icon"
                          />
                        </div>
                        <div>{banner?.cta?.title}</div>
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="w-full flex justify-center align-middle items-center gap-2 mt-3">
        {banners?.map((_, index) => (
          <Button
            onClick={() => {
              setAutoScroll(false);
              api?.scrollTo(index);
            }}
            className={cn(
              "bg-foreground p-[0.15rem] w-2 h-2 rounded-full",
              current === index + 1 ? "opacity-100" : "opacity-30",
            )}
            variant={"ghost"}
            key={index}
          ></Button>
        ))}
      </div>
    </div>
  );
}

"use client";
import { Product, ProductCategory } from "@/payload-types";
import Link from "next/link";
import React, { Fragment, useState } from "react";
import Dot from "../Dot";
import GradBg from "../GradBg";
import AngleLeftSmall from "../icons/AngleLeftSmall";
import ProductCard from "../product/ProductCard";
import { Button } from "../ui/button";
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "../ui/carousel";

export default function ProductsSection({
  products,
  productCategories,
}: {
  products: Product[];
  productCategories: ProductCategory[];
}) {
  const [currentCat, setCurrentCat] = useState<ProductCategory>();
  const [api, setApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (productCategories.length > 0) {
      setCurrentCat(productCategories[0]);
    }
  }, [productCategories]);

  return (
    <div className="mt-20 mb-8">
      {/* headline */}
      <div className="p-3">
        <div className="flex justify-between items-center">
          <div className=" flex px-3 gap-2 justify-start align-middle items-center pb-1">
            <Dot />
            محصولات ما
          </div>
          <Link className="flex text-foreground items-center gap-2 text-sm" href={"/products"}>
            <div>مشاهده همه</div>
            <AngleLeftSmall className="scale-[0.8] fill-foreground" />
          </Link>
        </div>
      </div>

      {/* cats */}
      <div className="p-3 flex flex-row items-center w-full overflow-x-auto gap-2">
        {productCategories.map((cat) =>
          currentCat?.id === cat.id ? (
            <GradBg className="rounded-full" key={cat.id}>
              <Button
                className="bg-transparent text-foreground rounded-full border-none"
                size={"sm"}
                variant={"outline"}
              >
                {cat.title}
              </Button>
            </GradBg>
          ) : (
            <Button
              className="bg-transparent text-foreground rounded-full border"
              size={"sm"}
              variant={"outline"}
              key={cat.id}
              onClick={() => {
                setCurrentCat(cat);
                api?.scrollTo(0);
              }}
            >
              {cat.title}
            </Button>
          ),
        )}
      </div>

      {/* products */}
      <div className="p-3">
        <Carousel
          setApi={setApi}
          opts={{
            direction: "rtl",
          }}
        >
          <CarouselContent className="pe-12">
            {products.map((prod) =>
              prod?.category?.id === currentCat?.id ? (
                <CarouselItem key={prod.id}>
                  <ProductCard product={prod} />
                </CarouselItem>
              ) : (
                <Fragment key={prod.id}></Fragment>
              ),
            )}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
}

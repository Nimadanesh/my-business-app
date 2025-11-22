import React from "react";
import { Card } from "../ui/card";
import Image from "next/image";
import { Product } from "@/payload-types";
import { Separator } from "../ui/separator";
import Link from "next/link";
import { Button } from "../ui/button";
import { toSlug } from "@/lib/utils";
import TheImage from "../TheImage";

export default function ProductCard({ product }: { product: Product | undefined }) {
  return (
    <Card className="flex flex-col items-center justify-center align-middle gap-4">
      <div className="rounded-xl w-full h-[160px] bg-card px-6 py-12 flex justify-center align-middle items-center">
        {/* <Image
          className="max-w-40 h-auto object-contain "
          // @ts-ignore
          src={product?.image?.url}
          // @ts-ignore
          alt={product?.image?.alt}
          // @ts-ignore
          width={product?.image?.width}
          // @ts-ignore
          height={product?.image?.height}
        /> */}
        <TheImage image={product?.image} className="max-w-40 w-32 h-auto object-contain" />
      </div>
      <div className="w-full">
        <div className="flex items-center w-full justify-between">
          <h3 className="w-7/12"> {product?.title}</h3>
          <div className="w-4/12 text-center">
            {product?.discount && (
              <div className="text-white rounded-md py-1 px-2 text-xs bg-primary">{`تخفیف ${product?.discount}٪`}</div>
            )}
          </div>
        </div>
        <div className="w-full flex justify-around h-8 text-sm mt-6">
          <div className="flex flex-col justify-between align-middle items-center gap-1">
            <div>عرض مفید</div>
            <div dir="ltr">{product?.usefulWidth} m</div>
          </div>
          <Separator orientation="vertical" />
          <div className="flex flex-col justify-between align-middle items-center gap-1">
            <div>عایق</div>
            <div>
              {typeof product?.insulation === "object" && product.insulation !== null
                ? product.insulation.title
                : ""}
            </div>
          </div>
          <Separator orientation="vertical" />
          <div className="flex flex-col justify-between align-middle items-center gap-1">
            <div>حداکثر طول</div>
            <div dir="ltr">{product?.maxHeight} m</div>
          </div>
        </div>
        <Link
          className="w-full"
          href={`/products/${toSlug(typeof product?.category === "object" && product.category !== null ? product.category.title : "")}/${toSlug(product?.title)}`}
        >
          <Button className="w-full mt-8">مشاهده جزئیات</Button>
        </Link>
      </div>
    </Card>
  );
}

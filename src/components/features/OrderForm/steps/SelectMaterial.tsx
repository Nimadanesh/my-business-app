import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import TheImage from "@/components/TheImage";
import React, { useState, useRef } from "react";
import { Product, ProductCategory } from "@/payload-types";
import { cn } from "@/lib/utils";
import GradBg from "@/components/GradBg";
import { useScrollToCenter } from "@/lib/hooks/useScrollToCenter";

export default function SelectMaterial({
  nextStep,
  prevStep,
  items,
  setItems,
  tmpProduct,
  setTmpProduct,
  productCategories,
  products,
}: {
  nextStep: () => void;
  prevStep: () => void;
  items: any[];
  setItems: (items: any[]) => void;
  tmpProduct: Product | null;
  setTmpProduct: (tmpProduct: Product | null) => void;
  productCategories: ProductCategory[];
  products: any[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(productCategories[0]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollToCenter = useScrollToCenter(scrollContainerRef, "data-category-id");

  const handleCategorySelect = (category: ProductCategory) => {
    setSelectedCategory(category);
    scrollToCenter(category.id);
  };

  return (
    <div className="p-2 bg-background">
      {/* category selector */}
      <Card className="bg-background p-0">
        <CardHeader className="p-4 border-b border-surface-border">
          <h3 className=" font-bold">انتخاب متریال</h3>
          <p className="text-foreground font-extralight text-sm opacity-50">
            متریال مورد نیاز خود را انتخاب کنید
          </p>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div
            ref={scrollContainerRef}
            className="flex flex-row gap-4 overflow-x-auto pb-4 pt-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {productCategories.map((category) => (
              <div
                key={category.id}
                data-category-id={category.id}
                className={`p-[1px] rounded-md relative   ${selectedCategory?.id === category.id ? "bg-gradient-to-bl from-primary to-primary/50" : "bg-transparent "}`}
              >
                <button
                  onClick={() => handleCategorySelect(category)}
                  className={`text-foreground bg-background flex flex-col items-center justify-center align-middle gap-1 p-2 rounded-md w-[115px] h-[90px] relative`}
                >
                  <div className="w-24 h-10 flex items-center align-middle justify-center relative rounded-md overflow-hidden">
                    <TheImage image={category.image} className="object-cover w-28" />
                  </div>
                  <span className="font-semibold whitespace-nowrap w-full text-center truncate px-1 overflow-hidden">
                    {category.title}
                  </span>
                </button>
                {selectedCategory?.id === category.id && (
                  <div className="absolute top-0 left-0 w-4 h-4 bg-gradient-to-bl from-primary to-primary/50 rounded-br-md rounded-tl-sm flex items-center justify-center">
                    <svg
                      width="8"
                      height="8"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10 3L4.5 8.5L2 6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div>
            <h3 className="text-primary text-lg">{selectedCategory?.title}</h3>
            <div className="py-4 h-[300px] overflow-y-auto">
              {products
                .filter((product: Product) => {
                  const productCategoryId =
                    typeof product.category === "string" ? product.category : product.category?.id;
                  return productCategoryId === selectedCategory.id;
                })
                .map((product: Product) => (
                  <div className="w-full" key={product.id}>
                    <button
                      onClick={() => {
                        setTmpProduct(product);
                        nextStep();
                      }}
                      className={cn(
                        "w-full flex flex-col md:flex-row gap-2 flex-wrap md:flex-nowrap text-start rounded-md hover:bg-background-hover py-3 ps-3",
                        tmpProduct?.id === product.id && "bg-primary hover:bg-primary",
                      )}
                    >
                      <div>{product.title}</div>
                      {product.usefulWidth && product.usefulWidth > 0 && (
                        <div className="text-sm opacity-50">
                          (عرض مفید {product.usefulWidth} متر)
                        </div>
                      )}
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="w-full mt-auto py-4 bg-background">
        {/* navigation buttons */}
        <GradBg className="w-full">
          <Button className="m-1 p-1 flex-1" disabled={!tmpProduct} onClick={nextStep}>
            بعدی
          </Button>

          <Button className="m-1 p-1 flex-1" variant={"ghost"} onClick={prevStep}>
            بازگشت
          </Button>
        </GradBg>
      </div>
    </div>
  );
}

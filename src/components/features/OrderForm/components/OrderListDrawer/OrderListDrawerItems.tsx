import React from "react";
import { OrderItem } from "../../types";
import Image from "next/image";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ColorBadge } from "../ColorBadge";

export default function OrderListDrawerItems({
  items,
  showDelete = false,
  handleDelete = () => {},
  showPaymentInfo = false,
}: {
  items: OrderItem[];
  showDelete?: boolean;
  handleDelete?: (index: number) => void;
  showPaymentInfo?: boolean;
}) {
  console.log(` items:`, items);
  return (
    <>
      <div className="flex-1 overflow-auto">
        <div className="space-y-6 py-6">
          {items.map((item, index) => (
            <div key={index} className="pb-3 border-b border-border">
              <div className="space-y-3 px-6 py-2">
                <div className="flex items-center justify-between w-full flex-wrap gap-4">
                  <div className="inline-flex items-center gap-2 ">
                    <span className="text-primary font-semibold text-base">
                      {index + 1} - {item.product.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ColorBadge colorName={item.colorName} colorValue={item.colorValue} />
                    {showDelete && (
                      <button className="w-5 h-5" onClick={() => handleDelete(index)}>
                        <Image
                          src="/icons/trash-minus.svg"
                          width={20}
                          height={20}
                          alt="حذف"
                          className="text-muted-foreground"
                        />
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  {item.thickness > 0 && (
                    <span className="text-muted-foreground font-semibold text-sm">
                      ضخامت: {item.thickness} cm
                    </span>
                  )}
                  <div className="flex items-center gap-6">
                    {item.descriptions && (
                      <Popover>
                        <PopoverTrigger>
                          <Image
                            src="/icons/sort-descending-square.svg"
                            width={20}
                            height={20}
                            alt="توضیحات"
                            className="text-muted-foreground"
                          />
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] bg-card text-card-foreground border-border">
                          <p className="text-sm">{item.descriptions}</p>
                        </PopoverContent>
                      </Popover>
                    )}{" "}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground font-semibold text-sm">{item.count} عدد</span>
                  <div className="flex items-center gap-6">
                    {item.length > 0 && (
                      <span className="text-foreground font-semibold text-sm">
                        {item.length} متر
                      </span>
                    )}
                  </div>
                </div>
                {item.totalLength && item.totalLength > 0 && (
                  <div className="flex justify-between items-center">
                    <span className=" font-semibold text-sm">جمع متراژ</span>
                    <span className=" font-semibold text-sm">
                      {item.totalLength?.toLocaleString()} متر
                    </span>
                  </div>
                )}
                {showPaymentInfo && (
                  <div className="flex justify-between items-center">
                    <span className=" font-semibold text-sm">مبلغ</span>
                    <span className=" font-semibold text-sm">
                      {item.price?.toLocaleString()} تومان
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

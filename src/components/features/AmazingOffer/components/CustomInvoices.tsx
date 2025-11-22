"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Wrapper from "./Wrapper";
import { customStateOptions } from "@/lib/config";
import { useQuery } from "@tanstack/react-query";
import { AmazingOffersCustomInvoice } from "@/payload-types";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { cn, dateToJalaali, handleCopy } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Copy, Check } from "lucide-react";
import ProductNotFoundIcon from "@/components/icons/ProductNotFoundIcon";
import Link from "next/link";
import ProductNotFound from "@/components/common/ProductNotFound";

export default function CustomInvoices() {
  const [currentTab, setCurrentTab] = useState(customStateOptions[0]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const {
    isLoading: isQueryLoading,
    data,
    refetch,
  } = useQuery({
    queryKey: ["amazing-offers-invoices"],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/amazing-offers/get-my-custom-invoices");
      return res.data.data as AmazingOffersCustomInvoice[];
    },
    // TODO switch to ws
    refetchInterval: 15000,
  });

  const filteredInvoices = data?.filter((invoice) => invoice.state === currentTab.value);

  return (
    <>
      <Wrapper title={"اتاق معاملات" + " - " + "سفارشات اختصاصی"}>
        <div className="flex flex-col gap-3 p-4 bg-background">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {customStateOptions.map((tab) => (
              <Button
                key={tab.value}
                size={"sm"}
                variant={currentTab.value === tab.value ? "default" : "secondary"}
                onClick={() => setCurrentTab(tab)}
              >
                {tab.label}{" "}
                {data && `(${data.filter((invoice) => invoice.state === tab.value).length})`}
              </Button>
            ))}
          </div>

          <div className="flex flex-col gap-3 bg-background">
            {isQueryLoading ? (
              <div className="flex flex-col gap-3">
                <Skeleton className="w-full h-[500px]" />
                <Skeleton className="w-full h-[500px]" />
              </div>
            ) : filteredInvoices?.length === 0 ? (
              <ProductNotFound
                className="mt-20"
                title="سفارشی یافت نشد!"
                description="شما سفارش ثبت شده ای ندارید"
                link="/features/amazing-offers/custom"
                buttonText="ثبت سفارش اختصاصی"
              />
            ) : (
              filteredInvoices?.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex flex-col bg-background rounded-lg overflow-hidden"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between p-4">
                    <Badge
                      variant="outline"
                      className={cn(
                        "border-green-500 text-green-500",
                        invoice.state === "answered" && "border-yellow-500 text-yellow-500",
                      )}
                    >
                      {customStateOptions.find((opt) => opt.value === invoice.state)?.label ||
                        "نامشخص"}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-none text-muted-foreground text-xs flex justify-center items-center gap-2 cursor-pointer hover:bg-background-hover transition-colors"
                      onClick={() => handleCopy(invoice.orderCode, setCopiedCode)}
                    >
                      {copiedCode === invoice.orderCode ? (
                        <Check size={14} className="text-green-500" />
                      ) : (
                        <Copy size={14} />
                      )}
                      {invoice.orderCode}
                    </Badge>
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-col gap-2 p-4 pt-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-white">
                        {typeof invoice.product === "object" &&
                          typeof invoice.product?.title === "string" &&
                          invoice.product?.title}
                      </h3>
                    </div>

                    {/* Panel Details */}
                    {typeof invoice.product === "object" && (
                      <div className="flex flex-col text-[0.85rem] gap-3 pt-2">
                        {/* {typeof invoice.product === 'object' && (
                          <div className="flex items-center gap-1">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{
                                backgroundColor: '#' + invoice.product?.['color-value'],
                              }}
                            />
                            {invoice.product?.['color-name']}
                          </div>
                        )} */}
                        <div className="flex justify-between ">
                          <span className="text-gray-400">طول پانل:</span>
                          <span dir="ltr">{invoice.height} m</span>
                        </div>
                        <div className="flex justify-between ">
                          <span className="text-gray-400">تعداد:</span>
                          <span dir="ltr">{invoice.count}</span>
                        </div>
                        <div className="flex justify-between ">
                          <span className="text-gray-400">میزان سفارش:</span>
                          <span dir="rtl">
                            {typeof invoice === "object" &&
                              (invoice?.count || 0) * (invoice?.height || 0)}{" "}
                            متر مربع
                          </span>
                        </div>
                        {invoice.description && (
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-nowrap pl-2">توضیحات :</span>
                            <span className="text-left">{invoice.description}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-gray-400">تاریخ سفارش:</span>
                          <span className="font-medium">
                            {dateToJalaali(invoice.createdAt, {
                              showDay: true,
                              showMonth: true,
                              showYear: true,
                              showTime: true,
                            })}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex flex-col p-4 border-t border-surface-border">
                    <Link href={`/features/amazing-offers/custom`}>
                      <Button className="w-full" size="lg">
                        تکرار خرید
                      </Button>
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="py-20 bg-background"></div>
      </Wrapper>
    </>
  );
}

"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { OrderFormInvoice } from "@/payload-types";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import Wrapper from "./components/Wrapper";
import OrderFormInvoiceCard from "./components/OrderFormInvoiceCard";
import { orderFormOrderStates } from "@/lib/config";
import { handleCopy } from "@/lib/utils";
import ProductNotFound from "@/components/common/ProductNotFound";
import { useScrollToCenter } from "@/lib/hooks/useScrollToCenter";

const PRODUCTION_STATES = ["in-production-line", "production-completed", "loaded"] as const;
type ProductionState = (typeof PRODUCTION_STATES)[number];

export const orderFormInvoicesTabs = [
  ...orderFormOrderStates.filter(
    (state) => !PRODUCTION_STATES.includes(state.value as ProductionState),
  ),
  {
    label: "ثبت شده",
    value: "registered",
  },
];

export default function Invoices() {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollToCenter = useScrollToCenter(scrollContainerRef);
  const [currentTab, setCurrentTab] = useState<(typeof orderFormInvoicesTabs)[number]>(
    orderFormInvoicesTabs[0],
  );
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const {
    isLoading: isQueryLoading,
    data: invoices,
    refetch: refetchInvoices,
  } = useQuery({
    queryKey: ["order-form-invoices"],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/order-form/get-my-invoices");
      return res.data.data as OrderFormInvoice[];
    },
    // TODO switch to ws
    refetchInterval: 15000,
  });

  const getInvoiceCount = (tabValue: string) => {
    if (!invoices) return 0;
    return tabValue === "registered"
      ? invoices.filter((invoice) => PRODUCTION_STATES.includes(invoice.state as ProductionState))
          .length
      : invoices.filter((invoice) => invoice.state === tabValue).length;
  };

  const filteredInvoices = invoices?.filter((invoice) => {
    if (currentTab.value === "registered") {
      return PRODUCTION_STATES.includes(invoice.state as ProductionState);
    }
    return invoice.state === currentTab.value;
  });

  const handleTabSelect = (tab: (typeof orderFormInvoicesTabs)[number]) => {
    setCurrentTab(tab);
    scrollToCenter(tab.value);
  };

  return (
    <>
      <Wrapper
        title={"پیگیری سفارشات" + " - " + currentTab.label}
        onGoBack={() => router.push("/features/order-form")}
      >
        <div className="flex flex-col gap-3 p-4 bg-background">
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2 overflow-x-auto pb-4 pt-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] border-b-2"
          >
            {orderFormInvoicesTabs.map((tab) => (
              <Button
                key={tab.value}
                data-id={tab.value}
                size={"sm"}
                variant={currentTab.value === tab.value ? "default" : "secondary"}
                onClick={() => handleTabSelect(tab)}
              >
                {tab.label} ({getInvoiceCount(tab.value)})
              </Button>
            ))}
          </div>

          <div className="flex flex-col gap-3 bg-background">
            {isQueryLoading ? (
              <div className="flex flex-col gap-3 mt-4">
                <Skeleton className="w-full h-[240px]" />
                <Skeleton className="w-full h-[240px]" />
              </div>
            ) : filteredInvoices?.length === 0 ? (
              <ProductNotFound
                className="mt-20"
                title="سفارشی یافت نشد!"
                description={`شما سفارش ${currentTab.label} ای ندارید`}
                link="/features/order-form/new"
                buttonText="ثبت سفارش"
              />
            ) : (
              filteredInvoices?.map((invoice) => (
                <OrderFormInvoiceCard
                  key={invoice.id}
                  invoice={invoice}
                  onCopyCode={(text) => handleCopy(text, setCopiedCode)}
                  copiedCode={copiedCode}
                  refetchInvoices={refetchInvoices}
                  currentTab={currentTab}
                  setCurrentTab={setCurrentTab}
                />
              ))
            )}
          </div>
        </div>
        <div className="py-20 bg-background"></div>
      </Wrapper>
    </>
  );
}

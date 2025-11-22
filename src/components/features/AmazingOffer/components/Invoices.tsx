"use client";

import ProductNotFoundIcon from "@/components/icons/ProductNotFoundIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { amazingOfferInvoiceStates } from "@/lib/config";
import { cn, dateToJalaali, handleCopy } from "@/lib/utils";
import { AmazingOffersInvoice, AmazingOffer } from "@/payload-types";
import { useQuery } from "@tanstack/react-query";
import { Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import SuccessPurchaseDrawer from "../../SuccessPurchaseDrawer";
import Wrapper from "./Wrapper";
import ProductNotFound from "@/components/common/ProductNotFound";

export default function Invoices() {
  const [currentTab, setCurrentTab] = useState(amazingOfferInvoiceStates[0]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);

  const {
    isLoading: isQueryLoading,
    data,
    refetch,
  } = useQuery({
    queryKey: ["amazing-offers-invoices"],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/amazing-offers/get-my-invoices");
      return res.data.data as AmazingOffersInvoice[];
    },
    // TODO switch to ws
    refetchInterval: 15000,
  });

  const filteredInvoices = data?.filter((invoice) => invoice.state === currentTab.value);

  const handleSettle = async (invoice: AmazingOffersInvoice) => {
    try {
      setIsLoading(true);

      const response = await axiosInstance.post("/api/amazing-offers/settle", {
        invoice: invoice.id,
      });
      setOrderCode(response.data.orderCode);
      setShowDialog(true);
      refetch();

      // TODO: Handle success (show toast, close drawer etc)
    } catch (error) {
      console.error("Purchase failed:", error);
      // TODO: Handle error (show toast etc)
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SuccessPurchaseDrawer
        showDialog={showDialog}
        setShowDialog={setShowDialog}
        orderCode={orderCode}
        onContinue={() => {
          setCurrentTab(amazingOfferInvoiceStates[1]);
        }}
      />
      <Wrapper title={"اتاق معاملات" + " - " + currentTab.label}>
        <div className="flex flex-col gap-3 p-4 bg-background">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {amazingOfferInvoiceStates.map((tab) => (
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
                link="/features/amazing-offers"
                buttonText="ثبت سفارش"
              />
            ) : (
              filteredInvoices?.map((invoice) => (
                <div key={invoice.id} className="flex flex-col bg-card rounded-lg overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between p-4">
                    <Badge
                      variant="outline"
                      className={cn(
                        "border-purple-500 text-purple-500 text-xs",
                        invoice.state === "settled" && "border-green-500 text-green-500",
                        invoice.state === "sent" && "border-yellow-500 text-yellow-500",
                      )}
                    >
                      {amazingOfferInvoiceStates.find((opt) => opt.value === invoice.state)
                        ?.label || "نامشخص"}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-none text-muted-foreground text-xs flex justify-center items-center gap-2 cursor-pointer hover:bg-muted transition-colors"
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
                  <div className="flex flex-col gap-2 px-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-white">
                        {typeof invoice.offer === "object" &&
                          typeof invoice.offer?.product === "object" &&
                          invoice.offer?.product?.title}
                      </h3>
                    </div>

                    {/* Panel Details */}
                    {typeof invoice.offer === "object" && (
                      <div className="flex flex-col text-[0.85rem] gap-3 pt-2">
                        {typeof invoice.offer === "object" && (
                          <div className="flex items-center gap-1">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{
                                backgroundColor: "#" + invoice.offer?.["color-value"],
                              }}
                            />
                            {invoice.offer?.["color-name"]}
                          </div>
                        )}
                        <div className="flex justify-between ">
                          <span className="text-gray-400">عرض پانل :</span>
                          <span dir="ltr">{invoice.offer?.panelWidth} cm</span>
                        </div>
                        <div className="flex justify-between ">
                          <span className="text-gray-400">طول پانل :</span>
                          <span dir="ltr">{invoice.offer?.panelLength} cm</span>
                        </div>
                        <div className="flex justify-between ">
                          <span className="text-gray-400">فرمینگ :</span>
                          <span>{invoice.offer?.forming}</span>
                        </div>
                        <div className="flex justify-between border-border">
                          <span className="text-muted-foreground">ضخامت پانل :</span>
                          <span dir="ltr">{invoice.offer?.thickness} cm</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Order Details */}
                  <div className="flex text-[0.85rem] flex-col p-4 mt-4 border-t border-border">
                    <h4 className="mb-4 text-muted-foreground">جزییات سفارش</h4>
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">متراژ سفارش داده شده:</span>
                        <span className="font-medium">
                          {typeof invoice.offer === "object" &&
                            (
                              ((invoice.offer?.panelWidth || 0) *
                                (invoice.offer?.panelLength || 0) *
                                (invoice.quantity || 0)) /
                              10000
                            ).toFixed(1)}{" "}
                          متر مربع
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">جزییات ابعاد سفارش:</span>
                        <span className="font-medium">
                          {invoice.quantity} عدد پانل{" "}
                          {typeof invoice.offer === "object" &&
                            (invoice.offer?.panelLength || 0) / 100}{" "}
                          متری
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">تاریخ سفارش:</span>
                        <span className="font-medium">
                          {dateToJalaali(invoice.createdAt, {
                            showDay: true,
                            showMonth: true,
                            showYear: true,
                            showTime: true,
                          })}
                        </span>
                      </div>
                      <div className="flex text-sm justify-between border-t border-border pt-4">
                        <span className="text-muted-foreground">مبلغ کل سفارش:</span>
                        <span className="font-medium text-sm ">
                          {invoice.paymentAmount?.toLocaleString()} تومان
                        </span>
                      </div>
                      <div className="flex  text-sm justify-between">
                        <span className="text-muted-foreground">مبلغ پرداختی:</span>
                        <span className="text-green-200  text-sm font-medium">
                          {invoice.paidAmount?.toLocaleString()} تومان
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">کد محصول:</span>
                        <span className="font-medium">
                          {typeof invoice.offer === "object" && invoice.offer !== null
                            ? (invoice.offer as AmazingOffer).productCode
                            : ""}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-col p-4 border-t border-border">
                    <div className="flex justify-between flex-col gap-1 items-end mb-4">
                      <span className="text-xs text-muted-foreground">مانده صورتحساب</span>
                      <span className=" font-semibold">
                        <span className="text-xl">{invoice.remainingAmount?.toLocaleString()}</span>{" "}
                        <span className="text-sm">تومان</span>
                      </span>
                    </div>
                    {invoice.state === "open" && (
                      <Button
                        isLoading={isLoading}
                        disabled={isLoading}
                        onClick={() => handleSettle(invoice)}
                        className="w-full"
                        size="lg"
                      >
                        تسویه حساب
                      </Button>
                    )}
                    {(invoice.state === "settled" || invoice.state === "sent") && (
                      <Link href={`/features/amazing-offers/#${invoice.offer?.productCode}`}>
                        <Button className="w-full" size="lg">
                          تکرار خرید
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="py-20"></div>
      </Wrapper>
    </>
  );
}

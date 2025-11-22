import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Product, OrderFormInvoice } from "@/payload-types";
import { ColorBadge } from "./ColorBadge";
import { orderFormOrderStates } from "@/lib/config";
import { DateBadge } from "./DateBadge";
import { CopyOrderCodeBadge } from "./CopyOrderCodeBadge";
import { OrderItem } from "../types";
import OrderListInvoiceDrawerWatingForAnswer from "./OrderListDrawer/OrderListInvoiceDrawerWatingForAnswer";
import OrderListInvoiceDrawerAnswered from "./OrderListDrawer/OrderListInvoiceDrawerAnswered";
import OrderListInvoiceDrawerSubmitted from "./OrderListDrawer/OrderListInvoiceDrawerSubmitted";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { Info } from "lucide-react";

interface OrderFormInvoiceCardProps {
  invoice: OrderFormInvoice;
  onCopyCode: (code: string) => void;
  copiedCode: string | null;
  refetchInvoices: () => void;
  setCurrentTab: React.Dispatch<React.SetStateAction<{ label: string; value: string }>>;
  currentTab: { label: string; value: string };
}

export default function OrderFormInvoiceCard({
  invoice,
  onCopyCode,
  copiedCode,
  refetchInvoices,
  setCurrentTab,
  currentTab,
}: OrderFormInvoiceCardProps) {
  const [showDrawer, setShowDrawer] = useState(false);

  console.log(` invoice:`, invoice);
  const orderItems: OrderItem[] =
    invoice.items?.map((item) => {
      if (!item.product) {
        throw new Error("Product is required");
      }

      const product =
        typeof item.product === "object"
          ? item.product
          : ({
              id: item.product,
              title: item.product,
              updatedAt: new Date().toISOString(),
              createdAt: new Date().toISOString(),
            } as Product);

      return {
        product,
        colorName: item.colorName || "",
        colorValue: item.colorValue || "",
        thickness: item.thickness || 0,
        count: item.count || 0,
        length: item.length || 0,
        descriptions: item.descriptions || "",
        announcedPrice: item.announcedPrice || 0,
        price: item.price || 0,
        totalLength: item.totalLength || 0,
      };
    }) || [];

  console.log(` orderItems:`, orderItems);

  const renderDrawer = () => {
    switch (invoice.state) {
      case "wating-for-answer":
        return (
          <OrderListInvoiceDrawerWatingForAnswer
            open={showDrawer}
            onOpenChange={setShowDrawer}
            invoice={invoice}
            items={orderItems}
            orderDate={invoice.createdAt}
            orderCode={invoice.orderCode || ""}
            orderId={invoice.id}
            refetchInvoices={refetchInvoices}
            setCurrentTab={setCurrentTab}
          />
        );

      case "answered":
        return (
          <OrderListInvoiceDrawerAnswered
            open={showDrawer}
            onOpenChange={setShowDrawer}
            invoice={invoice}
            items={orderItems}
            orderDate={invoice.createdAt}
            orderCode={invoice.orderCode || ""}
            orderId={invoice.id}
            refetchInvoices={refetchInvoices}
            setCurrentTab={setCurrentTab}
          />
        );
      case "in-production-line":
      case "production-completed":
      case "loaded":
        return (
          <OrderListInvoiceDrawerSubmitted
            open={showDrawer}
            onOpenChange={setShowDrawer}
            invoice={invoice}
            items={orderItems}
            orderDate={invoice.createdAt}
            orderCode={invoice.orderCode || ""}
            orderId={invoice.id}
            refetchInvoices={refetchInvoices}
            setCurrentTab={setCurrentTab}
          />
        );
      default:
        return <></>;
    }
  };

  return (
    <>
      <div className="flex flex-col bg-muted rounded-lg overflow-hidden gap-4 mt-4">
        <div className="flex flex-wrap px-4 pt-4 gap-2">
          <DateBadge date={invoice.createdAt} />
          <OrderStatusBadge className="justify-between" state={invoice.state} invoice={invoice} />
        </div>

        {/* Order Details */}
        <div className="flex flex-col gap-2 px-4">
          {invoice.items?.map((item, index) => (
            <div key={index} className="flex flex-col border-b border-surface-border last:border-0">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <span className="text-primary text-base font-semibold">
                  {index + 1} -{" "}
                  {typeof item.product === "object"
                    ? (item.product as Product).title
                    : item.product}
                </span>
                <div className="flex items-center gap-2">
                  {item.colorName && item.colorValue && (
                    <ColorBadge colorName={item.colorName} colorValue={item.colorValue} />
                  )}
                </div>
              </div>
              {item.thickness && Number(item.thickness) > 0 ? (
                <span className="text-muted-foreground mt-2">ضخامت {item.thickness} cm</span>
              ) : (
                <></>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-col p-4 pt-0">
          <Button className="w-full" size="lg" onClick={() => setShowDrawer(true)}>
            جزییات سفارش
          </Button>
        </div>
      </div>

      {renderDrawer()}
    </>
  );
}

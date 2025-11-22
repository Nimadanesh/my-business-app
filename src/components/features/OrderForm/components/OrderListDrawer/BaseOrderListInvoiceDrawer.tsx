import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { useState } from "react";
import { CopyOrderCodeBadge } from "../CopyOrderCodeBadge";
import { DateBadge } from "../DateBadge";
import { OrderItem } from "../../types";
import { cn, handleCopy } from "@/lib/utils";
import OrderListDrawerItems from "./OrderListDrawerItems";
import { OrderStatusBadge } from "../OrderStatusBadge";
import { OrderFormInvoice } from "@/payload-types";

interface BaseOrderListInvoiceDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: OrderItem[];
  orderDate?: string | Date;
  orderCode?: string;
  orderId?: string;
  invoice: OrderFormInvoice;
  refetchInvoices: () => void;
  setCurrentTab: React.Dispatch<React.SetStateAction<{ label: string; value: string }>>;
  children?: React.ReactNode;
  additionalInfo?: React.ReactNode;
  showPaymentInfo?: boolean;
}

export default function BaseOrderListInvoiceDrawer({
  open,
  onOpenChange,
  items,
  orderDate,
  orderCode,
  orderId,
  refetchInvoices,
  setCurrentTab,
  invoice,
  children,
  additionalInfo,
  showPaymentInfo = false,
}: BaseOrderListInvoiceDrawerProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-[90dvh] p-0 bg-card rounded-t-[25px]">
        <div className="flex flex-col h-full">
          <DrawerHeader className="flex flex-col items-center gap-4 border-b border-border px-4 py-2.5">
            <DrawerTitle className="text-foreground text-base font-semibold">
              مشاهده جزئیات
            </DrawerTitle>
            {(orderDate || orderCode) && (
              <div className="flex gap-2">
                {orderDate && <DateBadge date={orderDate} />}
                {orderCode && (
                  <CopyOrderCodeBadge
                    orderCode={orderCode}
                    onCopyCode={(code) => handleCopy(code, setCopiedCode)}
                    copiedCode={copiedCode}
                  />
                )}
              </div>
            )}
            <OrderStatusBadge className="justify-between" state={invoice.state} invoice={invoice} />
          </DrawerHeader>

          <OrderListDrawerItems items={items} showPaymentInfo={showPaymentInfo} />

          {additionalInfo}

          <div className="p-6 bg-muted flex justify-center items-center w-full gap-4">
            {children}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

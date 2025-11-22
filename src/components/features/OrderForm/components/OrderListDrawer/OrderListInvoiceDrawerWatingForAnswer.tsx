import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import Image from "next/image";
import { useState } from "react";
import { CopyOrderCodeBadge } from "../CopyOrderCodeBadge";
import { DateBadge } from "../DateBadge";
import { OrderItem } from "../../types";
import { cn, handleCopy } from "@/lib/utils";
import OrderListDrawerItems from "./OrderListDrawerItems";
import { RefreshCcw } from "lucide-react";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { toast } from "react-hot-toast";
import { orderFormInvoicesTabs } from "../../Invoices";
import { OrderStatusBadge } from "../OrderStatusBadge";
import { OrderFormInvoice } from "@/payload-types";
import { DeleteOrderDialog } from "./DeleteOrderDialog";
import BaseOrderListInvoiceDrawer from "./BaseOrderListInvoiceDrawer";
import { useReInquiry } from "./useReInquiry";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: OrderItem[];
  orderDate?: string | Date;
  orderCode?: string;
  orderId?: string;
  invoice: OrderFormInvoice;
  refetchInvoices: () => void;
  setCurrentTab: React.Dispatch<React.SetStateAction<{ label: string; value: string }>>;
}

export default function OrderListInvoiceDrawerWatingForAnswer({
  open,
  onOpenChange,
  items,
  orderDate,
  orderCode,
  orderId,
  refetchInvoices,
  setCurrentTab,
  invoice,
}: Props) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const { isReInquiryLoading, handleReInquiry } = useReInquiry({
    orderId,
    refetchInvoices,
    onSuccess: () => {
      setCurrentTab(orderFormInvoicesTabs[0]);
      onOpenChange(false);
    },
  });

  const actions = (
    <>
      <Button className="w-full" disabled={isReInquiryLoading} onClick={handleReInquiry}>
        <RefreshCcw className={cn(isReInquiryLoading && "animate-spin")} />
        استعلام مجدد
      </Button>
      <Button
        disabled={isReInquiryLoading}
        variant={"outline"}
        className="w-full text-foreground py-5"
        onClick={() => setIsDeleteDialogOpen(true)}
      >
        <span className="text-xs font-medium">حذف </span>
      </Button>
      <DeleteOrderDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        orderId={orderId}
        onSuccess={() => {
          refetchInvoices();
          onOpenChange(false);
          setCurrentTab(orderFormInvoicesTabs[0]);
        }}
      />
    </>
  );

  return (
    <BaseOrderListInvoiceDrawer
      open={open}
      onOpenChange={onOpenChange}
      items={items}
      orderDate={orderDate}
      orderCode={orderCode}
      orderId={orderId}
      refetchInvoices={refetchInvoices}
      setCurrentTab={setCurrentTab}
      invoice={invoice}
    >
      {actions}
    </BaseOrderListInvoiceDrawer>
  );
}

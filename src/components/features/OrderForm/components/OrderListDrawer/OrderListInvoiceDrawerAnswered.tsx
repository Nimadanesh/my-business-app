import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { useState } from "react";
import { CopyOrderCodeBadge } from "../CopyOrderCodeBadge";
import { DateBadge } from "../DateBadge";
import { OrderItem } from "../../types";
import { cn, handleCopy } from "@/lib/utils";
import OrderListDrawerItems from "./OrderListDrawerItems";
import { MoreVertical, RefreshCcw } from "lucide-react";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { toast } from "react-hot-toast";
import { orderFormInvoicesTabs } from "../../Invoices";
import { OrderStatusBadge } from "../OrderStatusBadge";
import { OrderFormInvoice } from "@/payload-types";
import { DeleteOrderDialog } from "./DeleteOrderDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import BaseOrderListInvoiceDrawer from "./BaseOrderListInvoiceDrawer";
import SuccessPurchaseDrawer from "@/components/features/SuccessPurchaseDrawer";
import { useRouter } from "next/navigation";
import { InvoiceInfo } from "./InvoiceInfo";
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

export default function OrderListInvoiceDrawerAnswered({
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
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPaymentLoading, setIsPaymentLoading] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const router = useRouter();

  const { isReInquiryLoading, handleReInquiry } = useReInquiry({
    orderId,
    refetchInvoices,
    onSuccess: () => {
      setCurrentTab(orderFormInvoicesTabs[0]);
      onOpenChange(false);
    },
  });

  const handlePayment = async () => {
    try {
      setIsPaymentLoading(true);
      const res = await axiosInstance.post("/api/order-form/settle", {
        invoice: orderId,
      });
      refetchInvoices();
      setShowSuccessDialog(true);
      toast.success(res.data.message, { duration: 5000 });
      onOpenChange(false);
      setCurrentTab(orderFormInvoicesTabs[2]);
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "خطا در پردازش پرداخت", { duration: 5000 });
    } finally {
      setIsPaymentLoading(false);
    }
  };

  const actions = (
    <>
      <DropdownMenu dir="rtl" open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
        <DropdownMenuTrigger>
          <div>
            <Button variant="outline" size="icon" className="h-10 w-10">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-background border-border">
          <DropdownMenuItem
            disabled={isReInquiryLoading}
            onSelect={handleReInquiry}
            className="flex items-center gap-2"
          >
            <RefreshCcw className={cn("h-4 w-4", isReInquiryLoading && "animate-spin")} />
            استعلام مجدد
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled={isReInquiryLoading}
            onSelect={() => {
              setIsRemoveDialogOpen(true);
              setIsDropdownOpen(false);
            }}
            className="text-destructive"
          >
            حذف
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button
        className="w-full"
        onClick={handlePayment}
        isLoading={isPaymentLoading}
        disabled={isPaymentLoading}
      >
        پرداخت
      </Button>
    </>
  );

  return (
    <>
      <DeleteOrderDialog
        open={isRemoveDialogOpen}
        onOpenChange={setIsRemoveDialogOpen}
        orderId={orderId}
        onSuccess={() => {
          refetchInvoices();
          onOpenChange(false);
        }}
      />
      <SuccessPurchaseDrawer
        showDialog={showSuccessDialog}
        setShowDialog={setShowSuccessDialog}
        orderCode={orderCode}
        onContinue={() => {
          setShowSuccessDialog(false);
          setCurrentTab(orderFormInvoicesTabs[2]);
        }}
      />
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
        additionalInfo={<InvoiceInfo invoice={invoice} />}
        showPaymentInfo={true}
      >
        {actions}
      </BaseOrderListInvoiceDrawer>
    </>
  );
}

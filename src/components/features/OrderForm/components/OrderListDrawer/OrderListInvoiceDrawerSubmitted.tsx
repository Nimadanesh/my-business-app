import { Button } from "@/components/ui/button";
import { OrderItem } from "../../types";
import { OrderFormInvoice } from "@/payload-types";
import BaseOrderListInvoiceDrawer from "./BaseOrderListInvoiceDrawer";
import { Phone } from "lucide-react";
import { InvoiceInfo } from "./InvoiceInfo";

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

export default function OrderListInvoiceDrawerSubmitted({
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
  const actions = (
    <Button className="w-full" onClick={() => (window.location.href = "tel:+989123456789")}>
      <Phone className="h-4 w-4 ml-2" />
      تماس با پشتیبانی
    </Button>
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
      additionalInfo={<InvoiceInfo invoice={invoice} />}
      showPaymentInfo={true}
    >
      {actions}
    </BaseOrderListInvoiceDrawer>
  );
}

import { DateBadge } from "../DateBadge";
import { OrderFormInvoice } from "@/payload-types";

interface InvoiceInfoProps {
  invoice: OrderFormInvoice;
}

export function InvoiceInfo({ invoice }: InvoiceInfoProps) {
  return (
    <div className="bg-muted border-t border-border p-4 space-y-3">
      {invoice.productionDate && (
        <div className="flex justify-between items-center font-semibold">
          <span>تاریخ تولید</span>
          <DateBadge date={invoice.productionDate} showLabel={false} />
        </div>
      )}
      {invoice.shippingMethod && (
        <div className="flex flex-col gap-1">
          <div className="flex justify-between items-center font-semibold">
            <span>روش ارسال</span>
            <span>{invoice.shippingMethod === "factory" ? "کارخانه" : "مشتری"}</span>
          </div>
          {invoice.shippingMethod === "factory" && invoice.address && (
            <p className="text-xs text-muted-foreground text-right">آدرس: {invoice.address}</p>
          )}
        </div>
      )}
      {invoice.paymentAmount && (
        <div className="flex justify-between items-center text-primary font-semibold">
          <span>قابل پرداخت</span>
          <span>{invoice.paymentAmount.toLocaleString("fa-IR")} تومان</span>
        </div>
      )}
      {invoice.paidAmount && (
        <div className="flex justify-between items-center text-primary font-semibold">
          <span>پرداخت شده</span>
          <span>{invoice.paidAmount.toLocaleString("fa-IR")} تومان</span>
        </div>
      )}
    </div>
  );
}

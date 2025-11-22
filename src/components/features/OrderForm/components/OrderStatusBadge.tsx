import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { orderFormOrderStates } from "@/lib/config";
import { OrderFormInvoice } from "@/payload-types";

interface OrderStatusBadgeProps {
  state: string | null | undefined;
  invoice: OrderFormInvoice;
  className?: string;
}

export function OrderStatusBadge({ state, invoice, className }: OrderStatusBadgeProps) {
  return (
    <div className={cn("flex items-center justify-between gap-2", className)}>
      <Badge variant="outline">
        <span className="text-xs opacity-50 me-1">وضعیت: </span>
        <span className="text-xs">
          {orderFormOrderStates.find((state) => state.value === invoice.state)?.label ||
            invoice.state}
        </span>
      </Badge>
    </div>
  );
}

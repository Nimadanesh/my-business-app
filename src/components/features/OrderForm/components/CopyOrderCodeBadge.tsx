import React from "react";
import { Badge } from "@/components/ui/badge";
import { Check, Copy } from "lucide-react";

interface CopyOrderCodeBadgeProps {
  orderCode: string;
  onCopyCode: (code: string) => void;
  copiedCode: string | null;
}

export function CopyOrderCodeBadge({ orderCode, onCopyCode, copiedCode }: CopyOrderCodeBadgeProps) {
  return (
    <Badge
      variant="outline"
      className="border p-2 text-xs flex justify-center items-center gap-2 cursor-pointer hover:bg-surface-hover transition-colors"
      onClick={() => orderCode && onCopyCode(orderCode)}
    >
      <div className="flex items-center gap-2">
        {copiedCode === orderCode ? (
          <Check size={14} className="text-green-500" />
        ) : (
          <Copy size={14} />
        )}
        {orderCode}
      </div>
    </Badge>
  );
}

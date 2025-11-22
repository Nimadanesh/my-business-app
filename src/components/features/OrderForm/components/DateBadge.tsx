import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { dateToJalaali } from "@/lib/utils";

interface DateBadgeProps {
  date: string | Date;
  showLabel?: boolean;
}

export function DateBadge({ date, showLabel = true }: DateBadgeProps) {
  return (
    <Badge variant="outline" className={cn("")}>
      {showLabel && <span className="text-xs font-semibold me-1 opacity-50">تاریخ: </span>}
      <span className="text-xs">
        {dateToJalaali(new Date(date), {
          showYear: true,
          showMonth: true,
          showDay: true,
        })}
      </span>
    </Badge>
  );
}

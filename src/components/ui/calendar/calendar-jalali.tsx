"use client";

import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { DayPicker } from "react-day-picker/jalali";
import { faIR } from "date-fns-jalali/locale";
import { cn } from "@/lib/utils";
import { getClassNames } from "./calendar.styles";

export type CalendarJalaliProps = React.ComponentProps<typeof DayPicker>;

function CalendarJalali({
  components,
  showOutsideDays = true,
  className,
  classNames,
  ...props
}: CalendarJalaliProps) {
  const formatWeekdayName: (date: Date) => string = (date) => {
    const weekdays = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
    return weekdays[date.getDay()];
  };

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      dir="rtl"
      className={cn("p-3", className)}
      classNames={{
        ...getClassNames(props),
        nav_button: cn(
          "text-white border border-white hover:bg-white hover:text-black transition-colors",
          classNames?.nav_button,
        ),
        day_selected: cn(
          "!bg-white !text-black hover:!bg-white hover:!text-black focus:!bg-white focus:!text-black",
          classNames?.day_selected,
        ),
        ...classNames,
      }}
      components={{
        Chevron(props) {
          if (props.orientation === "left")
            return <ChevronRightIcon className="h-4 w-4 border-white text-white" />;
          else if (props.orientation === "right")
            return <ChevronLeftIcon className="h-4 w-4 border-white text-white" />;
          return <span />;
        },
        ...components,
      }}
      formatters={{ formatWeekdayName }}
      locale={faIR}
      {...props}
    />
  );
}
CalendarJalali.displayName = "CalendarJalali";

export { CalendarJalali };

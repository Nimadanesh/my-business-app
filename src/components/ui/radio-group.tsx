"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle, Square } from "lucide-react";

import { cn } from "@/lib/utils";

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return <RadioGroupPrimitive.Root className={cn("grid gap-2", className)} {...props} ref={ref} />;
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "aspect-square cursor-pointer h-5 w-5 rounded-md border border-primary text-foreground shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        {/* <Square className="h-[1rem] w-[1rem] fill-foreground rounded-sm" /> */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.49989 9.00011C4.49939 9.00011 4.49889 9.00011 4.49789 9.00011C4.36439 8.99961 4.23739 8.94612 4.14389 8.85112L2.14389 6.82012C1.94989 6.62312 1.95239 6.30662 2.14939 6.11312C2.34639 5.91962 2.66239 5.92161 2.85639 6.11861L4.50289 7.79061L9.14689 3.14711C9.34239 2.95161 9.65839 2.95161 9.85389 3.14711C10.0494 3.34211 10.0494 3.65911 9.85389 3.85411L4.85389 8.85411C4.75989 8.94761 4.63239 9.00011 4.49989 9.00011Z"
            fill="#188BFF"
          />
        </svg>
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };

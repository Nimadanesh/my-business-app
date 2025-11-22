import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.ComponentProps<"input"> {
  isLoading?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, isLoading, disabled, ...props }, ref) => {
    const computedDisabled = disabled || isLoading;

    return (
      <input
        type={type}
        className={cn(
          "flex h-9 w-full rounded-md border border-border focus:border-input bg-input px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground/60 placeholder:text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className,
        )}
        ref={ref}
        disabled={computedDisabled}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };

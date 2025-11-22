import * as React from "react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const InternalFloatingInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return <Input placeholder=" " className={cn("peer", className)} ref={ref} {...props} />;
  },
);

const FloatingLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentPropsWithoutRef<typeof Label>
>(({ className, ...props }, ref) => {
  return (
    <Label
      className={cn(
        `peer-focus:secondary peer-focus:dark:secondary absolute start-2 top-2 z-10
         origin-[0] -translate-y-4 scale-75 transform bg-input rounded-sm px-2 text-sm
        text-foreground/70 duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2
         peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:text-primary
         peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:bg-background
        rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 translate-x-1/4 peer-placeholder-shown:translate-x-0 cursor-text`,
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});

type FloatingLabelInputProps = InputProps & { label?: string };

const FloatingLabelInput = React.forwardRef<
  React.ElementRef<typeof InternalFloatingInput>,
  React.PropsWithoutRef<FloatingLabelInputProps>
>(({ id, label, ...props }, ref) => {
  return (
    <div className="relative">
      <InternalFloatingInput ref={ref} id={id} {...props} />
      <FloatingLabel htmlFor={id}>{label}</FloatingLabel>
    </div>
  );
});
FloatingLabelInput.displayName = "FloatingLabelInput";

const FloatingInput = React.forwardRef<HTMLInputElement, InputProps & { label: string }>(
  ({ id, label, className, ...props }, ref) => {
    return (
      <div className="relative">
        <InternalFloatingInput id={id} ref={ref} className={cn("py-5", className)} {...props} />
        <FloatingLabel htmlFor={id}>{label}</FloatingLabel>
      </div>
    );
  },
);
FloatingInput.displayName = "FloatingInput";

export { InternalFloatingInput, FloatingLabel, FloatingLabelInput, FloatingInput };

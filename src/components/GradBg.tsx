import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export default function GradBg({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <div
        // className={cn(
        //   "bg-[linear-gradient(to_left,_#1671CD,_#141E2A)] p-[1px] rounded-md",
        //   className,
        // )}

        className={cn(
          "bg-gradient-to-l from-primary to-gradient-dark p-[1px] rounded-md",
          className,
        )}
      >
        <div
          className={cn(
            "flex justify-center align-middle items-center w-full bg-input rounded-md",
            className,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

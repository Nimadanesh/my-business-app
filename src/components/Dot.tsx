import { cn } from "@/lib/utils";
import React from "react";

export default function Dot({ className = "" }: { className?: string }) {
  return (
    // <span className="relative flex justify-center align-middle items-center size-3">
    //   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
    //   <span className="relative inline-flex size-2 rounded-full bg-primary"></span>
    // </span>
    <div
      className={cn(
        "bg-primary w-2 h-2 rounded-full p-[0.25rem] shadow-[0_0_14px_hsl(var(--primary))]",
        className,
      )}
    ></div>
  );
}

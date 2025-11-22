import React from "react";
import { cn } from "@/lib/utils";
import { AppSetting } from "@/payload-types";
import TheImage from "./TheImage";

export default function Logo({
  appSetting,
  className,
}: {
  appSetting: AppSetting;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-2 align-middle items-center drop-shadow-sm", className)}>
      <TheImage className="w-8 h-8" image={appSetting?.logo} loading="eager" />
      <div className="text-primary">{appSetting?.app_title}</div>
    </div>
  );
}

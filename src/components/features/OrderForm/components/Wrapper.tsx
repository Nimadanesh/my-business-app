"use client";

import React from "react";
import AngleLeftSmall from "@/components/icons/AngleLeftSmall";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OrderFormWrapperProps {
  children: React.ReactNode;
  title: string;
  onGoBack?: () => void;
  className?: string;
}

export default function Wrapper({
  children,
  title,
  onGoBack,
  className,
}: OrderFormWrapperProps & { className?: string }) {
  return (
    <div
      dir="rtl"
      className={`absolute inset-0 w-full h-full bg-background pt-12 ${className || ""}`}
    >
      <div className="w-full h-full relative bg-background">
        <div className="flex items-center justify-between p-3 backdrop-blur-md bg-background/80 fixed top-0 left-0 right-0 z-10">
          <div className="w-1/12"></div>
          <div className="w-10/12 text-center text-sm">{title}</div>
          <div className="w-1/12 flex items-center justify-end">
            <Button variant={"outline"} onClick={onGoBack}>
              <ArrowLeft width={16} height={16} />
            </Button>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

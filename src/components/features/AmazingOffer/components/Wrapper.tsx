"use client";

import React from "react";
import { Navigation } from "./Navigation";
import AngleLeftSmall from "@/components/icons/AngleLeftSmall";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WrapperProps {
  children: React.ReactNode;
  title: string;
}

export default function Wrapper({ children, title }: WrapperProps) {
  const router = useRouter();
  return (
    <div dir="rtl" className="absolute inset-0 w-full h-full bg-background pt-14">
      <div className="w-full h-full relative bg-background">
        <div className=" flex items-center justify-evenly px-4 py-2 backdrop-blur-md bg-background/80 fixed top-0 left-0 right-0 z-10">
          <div className="w-1/12">
            <Navigation icon="vertical" />
          </div>
          <div className="text-sm text-center w-10/12">{title}</div>

          <div className="w-1/12 flex items-center justify-end">
            <Button
              variant={"outline"}
              className=""
              onClick={() =>
                window.location.pathname === "/features/amazing-offers"
                  ? router.push("/")
                  : router.back()
              }
            >
              <ArrowLeft className="" />
            </Button>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

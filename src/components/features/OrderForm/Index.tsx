"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Wrapper from "./components/Wrapper";
import AngleLeftSmall from "@/components/icons/AngleLeftSmall";
import { useRouter } from "next/navigation";
const items = [
  {
    title: "سفارش جدید",
    slug: "new/#index",
  },
  {
    title: "پیگیری سفارشات",
    slug: "invoices",
  },
];

export default function Index() {
  const router = useRouter();
  return (
    <Wrapper
      title="فرم سفارش آنلاین"
      onGoBack={() =>
        window.location.pathname === "/features/order-form" ? router.push("/") : router.back()
      }
    >
      <div className="bg-background min-h-screen">
        <div className="flex flex-col items-center gap-2.5">
          <div className="w-full flex flex-col items-end gap-[15px]">
            <div className="w-full flex flex-col items-end gap-[15px] px-4 pt-[30px]">
              {items.map((item) => (
                <Link
                  key={item.slug}
                  href={`/features/order-form/${item.slug}`}
                  className="w-full flex justify-between items-center px-4 py-2 border border-surface-border rounded-lg"
                >
                  <span className="text-base font-medium text-foreground">{item.title}</span>
                  <AngleLeftSmall className="scale-110 fill-foreground" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}

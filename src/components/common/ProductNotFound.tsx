import Link from "next/link";
import React from "react";
import ProductNotFoundIcon from "../icons/ProductNotFoundIcon";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

export default function ProductNotFound({
  title,
  description,
  link,
  buttonText,
  className,
}: {
  title: string;
  description: string;
  link: string;
  buttonText: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col text-center items-center justify-center", className)}>
      {/* <div className="d"> */}
      <ProductNotFoundIcon width={240} height={240} />
      {/* </div> */}
      <div className="mt-[-20px] mb-8">
        <h1 className="text-lg font-bold">{title}</h1>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
      <Link href={link} className="">
        <Button className="rounded-2xl">{buttonText}</Button>
      </Link>
    </div>
  );
}

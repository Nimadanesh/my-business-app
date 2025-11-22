import { cn } from "@/lib/utils";
import { Media } from "@/payload-types";
import Image from "next/image";
import React from "react";

interface ImageProps {
  image: string | Media | null | undefined;
  className?: string;
  loading?: "lazy" | "eager";
}

export default function TheImage({ image, className, loading = "lazy" }: ImageProps) {
  return (
    <Image
      className={cn(`w-[64px] h-auto object-contain`, className)}
      src={image?.url || "/placeholder.png"}
      alt={image?.alt || "تصویر جایگزین"}
      width={image?.width || 512 / 2}
      height={image?.height || 512 / 2}
      loading={loading}
    />
  );
}

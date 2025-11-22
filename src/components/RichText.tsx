import React from "react";
import { RichText as LexicalRichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { cn } from "@/lib/utils";

export const RichText = ({
  data,
  className,
}: {
  data: SerializedEditorState;
  className: string;
}) => {
  return <LexicalRichText className={cn("LexicalRichText", className)} data={data} />;
};

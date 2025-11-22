import React from "react";
import { QuestionProgress } from "../QuestionProgress";
import { PreInvoiceOptions } from "../Options";
import { Product } from "@/payload-types";
import { PreInvoiceOption } from "../../Data";

export default function SelectProduct({
  title,
  count,
  stepsLength,
  percentage,
  selectedItem,
  items,
  onSelect,
  withOtherOptions,
  onOtherOptions,
}: {
  title: string;
  count: number;
  stepsLength: number;
  percentage: string;
  selectedItem: Product | null | undefined;
  items: Product[];
  onSelect: (item: Product) => void;
  withOtherOptions: boolean;
  onOtherOptions: () => void;
}) {
  return (
    <div className="flex flex-col gap-14">
      <QuestionProgress
        question={title}
        {...{
          currentStep: count,
          stepsLength,
          percentage,
        }}
      />
      <PreInvoiceOptions
        {...{
          withOtherOptions,
          onOtherOptions,
        }}
        selectedItem={selectedItem as PreInvoiceOption | undefined}
        items={items}
        onSelect={onSelect}
      />
    </div>
  );
}

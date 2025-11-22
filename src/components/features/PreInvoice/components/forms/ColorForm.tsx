import React, { Dispatch, SetStateAction } from "react";
import { QuestionProgress } from "../QuestionProgress";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { Product } from "@/payload-types";
export default function ColorForm({
  product,
  currentStep,
  stepsLength,
  percentage,
  colorValue,
  setColorName,
  setColorValue,
  title,
  nextStep,
}: {
  product: Product;
  currentStep: number;
  stepsLength: number;
  percentage: string;
  colorValue: string;
  setColorName: Dispatch<SetStateAction<string>>;
  setColorValue: Dispatch<SetStateAction<string>>;
  title: string;
  nextStep: () => void;
}) {
  return (
    <div className="flex flex-col gap-10">
      <QuestionProgress
        question={title}
        desc=""
        {...{
          currentStep,
          stepsLength,
          percentage,
        }}
      />
      <div className="flex flex-wrap">
        {product?.colors?.map((c) => (
          <div
            className="flex flex-col items-center align-middle justify-center w-1/3 h-36 "
            key={c.colorValue}
          >
            <button
              className={cn(
                "flex flex-col items-center align-middle justify-center gap-2 p-2 border-primary rounded-2xl",
                colorValue === c.colorValue ? "border-2" : "border-none",
              )}
              onClick={() => {
                setColorName(c.colorName || "");
                setColorValue(c.colorValue || "");
                nextStep();
              }}
            >
              <div
                className={cn(`w-[73px] h-[73px] rounded-sm`)}
                style={{
                  backgroundColor: `${c.colorValue}`,
                }}
              ></div>
              <Separator className="w-[80px] " />
              <div>{c.colorName}</div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

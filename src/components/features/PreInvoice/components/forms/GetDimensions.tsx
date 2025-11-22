import React, { useEffect, useState } from "react";
import { QuestionProgress } from "../QuestionProgress";
import { RoofType } from "@/payload-types";
import TheImage from "@/components/TheImage";
import { Slider } from "@/components/ui/slider";
import { defaultDimension, defaultThikness } from "../../Data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function GetDimensions({
  count,
  stepsLength,
  percentage,
  roofType,
  dimensions,
  setDimenstions,
}: {
  count: any;
  stepsLength: any;
  percentage: any;
  roofType: RoofType;
  dimensions: {
    A: string;
    B: string;
    C: string;
    D: string;
    B1: string;
    B2: string;
  };
  setDimenstions: React.Dispatch<
    React.SetStateAction<{
      A: string;
      B: string;
      C: string;
      D: string;
      B1: string;
      B2: string;
    }>
  >;
}) {
  const [activeDim, setActiveDim] = useState<"A" | "B" | "C" | "D" | "B1" | "B2">("A");

  useEffect(() => {
    setDimenstions({
      A: defaultDimension.toString(),
      B: "",
      C: "",
      D: "",
      B1: "",
      B2: "",
    });
  }, [roofType]);

  return (
    <div className="flex flex-col gap-10">
      <QuestionProgress
        question="ابعاد سازه را وارد کنید"
        desc=""
        {...{
          currentStep: count,
          stepsLength,
          percentage,
        }}
      />
      <div className="w-full flex flex-col justify-center align-middle items-center gap-10">
        <TheImage image={roofType.image} className="w-[274px]" loading="eager" />
        <div className="w-full px-4">
          {roofType?.sizes?.map((size) => {
            return (
              <div
                className={cn(
                  "flex-col gap-4 w-full",
                  activeDim === size.value ? "flex" : "hidden",
                )}
                key={size.id}
              >
                <div className="text-center">
                  <div
                    dir="ltr"
                    className="text-2xl font-bold"
                    style={{
                      background: "linear-gradient(to bottom, #0874E1, #A1FFFF)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {dimensions[size?.value]
                      ? `${dimensions[size?.value]} m`
                      : defaultDimension + " m"}
                  </div>
                  <span className="opacity-50 text-xs font-light">{size.name}</span>
                </div>
                <Slider
                  defaultValue={[defaultDimension]}
                  max={100}
                  min={1}
                  step={1}
                  value={[parseInt(dimensions[size?.value]) || defaultDimension]}
                  onValueChange={(value) =>
                    setDimenstions({
                      ...dimensions,
                      [size.value]: value[0],
                    })
                  }
                  className="w-full"
                />
                <div
                  dir="ltr"
                  className="flex flex-row-reverse justify-between mt-0 text-sm text-gray-400"
                >
                  <span>100 m</span>
                  <span>1 m</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="w-full flex flex-row-reverse flex-wrap items-start align-baseline justify-between p-2 gap-6 ">
          {roofType?.sizes?.map((size) => {
            return (
              <div
                className="w-1/6 flex flex-col text-center gap-2 justify-center align-middle items-center"
                key={size.id}
              >
                <Button
                  onClick={() => {
                    setActiveDim(size.value);
                    if (dimensions[size.value] === "") {
                      setDimenstions({
                        ...dimensions,
                        [size.value]: defaultDimension,
                      });
                    }
                  }}
                  variant={activeDim === size.value ? "default" : "ghost"}
                  className={cn(
                    "font-bold text-base w-11 h-11 rounded-sm",
                    activeDim === size.value ? "" : "bg-muted",
                  )}
                >
                  {size.value}
                </Button>
                <div
                  onClick={() => {
                    setActiveDim(size.value);
                    if (dimensions[size.value] === "") {
                      setDimenstions({
                        ...dimensions,
                        [size.value]: defaultDimension,
                      });
                    }
                  }}
                  dir="ltr"
                  className="text-[0.7rem] text-center opacity-50"
                >
                  {dimensions[size?.value] ? `${dimensions[size?.value]} m` : "انتخاب کنید"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

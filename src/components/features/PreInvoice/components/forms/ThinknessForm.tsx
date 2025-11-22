import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import React from "react";
import { QuestionProgress } from "../QuestionProgress";
import { defaultThikness } from "../../Data";

export default function ThinknessForm({
  currentStep,
  stepsLength,
  percentage,
  customThickness,
  setCustomThickness,
  thickness,
  setThickness,
  title,
}) {
  return (
    <div className="flex flex-col gap-8">
      <QuestionProgress
        question={title}
        desc="ضخامت پنل ها را انتخاب کنید"
        {...{
          currentStep,
          stepsLength,
          percentage,
        }}
      />
      <div className="bg-background flex flex-col gap-6 p-3 rounded-lg">
        <div className="flex gap-2 items-center text-sm">
          <Switch
            id="custom-thickness"
            dir="rtl"
            checked={customThickness}
            onCheckedChange={() => {
              setCustomThickness((prev: any) => !prev);
            }}
          />
          <Label className="text-sm" htmlFor="custom-thickness">
            سایز سفارشی
          </Label>
        </div>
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
            {`${thickness} cm`}
          </div>
          <span className="opacity-50 text-xs font-light">ضخامت پانل</span>
        </div>
        {customThickness ? (
          <>
            <Input
              dir="ltr"
              type="number"
              className="border-muted-foreground/70"
              placeholder="سایز سفارشی (cm)"
              onChange={(e) => setThickness(e.target.value)}
              value={thickness.includes("cm") ? undefined : thickness}
            />
          </>
        ) : (
          <div>
            <Slider
              defaultValue={[defaultThikness]}
              max={10}
              min={3}
              step={1}
              value={[parseInt(thickness) || defaultThikness]}
              onValueChange={(value) => setThickness(value[0].toString())}
              className="w-full"
            />
            <div
              dir="ltr"
              className="flex flex-row-reverse justify-between mt-2 text-sm text-gray-400"
            >
              <span>10 cm</span>
              <span>3 cm</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

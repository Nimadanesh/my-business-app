import React from "react";
import { QuestionProgress } from "../QuestionProgress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function Solution({
  currentStep,
  stepsLength,
  percentage,
  solution,
  solutions,
  setSolution,
  nextStep,
}: {
  currentStep: number;
  stepsLength: number;
  percentage: string;
  solution: any;
  solutions: any;
  setSolution: any;
  nextStep: any;
}) {
  return (
    <div className="flex flex-col gap-10">
      <QuestionProgress
        question="کاربری سازه شما چیست؟"
        desc=" نوع کاربری سازه خود را انتخاب کنید "
        {...{
          currentStep,
          stepsLength,
          percentage,
        }}
      />
      <RadioGroup
        value={solution?.id}
        className="flex flex-col gap-6"
        defaultValue="option-one"
        dir="rtl"
      >
        {solutions?.map((sol: any) => (
          <div
            key={sol.id}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => {
              setSolution(sol);
              nextStep();
            }}
          >
            <RadioGroupItem className="" value={sol.id || ""} id={sol.id || ""} />
            <Label htmlFor={sol.title || ""}>{sol.title}</Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}

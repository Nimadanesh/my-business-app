import React from "react";
import { QuestionProgress } from "../QuestionProgress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { RoofType as RoofTypeType } from "@/payload-types";

export default function RoofType({
  currentStep,
  stepsLength,
  percentage,
  roofType,
  setRoofType,
  roofTypes,
  nextStep,
}: {
  currentStep: any;
  stepsLength: any;
  percentage: any;
  roofType: any;
  setRoofType: any;
  roofTypes: RoofTypeType[];
  nextStep: any;
}) {
  return (
    <div className="flex flex-col gap-10">
      <QuestionProgress
        question="نوع سقف سازه شما چیست؟"
        desc="نوع سقف سازه خود را انتخاب کنید"
        {...{
          currentStep,
          stepsLength,
          percentage,
        }}
      />
      <RadioGroup
        value={roofType?.id}
        className="flex flex-col gap-6"
        defaultValue="option-one"
        dir="rtl"
      >
        {roofTypes?.map((roofType: any) => (
          <div
            key={roofType?.id}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => {
              setRoofType(roofType);
              nextStep();
            }}
          >
            <RadioGroupItem className="" value={roofType?.id || ""} id={roofType?.id || ""} />
            <Label htmlFor={roofType?.title || ""}>{roofType?.title}</Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}

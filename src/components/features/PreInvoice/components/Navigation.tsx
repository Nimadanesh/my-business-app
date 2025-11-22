import GradBg from "@/components/GradBg";
import { Button } from "@/components/ui/button";
import React from "react";

export default function Navigation({
  currentStep,
  stepsLength,
  nextStep,
  handleSubmit,
  isLoading,
  prevStep,
  disabled,
}: {
  currentStep: number;
  stepsLength: number;
  nextStep: () => void;
  handleSubmit: () => void;
  isLoading: boolean;
  prevStep: () => void;
  disabled: boolean;
}) {
  return (
    <div className="p-4 w-full mt-auto bg-background">
      {/* navigation buttons */}
      {currentStep !== 0 && currentStep <= stepsLength && (
        <GradBg className="w-full">
          <Button
            className="m-1 p-1 flex-1"
            disabled={disabled}
            onClick={() => (currentStep < stepsLength ? nextStep() : handleSubmit())}
            isLoading={isLoading}
          >
            {currentStep < stepsLength ? "بعدی" : "ثبت"}
          </Button>

          <Button className="m-1 p-1 flex-1" variant={"ghost"} onClick={prevStep}>
            قبلی
          </Button>
        </GradBg>
      )}
    </div>
  );
}

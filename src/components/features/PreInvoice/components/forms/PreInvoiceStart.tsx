import { Button } from "@/components/ui/button";
import { AppSetting } from "@/payload-types";
import React from "react";

export default function PreInvoiceStart({
  appSetting,
  nextStep,
}: {
  appSetting: AppSetting;
  nextStep: () => void;
}) {
  return (
    <div className="flex flex-col justify-center align-middle items-center gap-8 text-center mt-40">
      <p className="text-foreground">{appSetting["pre-invoice-setting"]?.["welcome-message"]}</p>
      <Button className="px-10 " onClick={nextStep}>
        شروع
      </Button>
    </div>
  );
}

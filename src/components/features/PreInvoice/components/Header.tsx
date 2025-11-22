import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import LogoutPopUp from "@/components/common/LogoutPopUp";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PreInvoiceHeaderProps {
  currentStep: number;
  stepsLength: number;
  prevStep: () => void;
}

export default function PreInvoiceHeader({
  currentStep,
  stepsLength,
  prevStep,
}: PreInvoiceHeaderProps) {
  const [showDialog, setShowDialog] = useState(false);

  const router = useRouter();

  const goBack = () => router.push("/");

  return (
    <>
      <LogoutPopUp
        showDialog={showDialog}
        setShowDialog={setShowDialog}
        title="خروج از پیش فاکتور"
        text="آیا از خروج مطمئن هستید؟"
        onClick={goBack}
      />
      <div
        className={cn("p-3 flex", currentStep > stepsLength ? "justify-between" : "justify-end")}
      >
        {currentStep > stepsLength && <div></div>}
        {currentStep > stepsLength && <div>پیش فاکتور</div>}
        <Button
          variant={"outline"}
          className="flex gap-2 items-center"
          onClick={() => (currentStep > 0 ? setShowDialog(true) : goBack())}
        >
          {currentStep > stepsLength ? <></> : <div className="text-sm">خروج از پیش فاکتور</div>}
          <ArrowLeft width={18} height={18} />
        </Button>
      </div>
    </>
  );
}

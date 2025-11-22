import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { formStepChangeTransition } from "@/lib/utils";
import OtpInput from "@/components/common/inputs/OtpInput";
import SuccessPopUp from "./SuccessPopUp";

const OtpInputPopUp = ({
  showDialog,
  step,
  otp,
  otpTimer,
  formValues,
  isLoading,
  setShowDialog,
  setStep,
  setOtp,
  verifyOtp,
  handleSubmitForm,
  onAuthComplete,
}: {
  showDialog: boolean;
  step: string;
  otp: string;
  otpTimer: number;
  isLoading: boolean;
  formValues: any;
  setShowDialog: (showDialog: boolean) => void;
  setStep: (step: string) => void;
  setOtp: (otp: string) => void;
  verifyOtp: (e?: any) => void;
  handleSubmitForm: (formValues: any) => Promise<void>;
  onAuthComplete: () => void;
}) => {
  const [fade, setFade] = useState(false);

  return (
    <Dialog open={showDialog} onOpenChange={step === "success" ? undefined : setShowDialog}>
      <DialogTitle></DialogTitle>
      <DialogContent>
        <div
          className={`flex flex-col gap-4 transition-opacity duration-300 ${fade ? "opacity-0" : "opacity-100"}`}
        >
          {step === "otp" && (
            <OtpInput
              phoneNumber={formValues?.phoneNumber || ""}
              otp={otp}
              otpTimer={otpTimer}
              isLoading={isLoading}
              previousStep={() => {
                formStepChangeTransition(() => {
                  setShowDialog(false);
                  setStep("form");
                  setOtp("");
                }, setFade);
              }}
              SendOtp={async () => {
                if (!formValues) return;
                await handleSubmitForm(formValues);
              }}
              setOtp={setOtp}
              onSubmit={verifyOtp}
            />
          )}
          {step === "success" && <SuccessPopUp onComplete={onAuthComplete} />}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OtpInputPopUp;

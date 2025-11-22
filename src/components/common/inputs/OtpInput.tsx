import { useEffect } from "react";
import { otpLength } from "@/lib/config";
import { formatOtpTime } from "@/lib/utils";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";

interface OtpInputProps {
  phoneNumber: string;
  otp: string;
  otpTimer: number;
  isLoading: boolean;
  previousStep: () => void;
  SendOtp: () => void;
  setOtp: (value: string) => void;
  onSubmit: () => void;
}

const OtpInput = ({
  phoneNumber,
  otp,
  otpTimer,
  isLoading,
  previousStep,
  SendOtp,
  setOtp,
  onSubmit,
}: OtpInputProps) => {
  useEffect(() => {
    if (otp.length === otpLength) onSubmit();
  }, [otp]);

  return (
    <form onSubmit={() => onSubmit()} className="flex flex-col space-y-5">
      <p className="font-light text-sm text-right">کد ۴ رقمی برای شماره {phoneNumber} ارسال شد.</p>
      <div className="space-y-1 flex justify-start">
        <InputOTP autoFocus value={otp} maxLength={otpLength} onChange={(value) => setOtp(value)}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </div>
      <div className="flex items-center justify-between">
        {otpTimer === 0 ? (
          <Button
            variant="link"
            type="button"
            className="text-sm hover:underline"
            onClick={SendOtp}
          >
            ارسال مجدد
          </Button>
        ) : (
          <span className="text-sm text-gray-500">اعتبار: {formatOtpTime(otpTimer)}</span>
        )}
        <Button
          variant="link"
          type="button"
          className="text-sm hover:underline"
          onClick={previousStep}
        >
          تغییر شماره موبایل
        </Button>
      </div>
      <Button
        type="submit"
        isLoading={isLoading}
        disabled={otp.length !== otpLength}
        className="transition-colors duration-300 w-1/2"
      >
        تایید
      </Button>
    </form>
  );
};

export default OtpInput;

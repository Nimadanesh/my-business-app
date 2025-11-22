"use client";

import { useState, useEffect } from "react";
import { User } from "@/payload-types";
import { times } from "@/lib/config";
import useAuth from "@/lib/Auth";
import { updateMe } from "@/lib/api/mutations/updateMe";
import { otpAuthenticate } from "@/lib/api/mutations/otpAuthenticate";
import { otpVerify } from "@/lib/api/mutations/otpVerify";
import { formStepChangeTransition, faToEnDigits } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import OtpInput from "@/components/common/inputs/OtpInput";
import PhoneForm from "./PhoneForm";
import FullnameForm from "./FullnameForm";
import StateForm from "./StateForm";
import { PhoneFormValues, FullnameFormValues, StateFormValues } from "../../common/userFormSchema";

type Step = "loading" | "phone" | "otp" | "fullname" | "state" | "hide";

// for authenticating user level 1 and authenticating user in general
const AuthUserL1 = ({ onAuthComplete }: { onAuthComplete: () => void }) => {
  const { auth, login } = useAuth();

  const [step, setStep] = useState<Step>("loading");
  const [isLoading, setIsLoading] = useState(false);
  const [fade, setFade] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpTimer, setOtpTimer] = useState(times.otpWait.sec);

  useEffect(() => {
    if (!auth) {
      setStep("phone");
    } else if (!auth?.user?.name || !auth?.user?.lastName) {
      formStepChangeTransition(() => setStep("fullname"), setFade);
    } else if (!auth?.user?.state) {
      formStepChangeTransition(() => setStep("state"), setFade);
    } else {
      setStep("hide");
      onAuthComplete();
    }
  }, [auth]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === "otp" && otpTimer > 0) {
      timer = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [step, otpTimer]);

  const SendOtp = async (values: PhoneFormValues) => {
    const normalizedPhoneNumber = faToEnDigits(values.phoneNumber || "");
    setIsLoading(true);
    try {
      await otpAuthenticate({ phoneNumber: normalizedPhoneNumber });
      setPhoneNumber(normalizedPhoneNumber);

      formStepChangeTransition(() => {
        setOtp("");
        setOtpTimer(times.otpWait.sec);
        setStep("otp");
      }, setFade);
    } finally {
      setIsLoading(false);
    }
  };

  const VerifyOtp = async (e?: any) => {
    e?.preventDefault();
    const normalizedOtp = faToEnDigits(otp);
    setIsLoading(true);
    try {
      const res = await otpVerify(phoneNumber, normalizedOtp);
      setOtp(normalizedOtp);

      login(res.data);
    } finally {
      setOtp("");
      setIsLoading(false);
    }
  };

  const handleUserInfo = async (values: FullnameFormValues | StateFormValues) => {
    setIsLoading(true);

    try {
      const res = await updateMe(auth?.user?.id, values as Partial<User>);
      login({
        ...auth,
        user: res.doc,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (step === "hide") return <></>;
  if (step === "loading")
    return (
      <div className="flex flex-col gap-4 w-full">
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-14 w-full rounded-md" />
        <Skeleton className="h-10 w-full rounded-md" />
      </div>
    );

  return (
    <div className="flex flex-col gap-4 w-full">
      <h3 className="text-right text-xl font-bold">احراز هویت</h3>
      <div
        className={`flex flex-col gap-4 transition-opacity duration-300 ${fade ? "opacity-0" : "opacity-100"}`}
      >
        {/* Step 1: Phone Input */}
        {step === "phone" && (
          <PhoneForm defaultValue={phoneNumber} isLoading={isLoading} onSubmit={SendOtp} />
        )}
        {/* Step 2: OTP Verification */}
        {step === "otp" && (
          <OtpInput
            phoneNumber={phoneNumber}
            otp={otp}
            otpTimer={otpTimer}
            isLoading={isLoading}
            previousStep={() => {
              formStepChangeTransition(() => {
                setStep("phone");
                setOtp("");
              }, setFade);
            }}
            SendOtp={() => SendOtp({ phoneNumber })}
            setOtp={setOtp}
            onSubmit={VerifyOtp}
          />
        )}
        {/* Step 3: User Info - Part 1 (fullname) */}
        {step === "fullname" && (
          <FullnameForm
            defaultValues={{
              name: auth?.user?.name || "",
              lastName: auth?.user?.lastName || "",
            }}
            isLoading={isLoading}
            onSubmit={handleUserInfo}
          />
        )}
        {/* Step 4: User Info - Part 2 (State) */}
        {step === "state" && (
          <StateForm
            defaultValue={auth?.user?.state || ""}
            isLoading={isLoading}
            onSubmit={handleUserInfo}
          />
        )}
      </div>
    </div>
  );
};

export default AuthUserL1;

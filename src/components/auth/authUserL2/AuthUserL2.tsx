"use client";

import { useState, useEffect } from "react";
import type { User } from "@/payload-types";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { times } from "@/lib/config";
import useAuth from "@/lib/Auth";
import { otpVerify } from "@/lib/api/mutations/otpVerify";
import { otpAuthenticate } from "@/lib/api/mutations/otpAuthenticate";
import { faToEnDigits } from "@/lib/utils";
import UserL2Form from "./UserL2Form";
import { UserL2FormValues } from "@/components/common/userFormSchema";
import OtpInputPopUp from "@/components/common/OtpInputPopUp";
import SuccessPopUp from "@/components/common/SuccessPopUp";

type Step = "form" | "otp" | "success";

const AuthUserL2 = ({ onAuthComplete }: { onAuthComplete: () => void }) => {
  const { auth, refresh, login, logout } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState("form");
  const [otp, setOtp] = useState("");
  const [otpTimer, setOtpTimer] = useState(times.otpWait.sec);
  const [isLoading, setIsLoading] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [formValues, setFormValues] = useState<UserL2FormValues | null>(null);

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

  const handleSubmitForm = async (values: UserL2FormValues) => {
    const normalizedPhoneNumber = faToEnDigits(values.phoneNumber || "");
    setIsLoading(true);
    setFormValues(values);

    const data = {
      name: values.name,
      lastName: values.lastName,
      phoneNumber: normalizedPhoneNumber,
      state: values.state as User["state"],
      info: values.info,
    };

    try {
      await otpAuthenticate(data);
      setOtp("");
      setStep("otp");
      setOtpTimer(times.otpWait.sec);
      setShowDialog(true);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (e?: any) => {
    e?.preventDefault();
    if (!formValues) return;

    const normalizedOtp = faToEnDigits(otp);

    setIsLoading(true);
    try {
      const res = await otpVerify(formValues.phoneNumber || "", normalizedOtp);
      setOtp(normalizedOtp);

      login(res.data);
      setStep("success");
    } finally {
      setOtp("");
      setIsLoading(false);
    }
  };

  return (
    <>
      {step === "form" && <UserL2Form isLoading={isLoading} onSubmit={handleSubmitForm} />}
      <OtpInputPopUp
        showDialog={showDialog}
        step={step}
        otp={otp}
        otpTimer={otpTimer}
        formValues={formValues}
        isLoading={isLoading}
        setShowDialog={setShowDialog}
        setStep={setStep}
        setOtp={setOtp}
        verifyOtp={verifyOtp}
        handleSubmitForm={handleSubmitForm}
        onAuthComplete={onAuthComplete}
      />
      <div className="text-center text-sm mt-10">
        قبلا این اطلاعات را پر کرده اید؟{" "}
        <Link
          href="#"
          className="underline"
          onClick={async () => {
            await logout({ shouldRefresh: false });
            router.push("/auth");
          }}
        >
          وارد شوید
        </Link>
      </div>
    </>
  );
};

export default AuthUserL2;

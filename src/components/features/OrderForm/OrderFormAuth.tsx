"use client";

import AuthUserL2 from "@/components/auth/authUserL2/AuthUserL2";
import AngleLeftSmall from "@/components/icons/AngleLeftSmall";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AppSetting } from "@/payload-types";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function OrderFormAuth({ appSetting }: { appSetting: AppSetting }) {
  const [component, setComponent] = useState<"Start" | "Auth">("Start");
  const [fade, setFade] = useState(false);
  const router = useRouter();

  const nextStep = () => {
    setFade(true);
    setTimeout(() => {
      setComponent("Auth");
      setFade(false);
    }, 300);
  };

  const prevStep = () => {
    setFade(true);
    setTimeout(() => {
      setComponent("Start");
      setFade(false);
    }, 300);
  };

  let render: any;
  switch (component) {
    case "Start":
      render = (
        <div className="p-10 flex flex-col gap-20 items-center align-middle justify-center">
          <p className="ps-4 pe-2 py-6 border-s-primary border-s whitespace-pre-wrap">
            {appSetting?.["online-order-setting"]?.["welcome-message"]}
          </p>
          <Button onClick={nextStep}>ادامه</Button>
        </div>
      );
      break;

    case "Auth":
      render = (
        <div className="">
          <div className="p-8 space-y-4">
            <h3 className="text-primary font-bold">ثبت اطلاعات</h3>
            <p>جهت عضویت فرم سفارش آنلاین لطفا اطلاعات بنگاه اقتصادی خود را وارد نمایید</p>
          </div>
          <div className="p-4">
            <AuthUserL2
              onAuthComplete={() => {
                router.push("/features/order-form");
              }}
            />
          </div>
        </div>
      );
      break;

    default:
      render = <>خطایی رخ داده است</>;
      break;
  }

  return (
    <div className="w-full h-full absolute left-0 top-0 bg-background">
      <div className="relative flex flex-col w-full h-full bg-background">
        <div className="bg-background">
          <div
            className={`transition-opacity bg-background duration-300 ${fade ? "opacity-0" : "opacity-100"}`}
          >
            <div
              className={cn(
                " py-2 px-1 flex bg-background w-full",
                component === "Start" ? "justify-between" : "justify-end",
              )}
            >
              <div className="w-1/12"></div>
              <div className="w-10/12 text-center">
                {component === "Start" && <div></div>}
                {component === "Start" && <div>فرم سفارش آنلاین</div>}
              </div>
              <div className="w-1/12 flex items-center justify-end">
                <Button
                  variant={"outline"}
                  className="flex gap-2 items-center justify-center w-fit"
                  onClick={() => (component === "Auth" ? prevStep() : router.push("/"))}
                >
                  <ArrowLeft width={20} height={20} />
                </Button>
              </div>
            </div>
            <div className="flex flex-col justify-center items-center">{render}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

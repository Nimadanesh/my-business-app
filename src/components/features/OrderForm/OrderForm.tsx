"use client";

import { Product, ProductCategory, AppSetting } from "@/payload-types";
import React, { useEffect, useState } from "react";
import Wrapper from "./components/Wrapper";
import { useRouter } from "next/navigation";
import { OrderItem } from "./types";
import IndexStep from "./steps/IndexStep";
import SelectMaterial from "./steps/SelectMaterial";
import EnterDetails from "./steps/EnterDetails";
import LogoutPopUp from "@/components/common/LogoutPopUp";

type Step = "index" | "select-material" | "enter-details";

type StepConfig = {
  [K in Step]: {
    next: Step | (() => Step | null) | null;
    prev: Step | (() => Step | null) | null;
  };
};

const stepConfig: StepConfig = {
  index: {
    next: "select-material",
    prev: null,
  },
  "select-material": {
    next: "enter-details",
    prev: "index",
  },
  "enter-details": {
    next: "index",
    prev: "select-material",
  },
};

export default function OrderForm({
  appSetting,
  productCategories,
  products,
}: {
  appSetting: AppSetting;
  productCategories: ProductCategory[];
  products: Product[];
}) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("index");
  const [fade, setFade] = useState(false);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [tmpItem, setTmpItem] = useState<OrderItem | null>(null);
  const [tmpProduct, setTmpProduct] = useState<Product | null>(null);
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash && stepConfig[hash as keyof typeof stepConfig]) {
        setStep(hash as Step);
      }
    };

    // Always start with index on initial load
    setStep("index");
    window.location.hash = "#index";

    // Listen for hash changes
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const nextStep = () => {
    setFade(true);
    setTimeout(() => {
      const currentConfig = stepConfig[step];
      if (!currentConfig) return;

      let nextStep =
        typeof currentConfig.next === "function" ? currentConfig.next() : currentConfig.next;

      if (nextStep) {
        setStep(nextStep);
        window.location.hash = `#${nextStep}`;
      }

      setFade(false);
    }, 300);
  };

  const prevStep = () => {
    if (step === "index") {
      setShowCancelDialog(true);
      return;
    }

    setFade(true);
    setTimeout(() => {
      const currentConfig = stepConfig[step];
      if (!currentConfig) return;

      let prevStep =
        typeof currentConfig.prev === "function" ? currentConfig.prev() : currentConfig.prev;

      if (prevStep) {
        setStep(prevStep);
        window.location.hash = `#${prevStep}`;
      } else {
        router.back();
      }

      setFade(false);
    }, 300);
  };

  let render: any;

  switch (step) {
    case "index":
      render = (
        <IndexStep
          {...{
            items,
            nextStep,
            prevStep,
            setItems,
          }}
        />
      );
      break;
    case "select-material":
      render = (
        <SelectMaterial
          {...{
            nextStep,
            prevStep,
            items,
            setItems,
            tmpProduct,
            setTmpProduct,
            productCategories,
            products,
            tmpItem,
            setTmpItem,
          }}
        />
      );
      break;
    case "enter-details":
      render = (
        <EnterDetails
          {...{
            nextStep,
            items,
            setItems,
            tmpProduct,
            setTmpProduct,
            tmpItem,
            setTmpItem,
            prevStep,
            step,
          }}
        />
      );
      break;
  }

  return (
    <>
      <LogoutPopUp
        showDialog={showCancelDialog}
        setShowDialog={setShowCancelDialog}
        title="لغو سفارش"
        text="آیا از لغو سفارش مطمئن هستید؟"
        onClick={() => {
          setShowCancelDialog(false);
          router.push("/features/order-form/");
        }}
      />
      <Wrapper title="فرم سفارش آنلاین - سفارش جدید" onGoBack={prevStep}>
        <div
          className={`w-full h-full relative bg-background transition-opacity duration-300 ${fade ? "opacity-0" : "opacity-100"}`}
        >
          {render}
        </div>
      </Wrapper>
    </>
  );
}

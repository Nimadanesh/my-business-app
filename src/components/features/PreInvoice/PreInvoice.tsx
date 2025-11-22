"use client";

import {
  AppSetting,
  PriceChange,
  Product,
  RoofType as RoofTypeT,
  Solution as SolutionT,
  ProductCategory,
  PreInvoice as PreInvoiceT,
} from "@/payload-types";
import React, { useState, useEffect } from "react";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import AuthUserL1 from "@/components/auth/authUserL1/AuthUserL1";
import useAuth from "@/lib/Auth";
import {
  connectionOptions,
  installationDirectionOptions,
  PreInvoiceOption,
  defaultDimension,
  defaultThikness,
} from "./Data";
import { PreInvoiceOptions } from "./components/Options";
import { QuestionProgress } from "./components/QuestionProgress";
import PreInvoiceHeader from "./components/Header";
import Navigation from "./components/Navigation";
import ColorForm from "./components/forms/ColorForm";
import PreInvoiceResult from "./components/Result";
import ThinknessForm from "./components/forms/ThinknessForm";
import PreInvoiceStart from "./components/forms/PreInvoiceStart";
import Solution from "./components/forms/Solution";
import RoofType from "./components/forms/RoofType";
import GetDimensions from "./components/forms/GetDimensions";
import SelectProduct from "./components/forms/SelectProduct";
import { toast } from "react-hot-toast";
import { isFullyAuthenticatedAsUserL1 } from "@/lib/utils";

export default function PreInvoice({
  solutions,
  appSetting,
  roofTypes,
}: {
  solutions: SolutionT[];
  appSetting: AppSetting;
  roofTypes: RoofTypeT[];
}) {
  const { auth, isLoggedIn } = useAuth();
  const initialStep = isFullyAuthenticatedAsUserL1(auth) ? "Solution" : "Start";

  const minStepsLength = 8;
  const [stepsLength, setStepsLength] = useState(minStepsLength);
  const [count, setCount] = useState(0);
  const [component, setComponent] = useState<
    | "Start"
    | "Solution"
    | "RoofType"
    | "Result"
    | "ColorForm"
    | "GetDimensions"
    | "ThinknessForm"
    | "SelectProduct-roof"
    | "roofFrom"
    | "roofThikness"
    | "roofColor"
    | "SelectProduct-wall"
    | "wallFrom"
    | "wallColor"
    | "wallInstallDirections"
    | "wallConnection"
    | "wallThickness"
  >(initialStep);

  const [fade, setFade] = useState(false);

  const [showAuthentication, setShowAuthentication] = useState(false);

  const [solution, setSolution] = useState<SolutionT>();
  const [roofType, setRoofType] = useState<RoofTypeT>();

  const [dimensions, setDimenstions] = useState<{
    A: string;
    B: string;
    C: string;
    D: string;
    B1: string;
    B2: string;
  }>({
    A: defaultDimension.toString(),
    B: "",
    C: "",
    D: "",
    B1: "",
    B2: "",
  });

  const [roofSelectedProduct, setRoofSelectedProduct] = useState<Product>();
  const [roofForm, setRoofForm] = useState<PreInvoiceOption>();
  const [roofThickness, setRoofThickness] = useState(defaultThikness.toString());
  const [roofCustomeThickness, setRoofCustomeThikness] = useState();
  const [roofColorName, setRoofColorName] = useState("");
  const [roofColorValue, setRoofColorValue] = useState("");

  const [wallSelectedProduct, setWallSelectedProduct] = useState<Product | null>();

  const [wallForm, setWallForm] = useState<PreInvoiceOption>();
  const [wallInstallationDirection, setWallInstallationDirection] = useState<PreInvoiceOption>();
  const [wallConnection, setConnection] = useState<PreInvoiceOption>();
  const [wallThickness, setWallThickness] = useState(defaultThikness.toString());
  const [walCustomeThickness, setWallCustomeThikness] = useState();
  const [wallColorName, setWallColorName] = useState("");
  const [wallColorValue, setWallColorValue] = useState("");

  const [isLoading, setIsLoading] = React.useState(false);

  const [roofLastProductPrice, setRoofLastProductPrice] = useState<PriceChange>();
  const [wallLastProductPrice, setWallLastProductPrice] = useState<PriceChange>();

  const [preInvoice, setPreInvoice] = useState<PreInvoiceT>();

  const percentage = ((count / stepsLength) * 100).toFixed(2);

  type StepConfig = {
    [K in typeof component]: {
      next: typeof component | (() => typeof component | null) | null;
      prev: typeof component | (() => typeof component | null) | null;
    };
  };

  const stepConfig: Partial<StepConfig> = {
    Start: {
      next: "Solution",
      prev: null,
    },
    Solution: {
      next: "RoofType",
      prev: "Start",
    },
    RoofType: {
      next: "GetDimensions",
      prev: "Solution",
    },
    GetDimensions: {
      next: "SelectProduct-roof",
      prev: "RoofType",
    },
    "SelectProduct-roof": {
      next: "roofFrom",
      prev: "GetDimensions",
    },
    roofFrom: {
      next: () => (roofSelectedProduct?.adjustable_thickness ? "roofThikness" : "roofColor"),
      prev: "SelectProduct-roof",
    },
    roofThikness: {
      next: "roofColor",
      prev: "roofFrom",
    },
    roofColor: {
      next: "SelectProduct-wall",
      prev: () => (roofSelectedProduct?.adjustable_thickness ? "roofThikness" : "roofFrom"),
    },
    "SelectProduct-wall": {
      next: () => {
        const product = wallSelectedProduct as Product;
        return product?.forms?.length
          ? "wallFrom"
          : (product?.category as ProductCategory)?.slug === "panel"
            ? "wallInstallDirections"
            : "wallColor";
      },
      prev: "roofColor",
    },
    wallFrom: {
      next: () => {
        const product = wallSelectedProduct as Product;
        return (product?.category as ProductCategory)?.slug === "panel"
          ? "wallInstallDirections"
          : "wallColor";
      },
      prev: "SelectProduct-wall",
    },
    wallInstallDirections: {
      next: "wallConnection",
      prev: () => {
        const product = wallSelectedProduct as Product;
        return product?.forms?.length
          ? "wallFrom"
          : (product?.category as ProductCategory)?.slug === "panel"
            ? "SelectProduct-wall"
            : "wallColor";
      },
    },
    wallConnection: {
      next: "wallThickness",
      prev: "wallInstallDirections",
    },
    wallThickness: {
      next: "wallColor",
      prev: "wallConnection",
    },
    wallColor: {
      next: null,
      prev: () => {
        const product = wallSelectedProduct as Product;
        return (product?.category as ProductCategory)?.slug === "panel"
          ? "wallThickness"
          : "wallFrom";
      },
    },
    Result: {
      next: null,
      prev: "wallColor",
    },
  };

  const handleSubmit = async () => {
    console.count("risooo");

    const data = {
      by: auth?.user?.id,
      solution: solution?.id,
      roofType: roofType?.id,
      dimensions: dimensions,
      roofSelectedProduct: roofSelectedProduct?.id,
      roofForm: roofForm?.title,
      roofThickness,
      roofColorName,
      roofColorValue,
      wallSelectedProduct: wallSelectedProduct?.id,
      wallForm: wallForm?.title,
      wallInstallationDirection: wallInstallationDirection?.title,
      wallConnection: wallConnection?.title,
      wallThickness,
      wallColorName,
      wallColorValue,
    };

    setIsLoading(true);

    try {
      const res = await axiosInstance({
        method: "POST",
        url: "/api/pre-invoices",
        data,
      });
      setPreInvoice(res.data?.doc);
      setCount(stepsLength + 1);
      setComponent("Result");
    } finally {
      setIsLoading(false);
    }

    // setIsLoading(true)
    // try {
    //   const res = await axiosInstance({
    //     method: 'GET',
    //     url:
    //       '/api/price-changes?limit=25&page=1&sort=-date&where%5Bor%5D%5B0%5D%5Band%5D%5B0%5D%5Btype%5D%5Bequals%5D=' +
    //       data.roofSelectedProduct,
    //   })
    //   if (res.status === 200) {
    //     setRoofLastProductPrice(res?.data?.docs[0].price)
    //     setCount(stepsLength + 1)
    //     setComponent('Result')
    //   }
    // } finally {
    //   setIsLoading(false)
    // }
  };

  const increaseStep = () => setCount((prev) => Math.min(prev + 1, stepsLength));
  const decreaseStep = () => setCount((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash && stepConfig[hash as keyof typeof stepConfig]) {
        setComponent(hash as typeof component);
        // Calculate the step count based on the component
        const stepIndex = Object.keys(stepConfig).indexOf(hash);
        if (stepIndex !== -1) {
          setCount(stepIndex);
        }
      }
    };

    // Always start with Start on initial load
    setComponent(initialStep);
    setCount(0);
    window.location.hash = `#${initialStep}`;

    // Listen for hash changes
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [isLoggedIn]);

  useEffect(() => {
    if (component !== "Start" && !isFullyAuthenticatedAsUserL1(auth)) {
      setShowAuthentication(true);
      setComponent("Start");
      setCount(0);
      window.location.hash = "#Start";
    }
  }, [auth, showAuthentication, component]);

  const nextStep = () => {
    setFade(true);
    setTimeout(() => {
      const currentConfig = stepConfig[component];
      if (!currentConfig) return;

      let nextComponent =
        typeof currentConfig.next === "function" ? currentConfig.next() : currentConfig.next;

      if (nextComponent) {
        setComponent(nextComponent as typeof component);
        window.location.hash = `#${nextComponent}`;
        increaseStep();
      }

      setFade(false);
    }, 300);
  };

  const prevStep = () => {
    setFade(true);
    setTimeout(() => {
      const currentConfig = stepConfig[component];
      if (!currentConfig) return;

      let prevComponent =
        typeof currentConfig.prev === "function" ? currentConfig.prev() : currentConfig.prev;

      if (prevComponent) {
        setComponent(prevComponent as typeof component);
        window.location.hash = `#${prevComponent}`;
        decreaseStep();
      }

      setFade(false);
    }, 300);
  };

  let render: any;
  switch (component) {
    case "Start":
      render = (
        <PreInvoiceStart
          {...{
            appSetting,
            nextStep,
          }}
        />
      );
      break;

    case "Solution":
      render = (
        <Solution
          {...{
            currentStep: count,
            stepsLength,
            percentage,
            solution,
            solutions,
            setSolution,
            nextStep,
          }}
        />
      );
      break;

    case "RoofType":
      render = (
        <RoofType
          {...{
            currentStep: count,
            stepsLength,
            percentage,
            roofType,
            setRoofType,
            roofTypes,
            nextStep,
          }}
        />
      );
      break;
    case "GetDimensions":
      render = (
        <GetDimensions
          {...{
            count,
            stepsLength,
            percentage,
            roofType: roofType as RoofTypeT,
            dimensions,
            setDimenstions,
          }}
        />
      );
      break;

    case "SelectProduct-roof":
      render = (
        <SelectProduct
          {...{
            count,
            stepsLength,
            percentage,
          }}
          title={"انتخاب شما برای پوشش سقف چیست؟"}
          selectedItem={roofSelectedProduct}
          items={
            solution?.product?.filter((p) =>
              (p as Product).whereItStands?.includes("roof"),
            ) as Product[]
          }
          onSelect={(item: Product) => {
            setRoofSelectedProduct((prev) => ({
              ...prev,
              ...item,
              forms: item.forms,
            }));
            if (item?.adjustable_thickness) {
              setStepsLength(9);
            } else {
              setStepsLength(8);
            }
            setRoofForm(undefined);
            setRoofThickness(defaultThikness.toString());
            setRoofColorName("");
            setRoofColorValue("");
            setWallThickness(defaultThikness.toString());
            setConnection(undefined);
            setWallColorName("");
            setWallColorValue("");
            setWallSelectedProduct(undefined);
            nextStep();
          }}
          withOtherOptions={false}
          onOtherOptions={() => {}}
        />
      );
      break;

    case "roofFrom":
      render = (
        <div className="flex flex-col gap-14">
          <QuestionProgress
            question={`${(roofSelectedProduct?.category as ProductCategory)?.title} سقف به چه فرمی باشد؟`}
            {...{
              currentStep: count,
              stepsLength,
              percentage,
            }}
          />
          <PreInvoiceOptions
            selectedItem={roofForm}
            items={roofSelectedProduct?.forms}
            onSelect={(item) => {
              setRoofForm(item);
              nextStep();
            }}
          />
        </div>
      );
      break;

    case "roofThikness":
      render = (
        <ThinknessForm
          {...{
            currentStep: count,
            stepsLength,
            percentage,
            customThickness: roofCustomeThickness,
            setCustomThickness: setRoofCustomeThikness,
            thickness: roofThickness,
            setThickness: setRoofThickness,
            title: "ضخامت پانل های سقفی را وارد کنید",
          }}
        />
      );
      break;

    case "roofColor":
      render = (
        <ColorForm
          {...{
            product: roofSelectedProduct as Product,
            currentStep: count,
            stepsLength,
            percentage,
            colorValue: roofColorValue,
            setColorName: setRoofColorName,
            setColorValue: setRoofColorValue,
            title: "رنگ پانل های سقفی را انتخاب کنید",
            nextStep,
          }}
        />
      );
      break;

    case "SelectProduct-wall":
      render = (
        <SelectProduct
          {...{
            count,
            stepsLength,
            percentage,
          }}
          title={"انتخاب شما برای پوشش دیوار چیست؟"}
          selectedItem={wallSelectedProduct}
          items={
            solution?.product?.filter((p) =>
              (p as Product).whereItStands?.includes("wall"),
            ) as Product[]
          }
          withOtherOptions
          onOtherOptions={() => {
            setWallSelectedProduct(null);
            setStepsLength(count);
          }}
          onSelect={(item: Product) => {
            setWallSelectedProduct((prev) => ({
              ...prev,
              ...item,
              forms: item.forms,
            }));
            const category = item.category as ProductCategory;
            if ((roofSelectedProduct?.category as ProductCategory)?.slug === "panel") {
              if (category?.slug === "panel") {
                setStepsLength(item.forms?.length ? 13 : 12);
              } else {
                setStepsLength(item.forms?.length ? 10 : 9);
              }
            } else {
              if (category?.slug === "panel") {
                setStepsLength(item.forms?.length ? 12 : 11);
              } else {
                setStepsLength(item.forms?.length ? 9 : 8);
              }
            }
            setWallThickness(defaultThikness.toString());
            setConnection(undefined);
            setWallColorName("");
            setWallColorValue("");
            nextStep();
          }}
        />
      );
      break;

    case "wallFrom":
      render = (
        <div className="flex flex-col gap-14">
          <QuestionProgress
            question={`${(wallSelectedProduct?.category as ProductCategory)?.title} دیواری به چه فرمی باشد؟`}
            {...{
              currentStep: count,
              stepsLength,
              percentage,
            }}
          />
          <PreInvoiceOptions
            selectedItem={wallForm}
            items={wallSelectedProduct?.forms}
            onSelect={(item) => {
              setWallForm(item);
              nextStep();
            }}
          />
        </div>
      );
      break;

    case "wallColor":
      render = (
        <ColorForm
          {...{
            product: wallSelectedProduct as Product,
            currentStep: count,
            stepsLength,
            percentage,
            colorValue: wallColorValue,
            setColorName: setWallColorName,
            setColorValue: setWallColorValue,
            title: "رنگ پانل های دیوار را انتخاب کنید",
            nextStep,
          }}
        />
      );
      break;

    case "wallInstallDirections":
      render = (
        <div className="flex flex-col gap-10">
          <QuestionProgress
            question="جهت نصب یانل های دیواری عمودی یا افقی است؟"
            {...{
              currentStep: count,
              stepsLength,
              percentage,
            }}
          />
          <PreInvoiceOptions
            selectedItem={wallInstallationDirection}
            items={installationDirectionOptions}
            onSelect={(item) => {
              setWallInstallationDirection(item);
              nextStep();
            }}
          />
        </div>
      );
      break;

    case "wallConnection":
      render = (
        <div className="flex flex-col gap-10">
          <QuestionProgress
            question="اتصال پانل های دیواری به چه فرمی باشد؟"
            desc="نوع اتصال پانل های دیواری را انتخاب کنید"
            {...{
              currentStep: count,
              stepsLength,
              percentage,
            }}
          />
          <PreInvoiceOptions
            selectedItem={wallConnection}
            items={connectionOptions}
            onSelect={(item) => {
              setConnection(item);
              nextStep();
            }}
          />
        </div>
      );
      break;

    case "wallThickness":
      render = (
        <ThinknessForm
          {...{
            currentStep: count,
            stepsLength,
            percentage,
            customThickness: walCustomeThickness,
            setCustomThickness: setWallCustomeThikness,
            thickness: wallThickness,
            setThickness: setWallThickness,
            title: "ضخامت پانل های دیواری را وارد کنید",
          }}
        />
      );
      break;

    case "Result":
      render = (
        <PreInvoiceResult
          {...{
            preInvoice: preInvoice,
            setPreInvoice: setPreInvoice,
            appSetting,
          }}
        />
      );
      break;

    default:
      render = <>خطایی رخ داده است</>;
      break;
  }

  let allDimensionsAreFilled = true;
  roofType?.sizes?.forEach((rf) => {
    if (dimensions[rf.value as keyof typeof dimensions] === "") allDimensionsAreFilled = false;
  });

  return (
    <>
      <Dialog open={showAuthentication} onOpenChange={setShowAuthentication}>
        <DialogContent>
          <DialogTitle></DialogTitle>
          <AuthUserL1
            onAuthComplete={() => {
              setShowAuthentication(false);
              toast.success("احراز هویت شما با موفقیت تکمیل شد");
            }}
          />
        </DialogContent>
      </Dialog>
      <div className="w-full h-full absolute left-0 top-0 bg-background">
        <div className="relative flex flex-col w-full h-full bg-background">
          {/* header */}
          <PreInvoiceHeader
            {...{
              currentStep: count,
              stepsLength,
              prevStep,
            }}
          />
          <div className="bg-background">
            <div
              className={`transition-opacity bg-background duration-300 ${fade ? "opacity-0" : "opacity-100"}`}
            >
              <div className="p-6">{render}</div>
            </div>
          </div>

          <Navigation
            {...{
              currentStep: count,
              stepsLength,
              nextStep,
              handleSubmit,
              isLoading,
              prevStep,
            }}
            disabled={
              (component === "Solution" && !solution) ||
              (component === "RoofType" && !roofType) ||
              (component === "GetDimensions" && !allDimensionsAreFilled) ||
              (component === "SelectProduct-roof" && !roofSelectedProduct) ||
              (component === "roofFrom" && !roofForm) ||
              (component === "roofThikness" && roofThickness === "") ||
              (component === "roofColor" && roofColorName === "") ||
              (component === "roofColor" && roofColorValue === "") ||
              (component === "SelectProduct-wall" && typeof wallSelectedProduct === "undefined") ||
              (component === "wallFrom" && !wallForm) ||
              (component === "wallColor" && wallColorName === "") ||
              (component === "wallColor" && wallColorValue === "") ||
              (component === "wallInstallDirections" && !wallInstallationDirection) ||
              (component === "wallConnection" && !wallConnection) ||
              (component === "wallThickness" && wallThickness === "")
            }
          />
        </div>
      </div>
    </>
  );
}

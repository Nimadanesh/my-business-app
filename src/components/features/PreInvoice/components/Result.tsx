import FreeConsultationCTA from "@/components/FreeConsultationCTA";
import { Spinner } from "@/components/ui/Spinner";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { AppSetting, PreInvoice } from "@/payload-types";
import React, { useState } from "react";
import ProductDetails from "./ProductDetails";

export default function PreInvoiceResult({
  preInvoice,
  setPreInvoice,
  appSetting,
}: {
  preInvoice: PreInvoice | undefined;
  setPreInvoice: any;
  appSetting: AppSetting;
}) {
  const [isLoading, setIsLoading] = useState(false);

  const removeRoofFromPreInvoice = async () => {
    try {
      setIsLoading(true);
      const res = await axiosInstance({
        method: "PATCH",
        url: "/api/pre-invoices/" + preInvoice?.id,
        data: {
          by: preInvoice?.by,
          roofSelectedProduct: null,
          roofForm: null,
          roofThickness: null,
          roofColorName: null,
          roofColorValue: null,
          // wallSelectedProduct: wallSelectedProduct?.id,
          // wallForm: wallForm?.title,
          // wallInstallationDirection: wallInstallationDirection?.title,
          // wallConnection: wallConnection?.title,
          // wallThickness,
          // wallColorName,
          // wallColorValue,
        },
      });
      setPreInvoice(res.data?.doc);
    } finally {
      setIsLoading(false);
    }
  };

  const removeWallFromPreInvoice = async () => {
    try {
      setIsLoading(true);
      const res = await axiosInstance({
        method: "PATCH",
        url: "/api/pre-invoices/" + preInvoice?.id,
        data: {
          by: preInvoice?.by,

          wallSelectedProduct: null,
          wallForm: null,
          wallInstallationDirection: null,
          wallConnection: null,
          wallThickness: null,
          wallColorName: null,
          wallColorValue: null,
        },
      });
      setPreInvoice(res.data?.doc);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="">
      <div className="">
        <div className="border-dotted border-b-2 pb-3 border-b-surface-border">
          <p className="text-primary text-center">
            برآورد تقریبی مصالح مورد نیاز جهت یوشش سازه شما
          </p>
          <div className="flex justify-evenly mt-4">
            <div>از ------ میلیون</div>
            <div>تا ----- میلیون</div>
          </div>
        </div>
        <div className="mt-3 border-2 rounded-sm border-accent">
          <FreeConsultationCTA
            className="w-full bg-yellow-500 text-black font-bold rounded-sm"
            ctaNumber={appSetting.ctaNumber}
            showIcon={false}
          />
        </div>
      </div>
      <div className="mt-10">
        <div className="text-sm">جزییات:</div>
        {preInvoice?.roofSelectedProduct && (
          <ProductDetails
            title={preInvoice.roofSelectedProduct.title}
            isLoading={isLoading}
            onRemove={removeRoofFromPreInvoice}
          />
        )}
        {preInvoice?.wallSelectedProduct && (
          <ProductDetails
            title={preInvoice.wallSelectedProduct.title}
            isLoading={isLoading}
            onRemove={removeWallFromPreInvoice}
          />
        )}
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import Image from "next/image";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { AmazingOffer, AppSetting } from "@/payload-types";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { Button } from "@/components/ui/button";
import SuccessPurchaseDrawer from "../../SuccessPurchaseDrawer";
import { useRouter } from "next/navigation";
import { DialogTitle } from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Phone, PhoneCall } from "lucide-react";

interface OrderDrawerProps {
  offer: AmazingOffer;
  appSettings: AppSetting;
  children: React.ReactNode;
}

export function OrderDrawer({ offer, appSettings, children }: OrderDrawerProps) {
  const [quantity, setQuantity] = React.useState(offer.inventory === 0 ? 0 : 1);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [orderCode, setOrderCode] = React.useState<string | null>(null);

  const discountedPrice = offer.price ? offer.price * (1 - (offer?.discount ?? 0) / 100) : 0;
  const totalPrice = discountedPrice * quantity;
  const [showDialog, setShowDialog] = React.useState(false);

  const isMaxInventory = quantity >= (offer.inventory ?? 0);
  const isBiggerThanMaxInventory = quantity > (offer.inventory ?? 0);
  const handlePurchase = async () => {
    if (isBiggerThanMaxInventory) return;
    try {
      setIsLoading(true);

      const response = await axiosInstance.post("/api/amazing-offers/purchase", {
        offer: offer.id,
        quantity,
      });
      setShowDialog(true);
      setOrderCode(response.data.orderCode);
      // TODO: Handle success (show toast, close drawer etc)
    } catch (error) {
      console.error("Purchase failed:", error);
      // TODO: Handle error (show toast etc)
    } finally {
      setIsLoading(false);
    }
  };

  const router = useRouter();

  return (
    <>
      <SuccessPurchaseDrawer
        showDialog={showDialog}
        setShowDialog={setShowDialog}
        orderCode={orderCode}
        onContinue={() => router.push("/features/amazing-offers/invoices")}
      />
      <Drawer open={isLoading ? true : isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger onClick={() => setIsOpen(true)} asChild>
          {children}
        </DrawerTrigger>
        <DrawerContent className="bg-background rounded-t-[25px] rtl">
          <div className="flex flex-col items-end w-full">
            {/* Header */}
            <div className="flex flex-col items-center w-full gap-[15px] py-[10px] px-0">
              <div className="flex flex-row justify-start items-center w-full gap-[10px] px-[15px]">
                <DialogTitle>
                  <VisuallyHidden>ثبت سفارش</VisuallyHidden>
                </DialogTitle>
                <span className="text-base font-semibold">ثبت سفارش</span>
              </div>
              <div className="flex flex-row justify-start items-center w-full gap-[10px] px-[15px] pb-[21px]">
                <div className="w-1 h-6 bg-primary" />
                <h2 className="text-base font-semibold">
                  {typeof offer?.product === "string" ? offer.product : offer?.product?.title}
                </h2>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col items-center w-full gap-[22px] py-[30px] px-0">
              {/* Top Section */}
              <div className="flex flex-row justify-between w-full px-[15px] py-[10px]">
                <div className="flex flex-col justify-center items-start gap-[8px]">
                  <span className="text-primary text-sm font-medium">تعداد درخواستی</span>
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-row justify-start items-center gap-1 rounded-md">
                      <button
                        disabled={isLoading || offer.inventory === 0}
                        onClick={() => setQuantity((prev) => Math.max(prev - 1, 1))}
                        className="p-2"
                      >
                        <Image
                          src="/images/order-drawer/minus-square.svg"
                          alt="minus"
                          width={24}
                          height={24}
                        />
                      </button>
                      <span className=" min-w-5 text-center text-[19.2px] font-medium">
                        {quantity}
                      </span>
                      <button
                        disabled={isLoading || isMaxInventory}
                        onClick={() =>
                          setQuantity((prev) => Math.min(prev + 1, offer.inventory ?? 0))
                        }
                        className="p-2"
                      >
                        <Image
                          src="/images/order-drawer/plus-square.svg"
                          alt="plus"
                          width={24}
                          height={24}
                          className={isMaxInventory ? "opacity-50" : ""}
                        />
                      </button>
                    </div>
                    {isMaxInventory && (
                      <span className="text-red-500 text-xs">
                        {offer.inventory === 0 ? (
                          <span className="text-red-500 text-xs">نا موجود</span>
                        ) : (
                          <span className="text-red-500 text-xs">
                            حداکثر موجودی {offer.inventory} عدد می‌باشد
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-[10px]">
                  <span className="text-muted-foreground text-sm font-medium">مبلغ پرداختی</span>
                  <span className=" text-2xl font-medium">
                    {((totalPrice * 20) / 100).toLocaleString()}{" "}
                    <span className="text-sm">تومان</span>
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col w-full gap-[5px]">
                <div className="flex flex-row justify-between items-center w-full gap-3 px-4 py-2 border-b border-surface-border">
                  <span dir="ltr" className="text-muted-foreground text-sm">
                    :متراژ درخواست شما
                  </span>
                  <span className=" text-sm">
                    {((offer.panelWidth ?? 0) * (offer.panelLength ?? 0) * quantity) / 10000} متر
                    مربع
                  </span>
                </div>
                <div className="flex flex-row justify-between items-center w-full gap-3 px-4 py-2 border-b border-surface-border">
                  <span dir="ltr" className="text-muted-foreground text-sm">
                    :طول پانل ها
                  </span>
                  <span dir="ltr" className=" text-sm">
                    {offer.panelLength} cm
                  </span>
                </div>
                <div className="flex flex-row justify-between items-center w-full gap-3 px-4 py-2">
                  <span dir="ltr" className="text-muted-foreground text-sm">
                    :رنگ
                  </span>
                  <div className="flex flex-row items-center gap-[6px] px-3 py-1 bg-background rounded-2xl">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: "#" + offer?.["color-value"],
                      }}
                    />
                    <span className="text-muted-foreground text-sm font-medium">
                      {offer?.["color-name"]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Note */}
              <div className="flex flex-col w-full gap-[10px] px-[15px]">
                <div className="flex flex-row justify-end w-full px-[15px] py-1 bg-card rounded border-r-4 border-warning">
                  <span className="text-warning text-sm font-light">
                    مشتری گرامی جهت سفارش پرداخت 20% مبلغ به عنوان ودیعه الزامی است
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-row justify-center items-center gap-[10px] px-4 w-full">
                <a
                  href={`tel:${appSettings["amazing-offers-setting"]?.phoneNumber ?? ""}`}
                  className="flex justify-center items-center p-2 bg-success rounded border border-border"
                >
                  <PhoneCall />
                </a>
                <Button
                  onClick={handlePurchase}
                  className="flex justify-center items-center gap-2 px-6 py-2 bg-primary rounded w-full h-10  text-base font-medium"
                  disabled={isLoading || isBiggerThanMaxInventory}
                  isLoading={isLoading}
                >
                  پرداخت
                </Button>
              </div>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}

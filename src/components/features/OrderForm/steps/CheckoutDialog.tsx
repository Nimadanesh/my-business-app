"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import * as React from "react";
import { format } from "date-fns-jalali";
import { Calendar as CalendarIcon, MapPin, Info } from "lucide-react";

import { cn, jalaliFormatWeekdayName } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarJalali } from "@/components/ui/calendar/calendar-jalali";
import CustomDropdown from "@/components/ui/calendar/custom-dropdown";
import MapLocationPicker from "./MapLocationPicker";
import { isDev, shippingMethodOptions } from "@/lib/config";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { OrderItem } from "../types";
import SuccessPurchaseDrawer from "../../SuccessPurchaseDrawer";
import { useRouter } from "next/navigation";

const formSchema = z
  .object({
    shippingMethod: z.string().min(1, "روش تحویل الزامی است"),
    requestedProductionDate: z.date({ required_error: "تاریخ الزامی است" }),
    address: z.string().optional(),
    latitude: z.number().nullable(),
    longitude: z.number().nullable(),
  })
  .refine(
    (data) => {
      if (data.shippingMethod === "factory") {
        return !!data.address && data.address.trim().length > 0;
      }
      return true;
    },
    {
      message: "آدرس تحویل الزامی است",
      path: ["address"],
    },
  );

type FormValues = z.infer<typeof formSchema>;

interface CheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  totalPrice?: number;
  items: OrderItem[];
}

const AddressModal = ({
  open,
  onOpenChange,
  onSave,
  addressModalValue,
  setAddressModalValue,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (address: string) => void;
  addressModalValue: string;
  setAddressModalValue: (address: string) => void;
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-background border-surface-border text-surface-foreground">
        <DialogHeader>
          <DialogTitle className="text-surface-foreground">آدرس محل دریافت</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <Textarea
            className="bg-background border-surface-border text-surface-foreground min-h-[150px]"
            placeholder="آدرس محل دریافت را وارد کنید"
            value={addressModalValue}
            onChange={(e) => setAddressModalValue(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              onClick={() => {
                onSave(addressModalValue);
                onOpenChange(false);
              }}
            >
              تایید
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-none text-surface-foreground bg-background"
            >
              انصراف
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default function CheckoutDialog({
  open,
  onOpenChange,
  totalPrice,
  items,
}: CheckoutDialogProps) {
  const [calendarOpen, setCalendarOpen] = React.useState(false);
  const [mapOpen, setMapOpen] = React.useState(false);
  const [addressModalOpen, setAddressModalOpen] = React.useState(false);
  const [addressModalValue, setAddressModalValue] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [showDialog, setShowDialog] = React.useState(false);
  const [orderCode, setOrderCode] = React.useState<string | null>(null);

  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      shippingMethod: "",
      requestedProductionDate: undefined,
      address: "",
      latitude: null,
      longitude: null,
    },
  });

  React.useEffect(() => {
    if (isDev({ till: "2025-05-12" })) {
      form.setValue("requestedProductionDate", new Date());
    }
  }, [open]);

  const onSubmit = async (data: FormValues) => {
    console.log(` data:`, data);
    try {
      setIsLoading(true);
      const itemsWithProductIds = items.map((item) => ({
        ...item,
        product: item.product.id,
      }));

      const response = await axiosInstance.post("/api/order-form/request-inquiry", {
        items: itemsWithProductIds,
        shippingMethod: data.shippingMethod,
        requestedProductionDate: data.requestedProductionDate?.toISOString(),
        address: data.address,
        latitude: data.latitude,
        longitude: data.longitude,
      });
      console.log(response);
      setOrderCode(response.data.orderCode);
      // onOpenChange(false);
      setShowDialog(true);
    } catch (error) {
      console.error("Purchase failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationSelect = (address: string, lat: number, lng: number) => {
    form.setValue("latitude", lat);
    form.setValue("longitude", lng);
    form.setValue("address", address);
    setAddressModalValue(address);
    form.clearErrors("address");
    setMapOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(open) => {
          if (!open) {
            form.reset({
              shippingMethod: "",
              requestedProductionDate: undefined,
              address: "",
              latitude: null,
              longitude: null,
            });
          }
          setAddressModalValue("");
          onOpenChange(open);
        }}
      >
        <DialogContent className="p-4 bg-background border-surface-border text-surface-foreground max-w-full md:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-center text-surface-foreground">تکمیل سفارش</DialogTitle>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4 overflow-x-hidden">
            <div className="space-y-4">
              <div className="space-y-2 ">
                <Label className="text-surface-foreground"> تاریخ درخواستی تولید</Label>
                <div className="relative">
                  <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        disabled={isLoading}
                        variant={"outline"}
                        className={cn(
                          "w-full bg-background border-surface-border text-surface-foreground h-10 px-3 py-2 flex items-center justify-between",
                          !form.watch("requestedProductionDate") && "text-muted-foreground",
                        )}
                      >
                        <div className="flex items-center gap-2 w-full flex-row-reverse">
                          <span className="text-right flex-1">
                            {form.watch("requestedProductionDate")
                              ? format(form.watch("requestedProductionDate") as Date, "PPP")
                              : "تاریخ را انتخاب کنید"}
                          </span>
                          <CalendarIcon className="h-4 w-4" />
                        </div>
                      </Button>
                    </PopoverTrigger>
                    {calendarOpen && (
                      <div
                        className="fixed inset-0 z-[99999] flex items-center justify-center"
                        onClick={() => setCalendarOpen(false)}
                      >
                        <div
                          className="relative z-[999999] bg-background border border-surface-border rounded-md shadow-lg"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <CalendarJalali
                            mode="single"
                            captionLayout="dropdown"
                            components={{
                              Dropdown(props) {
                                return <CustomDropdown props={props} />;
                              },
                            }}
                            startMonth={new Date()}
                            endMonth={
                              new Date(new Date().setFullYear(new Date().getFullYear() + 5))
                            }
                            selected={form.watch("requestedProductionDate") || undefined}
                            onSelect={(newDate) => {
                              if (newDate) {
                                form.setValue("requestedProductionDate", newDate);
                                form.clearErrors("requestedProductionDate");
                                setCalendarOpen(false);
                              }
                            }}
                            defaultMonth={form.watch("requestedProductionDate") || new Date()}
                            formatters={{ formatWeekdayName: jalaliFormatWeekdayName }}
                            className="w-[295px]"
                            classNames={{
                              month_caption: "",
                              head_cell: "text-muted-foreground font-medium text-[0.8rem]",
                              table: "w-full border-collapse",
                              cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-background first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md",
                              day_today: "bg-background text-surface-foreground",
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </Popover>
                  {form.formState.errors.requestedProductionDate && (
                    <p className="text-red-500 text-sm mt-2">لطفا تاریخ را انتخاب کنید</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-surface-foreground">روش تحویل</Label>
                <Select
                  disabled={isLoading}
                  value={form.watch("shippingMethod")}
                  dir="rtl"
                  onValueChange={(value) => {
                    form.setValue("shippingMethod", value);
                    form.clearErrors("shippingMethod");
                  }}
                >
                  <SelectTrigger className="bg-background border-surface-border text-surface-foreground h-10">
                    <SelectValue placeholder="انتخاب روش تحویل">
                      {
                        shippingMethodOptions.find(
                          (option) => option.value === form.watch("shippingMethod"),
                        )?.label
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="bg-background border-surface-border text-surface-foreground">
                    {shippingMethodOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <span>{option.label}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.shippingMethod && (
                  <p className="text-red-500 text-sm">
                    {form.formState.errors.shippingMethod.message}
                  </p>
                )}
              </div>

              {/* Display the description for the selected shipping method */}
              {form.watch("shippingMethod") && (
                <div className="mt-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    <p>
                      {
                        shippingMethodOptions.find(
                          (option) => option.value === form.watch("shippingMethod"),
                        )?.desc
                      }
                    </p>
                  </div>
                </div>
              )}
              {form.watch("shippingMethod") === "factory" && (
                <div className="space-y-2">
                  <Label className="text-surface-foreground">آدرس محل دریافت</Label>
                  <div className="flex gap-2">
                    <Button
                      disabled={isLoading}
                      type="button"
                      variant="outline"
                      onClick={() => setAddressModalOpen(true)}
                      className="bg-background border-surface-border text-surface-foreground h-10 w-full justify-start"
                    >
                      {form.watch("address")
                        ? form.watch("address")?.slice(0, 10) + "..."
                        : "آدرس را وارد کنید"}
                    </Button>
                    <Button
                      disabled={isLoading}
                      type="button"
                      variant="outline"
                      onClick={() => setMapOpen(true)}
                      className="bg-background border-surface-border text-surface-foreground h-10 p-2"
                      title="انتخاب روی نقشه"
                    >
                      <MapPin className="h-5 w-5" />
                    </Button>
                  </div>
                  {form.formState.errors.address && (
                    <p className="text-red-500 text-sm">{form.formState.errors.address.message}</p>
                  )}
                </div>
              )}
            </div>

            <p className="text-sm text-gray-400 border-t-2 pt-3">
              پس از ثبت درخواست استعلام، کارشناسان ما سفارش شما را بررسی و نرخ را اعلام خواهند کرد،
              و سپس قادر به پرداخت خواهید بود.
            </p>
            <div className="flex justify-end gap-2 pt-6">
              <Button isLoading={isLoading} type="submit" className="w-full" disabled={isLoading}>
                ثبت درخواست استعلام
              </Button>
            </div>
          </form>
        </DialogContent>
        <MapLocationPicker
          open={mapOpen}
          onOpenChange={setMapOpen}
          onLocationSelect={handleLocationSelect}
        />
        <AddressModal
          open={addressModalOpen}
          onOpenChange={setAddressModalOpen}
          onSave={(address) => {
            form.setValue("address", address);
            form.clearErrors("address");
          }}
          addressModalValue={addressModalValue}
          setAddressModalValue={setAddressModalValue}
        />
      </Dialog>
      <SuccessPurchaseDrawer
        showDialog={showDialog}
        setShowDialog={setShowDialog}
        orderCode={orderCode}
        onContinue={() => {
          router.push("/features/order-form/invoices");
        }}
      />
    </>
  );
}

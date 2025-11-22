"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { cn, faToEnDigits } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { OrderItem } from "../types";
import { Product } from "@/payload-types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/Spinner";

interface Props {
  nextStep: () => void;
  items: OrderItem[];
  setItems: (items: OrderItem[]) => void;
  tmpItem: OrderItem | null;
  setTmpItem: (item: OrderItem | null) => void;
  tmpProduct: Product | null;
  setTmpProduct: (product: Product | null) => void;
  prevStep: () => void;
  step: string;
}

export default function EnterDetails({
  nextStep,
  items,
  setItems,
  tmpItem,
  setTmpItem,
  tmpProduct,
  setTmpProduct,
  prevStep,
  step,
}: Props) {
  const [isLoading, setIsLoading] = useState(false);

  const formSchema = z.object({
    color: z.string().min(1, { message: "رنگ اجباری است" }),
    colorName: z.string().min(1, { message: "نام رنگ اجباری است" }),
    thickness: tmpProduct?.thicknesses?.length
      ? z.string().min(1, { message: "ضخامت اجباری است" })
      : z.string().optional(),
    panelCount: z.number().min(1, { message: "تعداد پانل باید حداقل 1 باشد" }),
    panelLength: tmpProduct?.maxHeight
      ? z
          .string()
          .min(1, { message: "طول پانل اجباری است" })
          .transform((val) => {
            const num = Number(faToEnDigits(val));
            return isNaN(num) ? undefined : num;
          })
          .refine((val) => val && val >= 1, {
            message: "طول پانل باید حداقل 1 متر باشد",
          })
          .refine((val) => val && val <= Number(tmpProduct?.maxHeight), {
            message: `طول پانل نمی‌تواند بیشتر از ${tmpProduct?.maxHeight} متر باشد`,
          })
      : z.string().optional(),
    descriptions: z.string().optional(),
  });

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      color: "",
      colorName: "",
      thickness: "",
      panelCount: 1,
      panelLength: "",
      descriptions: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    setIsLoading(true);

    // Create new item from form values and tmpProduct
    const newItem: OrderItem = {
      product: tmpProduct!,
      colorName: values.colorName,
      colorValue: values.color,
      thickness: values.thickness ? Number(values.thickness) : 0,
      count: values.panelCount,
      length: values.panelLength ? Number(values.panelLength) : 0,
      descriptions: values.descriptions,
    };

    // Add new item to items list
    setItems([...items, newItem]);

    // Show loading dialog for random duration between 1-1.5s
    setTimeout(
      () => {
        // Reset temp states
        setTmpItem(null);
        setTmpProduct(null);

        setIsLoading(false);
        nextStep();
      },
      Math.floor(Math.random() * 1000) + 2000,
    );
  };

  if (!tmpProduct)
    return (
      <div className="flex flex-col gap-4 w-full p-4 bg-background">
        <div className="flex flex-col gap-2 bg-background border border-surface-border rounded-lg p-5">
          <div className="flex flex-col gap-1">
            <h2 className="text-base">خطا در بارگذاری محصول</h2>
            <p className="text-sm text-muted-foreground font-light">لطفا دوباره تلاش کنید</p>
          </div>
          <Button onClick={prevStep} className="mt-4">
            بازگشت به مرحله قبل
          </Button>
        </div>
      </div>
    );

  return (
    <>
      <Dialog open={isLoading} onOpenChange={() => {}}>
        <DialogContent hideCloseButton className="flex flex-col items-center gap-4">
          <Spinner />
          <p className="text-center">در حال افزودن سفارش به لیست</p>
        </DialogContent>
      </Dialog>

      <div className="flex flex-col gap-4 w-full p-4 bg-background">
        <div className="flex flex-col gap-2 bg-background border border-surface-border rounded-lg p-5">
          <div className="flex flex-col gap-1">
            <h2 className="">
              <span className="text-base text-primary">{tmpProduct?.title}</span>
              {tmpProduct?.usefulWidth && tmpProduct.usefulWidth > 0 && (
                <span className="text-sm text-muted-foreground font-light">
                  {" "}
                  (عرض مفید {tmpProduct.usefulWidth} متر)
                </span>
              )}
            </h2>
            <p className="text-sm text-muted-foreground font-light">
              جزییات مورد نیاز را وارد نمایید
            </p>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="color"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        const selectedColor = tmpProduct?.colors?.find(
                          (c) => c.colorValue === value,
                        );
                        if (selectedColor?.colorName) {
                          form.setValue("colorName", selectedColor.colorName);
                        }
                      }}
                    >
                      <SelectTrigger
                        className={cn(
                          "w-full h-[48px] bg-transparent border-surface-border text-foreground text-base flex flex-row-reverse justify-between",
                          form.formState.errors.color && "border-red-500",
                        )}
                      >
                        <SelectValue placeholder="رنگ" />
                      </SelectTrigger>
                      <SelectContent className="bg-background border border-surface-border">
                        {tmpProduct?.colors?.map((c) => (
                          <SelectItem
                            key={c.colorValue}
                            value={c.colorValue || ""}
                            className="flex items-center justify-between w-full hover:bg-background"
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className="w-4 h-4 rounded"
                                style={{ backgroundColor: c.colorValue || "" }}
                              />
                              <span className="text-sm">{c.colorName}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  {form.formState.errors.color && (
                    <p className="text-red-500 text-sm mt-1">
                      {form.formState.errors.color.message}
                    </p>
                  )}
                </FormItem>
              )}
            />

            {(tmpProduct?.thicknesses?.length ?? 0) > 0 && (
              <FormField
                control={form.control}
                name="thickness"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger
                          className={cn(
                            "w-full h-[48px] bg-transparent border-surface-border text-foreground text-base flex flex-row-reverse justify-between",
                            form.formState.errors.thickness && "border-red-500",
                          )}
                        >
                          <SelectValue placeholder="ضخامت" />
                        </SelectTrigger>
                        <SelectContent className="bg-background border border-surface-border">
                          {tmpProduct?.thicknesses?.map((t) => (
                            <SelectItem
                              key={t}
                              value={t.toString()}
                              className="hover:bg-background"
                            >
                              {t} سانتی متر
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    {form.formState.errors.thickness && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.thickness.message}
                      </p>
                    )}
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="panelCount"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div
                      className={cn(
                        "flex items-center justify-between border border-surface-border rounded-lg p-3",
                        form.formState.errors.panelCount && "border-red-500",
                      )}
                    >
                      <span>تعداد</span>
                      <div className="flex items-center gap-1 bg-transparent rounded p-[1px]">
                        <Button
                          type="button"
                          size="icon"
                          className="p-1 w-7 h-7"
                          onClick={() => field.onChange(field.value + 1)}
                        >
                          +
                        </Button>{" "}
                        <span className="min-w-[40px] text-center">{field.value}</span>
                        <Button
                          type="button"
                          size="icon"
                          className="p-1 w-7 h-7"
                          onClick={() => field.onChange(Math.max(1, field.value - 1))}
                        >
                          -
                        </Button>
                      </div>
                    </div>
                  </FormControl>
                  {form.formState.errors.panelCount && (
                    <p className="text-red-500 text-sm mt-1">
                      {form.formState.errors.panelCount.message}
                    </p>
                  )}
                </FormItem>
              )}
            />

            {tmpProduct?.maxHeight && (
              <FormField
                control={form.control}
                name="panelLength"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div
                        className={cn(
                          "flex items-center justify-between gap-1 border border-surface-border rounded-lg p-3",
                          form.formState.errors.panelLength && "border-red-500",
                        )}
                      >
                        <label
                          htmlFor="panelLength"
                          className="text-base font-medium cursor-pointer w-full"
                        >
                          طول پنل ها
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            id="panelLength"
                            inputMode="numeric"
                            className="w-[115px] bg-transparent text-end outline-none placeholder:opacity-40"
                            placeholder={`(حداکثر ${tmpProduct?.maxHeight} متر)`}
                            {...field}
                            onChange={(e) => field.onChange(faToEnDigits(e.target.value))}
                          />
                          <span className="text-base font-medium">متر</span>
                        </label>
                      </div>
                    </FormControl>
                    {form.formState.errors.panelLength && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.panelLength.message}
                      </p>
                    )}
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="descriptions"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <textarea
                      className="w-full min-h-[100px] bg-transparent placeholder:text-foreground/35 border border-surface-border rounded-lg p-3 text-right"
                      placeholder="درصورت نیاز به توضیحات بیشتر، اینجا بنویسید ..."
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button disabled={isLoading} type="submit" className="w-full">
              جزییات وارد شده را تایید میکنم
            </Button>
          </form>
        </Form>
      </div>
    </>
  );
}

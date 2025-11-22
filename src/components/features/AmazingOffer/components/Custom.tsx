"use client";

import React, { useEffect, useState, useMemo } from "react";
import { AppSetting, Product, ProductCategory } from "@/payload-types";
import Wrapper from "./Wrapper";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Check, ChevronLeft } from "lucide-react";
import { cn, groupProductsByCategory } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import GradBg from "@/components/GradBg";
import { Normalize } from "@/lib/Normalize";
import { axiosInstance } from "@/lib/api/axiosInstance";
import SuccessPurchaseDrawer from "../../SuccessPurchaseDrawer";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  product: z.string({
    required_error: "لطفا محصول مورد نظر خود را انتخاب کنید",
  }),
  count: z
    .string({
      required_error: "لطفا تعداد را وارد کنید",
    })
    .transform((val) => Normalize.number(val))
    .pipe(
      z
        .number({
          required_error: "لطفا تعداد پانل را وارد کنید",
          invalid_type_error: "تعداد باید عدد باشد",
        })
        .min(0, "تعداد نمی‌تواند منفی باشد"),
    ),
  height: z
    .string({
      required_error: "لطفا طول پانل را وارد کنید",
    })
    .transform((val) => Normalize.number(val))
    .pipe(
      z
        .number({
          required_error: "لطفا طول پانل را وارد کنید",
          invalid_type_error: "طول پانل باید عدد باشد",
        })
        .min(0, "طول پانل نمی‌تواند منفی باشد"),
    ),
  description: z.string().optional(),
});

export default function Custom({
  appSettings,
  productCategories,
  products,
}: {
  appSettings: AppSetting;
  productCategories: ProductCategory[];
  products: Product[];
}) {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const groupedByCategory = groupProductsByCategory(products);
  const productsItems: any = [];
  productCategories?.forEach((cat) => {
    if (groupedByCategory[cat.title])
      productsItems.push({
        title: cat.title,
        childs: [...groupedByCategory[cat.title]],
      });
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (loading) return;
    try {
      setLoading(true);
      const response = await axiosInstance.post("/api/amazing-offers/custom", {
        productId: values.product,
        count: values.count,
        height: values.height,
        description: values.description,
      });
      setShowDialog(true);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SuccessPurchaseDrawer
        showRefferalCode={false}
        showDialog={showDialog}
        setShowDialog={setShowDialog}
        onContinue={() => {
          router.push("/features/amazing-offers/custom-invoices");
        }}
      />
      <Wrapper title="اتاق معاملات - سفارش جدید">
        <div className="p-4 bg-background">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mx-auto">
              <FormField
                control={form.control}
                name="product"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-surface-foreground">
                      محصول مورد نظر خود را انتخاب کنید
                    </FormLabel>
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          aria-expanded={open}
                          className={cn(
                            "w-full justify-between border-surface-border bg-background text-surface-foreground hover:bg-background/90 focus:ring-1 focus:ring-primary",
                            "h-[48px] px-4 py-3 text-right rounded-lg font-iranSansX text-base",
                            !field.value && "text-muted-foreground",
                          )}
                        >
                          {field.value
                            ? products.find((product) => product.id === field.value)?.title
                            : "انتخاب کنید"}
                          <ChevronLeft className="h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-full p-0 bg-background border-surface-border"
                        style={{ width: "var(--radix-popover-trigger-width)" }}
                      >
                        <Command className="bg-background">
                          <CommandInput
                            placeholder="جستجو..."
                            className="bg-background text-surface-foreground h-[48px]"
                          />
                          <CommandList>
                            <CommandEmpty>محصولی پیدا نشد.</CommandEmpty>
                            {productsItems.map((category: any) => (
                              <CommandGroup
                                key={category.title}
                                heading={<span className="text-base">{category.title}</span>}
                              >
                                {category.childs.map((product: any) => (
                                  <CommandItem
                                    key={product.id}
                                    value={product.title}
                                    onSelect={() => {
                                      setSelectedProduct(product);
                                      form.setValue("product", product.id);
                                      form.clearErrors("product");
                                      setOpen(false);
                                    }}
                                    className="h-[48px] text-surface-foreground hover:bg-primary/10 aria-selected:bg-primary/10"
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-40",
                                        field.value === product.id ? "opacity-100" : "opacity-0",
                                      )}
                                    />
                                    {product.title}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            ))}
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="count"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-surface-foreground">تعداد</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="bg-background border-surface-border text-surface-foreground py-6"
                        placeholder="تعداد را وارد کنید"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {selectedProduct?.maxHeight && (
                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-surface-foreground">طول پانل (متر)</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          className="bg-background border-surface-border text-surface-foreground py-6"
                          placeholder="طول پانل را وارد کنید"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-surface-foreground">توضیحات (اختیاری)</FormLabel>
                    <FormControl>
                      <Textarea
                        className="bg-background border-surface-border text-surface-foreground min-h-[120px]"
                        placeholder="توضیحات خود را اینجا بنویسید..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <GradBg>
                <Button
                  isLoading={loading}
                  type="submit"
                  className="flex-1 w-full m-[0.4rem]"
                  disabled={loading}
                >
                  ثبت سفارش
                </Button>
                <a
                  className="flex-1 w-full m-[0.4rem] text-surface-foreground text-center"
                  href={`tel:${appSettings["amazing-offers-setting"]?.phoneNumber ?? ""}`}
                >
                  <Button type="button" variant="ghost">
                    مشاوره
                  </Button>
                </a>
              </GradBg>
            </form>
          </Form>
        </div>
      </Wrapper>
    </>
  );
}

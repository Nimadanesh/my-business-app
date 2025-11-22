import * as z from "zod";
import { faToEnDigits } from "@/lib/utils";

export const phoneFormSchema = z.object({
  phoneNumber: z
    .string({ message: "شماره موبایل اجباری است" })
    .transform((val) => faToEnDigits(val).replace(/\s/g, ""))
    .refine((value) => value.length === 11, {
      message: "شماره موبایل باید ۱۱ رقم باشد",
    })
    .refine((value) => /^09\d{9}$/.test(value), {
      message: "شماره موبایل وارد شده معتبر نیست",
    })
    .optional(),
});

export const fullnameFormSchema = z.object({
  name: z
    .string({ message: "لطفا نام خود را وارد کنید" })
    .trim()
    .min(2, { message: "لطفا نام خود را کامل وارد کنید" })
    .max(32, { message: "نام نمی‌تواند بیشتر از 32 کاراکتر باشد" })
    .refine((value) => value !== "کاربر", {
      message: "لطفا یک نام مناسب انتخاب کنید",
    })
    .optional(),
  lastName: z
    .string({ message: "لطفا نام خانوادگی خود را وارد کنید" })
    .trim()
    .min(2, { message: "لطفا نام خانوادگی خود را کامل وارد کنید" })
    .max(32, { message: "نام خانوادگی نمی‌تواند بیشتر از 32 کاراکتر باشد" })
    .optional(),
});

export const stateFormSchema = z.object({
  state: z
    .string({ message: "لطفا استان خود را وارد کنید" })
    .trim()
    .min(1, { message: "استان نمی‌تواند خالی باشد" })
    .optional(),
});

export const userL2FormSchema = z.object({
  ...fullnameFormSchema.shape,
  ...phoneFormSchema.shape,
  ...stateFormSchema.shape,
  info: z
    .object({
      businessName: z
        .string({ message: "لطفا نام بنگاه اقتصادی خود را وارد کنید" })
        .trim()
        .min(1, { message: "نام بنگاه اقتصادی نمی‌تواند خالی باشد" })
        .max(64, { message: "نام بنگاه اقتصادی نمی‌تواند بیشتر از 64 کاراکتر باشد" })
        .optional(),
      address: z
        .string({ message: "لطفا آدرس خود را وارد کنید" })
        .trim()
        .min(1, { message: "آدرس نمی‌تواند خالی باشد" })
        .max(512, { message: "آدرس نمی‌تواند بیشتر از ۵۱۲ کاراکتر باشد" })
        .optional(),
      businessActivity: z
        .string({ message: "لطفا راسته فعالیت خود را وارد کنید" })
        .trim()
        .min(1, { message: "راسته فعالیت نمی‌تواند خالی باشد" })
        .max(128, { message: "راسته فعالیت نمی‌تواند بیشتر از 128 کاراکتر باشد" })
        .optional(),
    })
    .optional(),
});

export type PhoneFormValues = z.infer<typeof phoneFormSchema>;
export type FullnameFormValues = z.infer<typeof fullnameFormSchema>;
export type StateFormValues = z.infer<typeof stateFormSchema>;
export type UserL2FormValues = z.infer<typeof userL2FormSchema>;

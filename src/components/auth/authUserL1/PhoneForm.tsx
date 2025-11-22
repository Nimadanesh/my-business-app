"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { phoneFormSchema, PhoneFormValues } from "../../common/userFormSchema";
interface PhoneFormProps {
  defaultValue?: string;
  isLoading: boolean;
  onSubmit: (values: PhoneFormValues) => Promise<void>;
}

const PhoneForm = ({ defaultValue = "", isLoading, onSubmit }: PhoneFormProps) => {
  const form = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: {
      phoneNumber: defaultValue,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col space-y-5">
        <p className="text-right text-sm font-light">
          برای ادامه فرآیند لطفا شماره موبایل خود را وارد کنید
        </p>
        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              {/* <Label htmlFor="phoneNumber">شماره موبایل</Label> */}
              <FormControl>
                <Input
                  id="phoneNumber"
                  type="tel"
                  autoFocus
                  dir="rtl"
                  placeholder="مثال: 09123456789"
                  isLoading={isLoading}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          isLoading={isLoading}
          disabled={form.getValues().phoneNumber === "" || isLoading}
          className="transition-colors duration-300"
        >
          دریافت کد
        </Button>
      </form>
    </Form>
  );
};

export default PhoneForm;

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { FloatingInput } from "@/components/ui/floating-input";
import { Button } from "@/components/ui/button";
import { fullnameFormSchema, FullnameFormValues } from "../../common/userFormSchema";
import FloatingFormInput from "@/components/common/inputs/FloatingFormInput";

interface FullnameFormProps {
  defaultValues?: Partial<FullnameFormValues>;
  isLoading: boolean;
  onSubmit: (values: FullnameFormValues) => Promise<void>;
}

const FullnameForm = ({ onSubmit, isLoading, defaultValues = {} }: FullnameFormProps) => {
  const form = useForm<FullnameFormValues>({
    resolver: zodResolver(fullnameFormSchema),
    defaultValues: {
      name: defaultValues.name || "",
      lastName: defaultValues.lastName || "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col space-y-5">
        <p className="text-center text-sm font-light">لطفا نام و نام خانوادگی خود را وارد کنید</p>
        <FloatingFormInput form={form} name="name" label="نام" />
        <FloatingFormInput form={form} name="lastName" label="نام خانوادگی" />
        <Button
          type="submit"
          isLoading={isLoading}
          disabled={form.getValues().name === "" || form.getValues().lastName === "" || isLoading}
          className="transition-colors duration-300"
        >
          ادامه
        </Button>
      </form>
    </Form>
  );
};

export default FullnameForm;

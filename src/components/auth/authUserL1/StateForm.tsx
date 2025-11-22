"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import StatePickerFormInput from "@/components/common/inputs/StatePickerFormInput";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { stateFormSchema, StateFormValues } from "../../common/userFormSchema";

interface StateFormProps {
  defaultValue?: string;
  isLoading: boolean;
  onSubmit: (values: StateFormValues) => Promise<void>;
}

const StateForm = ({ defaultValue = "", isLoading, onSubmit }: StateFormProps) => {
  const [openStatePicker, setOpenStatePicker] = useState(false);

  const form = useForm<StateFormValues>({
    resolver: zodResolver(stateFormSchema),
    defaultValues: {
      state: defaultValue,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col space-y-5">
        <p className="text-center text-sm font-light">لطفا استان خود را انتخاب کنید</p>
        <StatePickerFormInput
          form={form}
          openStatePicker={openStatePicker}
          setOpenStatePicker={setOpenStatePicker}
        />
        <Button
          type="submit"
          isLoading={isLoading}
          disabled={form.getValues().state === "" || isLoading}
          className="transition-colors duration-300"
        >
          تکمیل ثبت نام
        </Button>
      </form>
    </Form>
  );
};

export default StateForm;

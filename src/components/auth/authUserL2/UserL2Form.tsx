"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useAuth from "@/lib/Auth";
import { Form } from "@/components/ui/form";
import FullFormInput from "@/components/common/inputs/FullFormInput";
import { Button } from "@/components/ui/button";
import { UserL2FormValues, userL2FormSchema } from "@/components/common/userFormSchema";

interface UserL2FormProps {
  isLoading: boolean;
  onSubmit: (values: UserL2FormValues) => Promise<void>;
}

const UserL2Form = ({ isLoading, onSubmit }: UserL2FormProps) => {
  const { auth } = useAuth();

  const form = useForm<UserL2FormValues>({
    resolver: zodResolver(userL2FormSchema),
    defaultValues: {
      name: auth?.user?.name || "",
      lastName: auth?.user?.lastName || "",
      phoneNumber: auth?.user?.otp?.phoneNumber || "",
      state: auth?.user?.state || "",
      info: {
        businessName: auth?.user?.info?.businessName || "",
        address: auth?.user?.info?.address || "",
        businessActivity: auth?.user?.info?.businessActivity || "",
      },
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FullFormInput form={form} />
        <Button
          type="submit"
          isLoading={isLoading}
          disabled={
            form.getValues().name === "" ||
            form.getValues().lastName === "" ||
            form.getValues().phoneNumber === "" ||
            form.getValues().state === "" ||
            form.getValues().info?.businessName === "" ||
            form.getValues().info?.address === "" ||
            form.getValues().info?.businessActivity === "" ||
            isLoading
          }
          className="w-full mt-6 transition-colors duration-300"
        >
          ثبت و ادامه
        </Button>
      </form>
    </Form>
  );
};

export default UserL2Form;

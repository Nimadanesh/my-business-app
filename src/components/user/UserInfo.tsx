import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { User } from "@/payload-types";
import { zodResolver } from "@hookform/resolvers/zod";
import useAuth from "@/lib/Auth";
import { cn, findUserRoleLabel } from "@/lib/utils";
import { otpAuthenticate } from "@/lib/api/mutations/otpAuthenticate";
import { Form } from "../ui/form";
import { Button } from "../ui/button";
import UserAvatar from "./UserAvatar";
import toast from "react-hot-toast";
import FullFormInput from "../common/inputs/FullFormInput";
import { userL2FormSchema } from "../common/userFormSchema";
import { UserL2FormValues } from "../common/userFormSchema";
import OtpInputPopUp from "../common/OtpInputPopUp";
import { Save } from "lucide-react";
import { Spinner } from "../ui/Spinner";

const UserInfo = ({ isProfile = false }: { isProfile?: boolean }) => {
  const { auth, login } = useAuth();
  const [authReady, setAuthReady] = useState(false);
  const queryClient = useQueryClient();

  const initialValues = {
    name: auth?.user?.name || "",
    lastName: auth?.user?.lastName || "",
    state: auth?.user?.state || "",
    phoneNumber: auth?.user?.otp?.phoneNumber || "",
    address: auth?.user?.info?.address || "",
    businessName: auth?.user?.info?.businessName || "",
    businessActivity: auth?.user?.info?.businessActivity || "",
  };

  const form = useForm<UserL2FormValues>({
    resolver: zodResolver(userL2FormSchema),
    defaultValues: initialValues,
  });

  useEffect(() => {
    if (auth?.user?.id) {
      form.reset({
        name: auth.user.name || "",
        lastName: auth.user.lastName || "",
        phoneNumber: auth.user.otp?.phoneNumber || "",
        state: auth.user.state || "",
        info: {
          address: auth.user.info?.address || "",
          businessName: auth.user.info?.businessName || "",
          businessActivity: auth.user.info?.businessActivity || "",
        },
      });
      setAuthReady(true);
    }
  }, [auth?.user, form]);

  const currentValues = form.watch();
  const isDirty = Object.keys(initialValues).some(
    (key) =>
      initialValues[key as keyof typeof initialValues] !==
      currentValues[key as keyof typeof currentValues],
  );

  const updateMeMutation = useMutation({
    mutationFn: ({ data }: { data: Partial<User> | { noOtp: boolean } }) => otpAuthenticate(data),

    onSuccess: (updatedUserData) => {
      if (updatedUserData) login(updatedUserData.data);
      toast.success("پروفایل کاربری شما با موفقیت به روز شد");

      queryClient.invalidateQueries({ queryKey: ["user", auth?.user?.id] });
    },
    onError: () => toast.error("خطا در هنگام ثبت اطلاعات"),
  });

  const onSubmit = (values: UserL2FormValues) => {
    const data = {
      name: values.name,
      lastName: values.lastName,
      phoneNumber: values.phoneNumber,
      state: values.state as User["state"],
      info: {
        address: values.info?.address,
        businessName: values.info?.businessName,
        businessActivity: values.info?.businessActivity,
      },
    };

    updateMeMutation.mutate({ data: { ...data, noOtp: true } });
  };

  return (
    <>
      <div className={cn("flex items-center", isProfile ? "flex-col gap-2" : "gap-4")}>
        <UserAvatar isProfile={isProfile} />
        <div className={cn(isProfile ? "text-center" : "text-start")}>
          <h3 className={cn("pb-1", isProfile && "text-lg")}>
            {auth?.user?.name} {auth?.user?.lastName}
          </h3>
          <h5 className="text-sm font-light">
            {findUserRoleLabel(auth?.user?.roles?.includes("user-l2") ? "user-l2" : "user-l1")}
          </h5>
          <h5 className="text-sm font-light text-foreground/50 mt-1">
            {auth?.user?.otp?.phoneNumber}
          </h5>
        </div>
      </div>
      {isProfile && (
        <div className="w-full max-w-md mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FullFormInput profileTheme={true} form={form} />
              <Button
                type="submit"
                className="w-full rounded-md border mt-6 px-3 py-5 border-primary bg-primary"
                disabled={updateMeMutation.isPending || !isDirty || !authReady}
              >
                {updateMeMutation.isPending ? (
                  <Spinner className="size-4 text-white" />
                ) : (
                  <>
                    <Save className="size-4 text-white" />
                  </>
                )}
                ذخیره
              </Button>
            </form>
          </Form>
        </div>
      )}
    </>
  );
};

export default UserInfo;

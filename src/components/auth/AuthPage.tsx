"use client";

import { useRouter } from "next/navigation";
import AuthUserL1 from "./authUserL1/AuthUserL1";
import { toast } from "react-hot-toast";

const AuthPage = () => {
  const router = useRouter();

  return (
    <AuthUserL1
      onAuthComplete={() => {
        router.push("/");
        toast.success("با موفقیت وارد شدید", { id: "auth-success" });
      }}
    />
  );
};

export default AuthPage;

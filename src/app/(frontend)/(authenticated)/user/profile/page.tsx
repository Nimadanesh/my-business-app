import UserProfile from "@/components/user/UserProfile";
import { Metadata } from "next";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "حساب کاربری",
};

const Page = () => {
  return <UserProfile />;
};

export default Page;

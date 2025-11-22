import MainLayout from "@/components/MainLayout";
import AuthPage from "@/components/auth/AuthPage";
import { Metadata } from "next";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "ورود",
};

const Page = () => {
  return (
    <MainLayout>
      <main className="py-32">
        <AuthPage />
      </main>
    </MainLayout>
  );
};

export default Page;

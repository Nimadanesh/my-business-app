import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has("isLoggedIn");

  if (!isLoggedIn) {
    redirect("/auth");
  }

  return <>{children}</>;
};

export default Layout;

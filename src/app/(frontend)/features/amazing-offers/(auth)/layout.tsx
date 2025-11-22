import { roles } from "@/lib/config";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Layout(props: { children: React.ReactNode }) {
  const { children } = props;
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has("isLoggedIn");
  const coockieRoles = cookieStore.get("roles")?.value.split(",");

  if (!isLoggedIn || !coockieRoles?.includes(roles.userL2)) {
    redirect("/features/amazing-offers/auth");
  }

  return <div className="min-h-screen w-full">{children}</div>;
}

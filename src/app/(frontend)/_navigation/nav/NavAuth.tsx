"use client";

import useAuth from "@/lib/Auth";
import Link from "next/link";
import { AccordionItem, AccordionTrigger } from "../../../../components/ui/accordion";
import UserInfo from "../../../../components/user/UserInfo";

export default function NavAuth() {
  const { isLoggedIn } = useAuth();

  return (
    <>
      {isLoggedIn ? (
        <AccordionItem value="user-profile">
          <Link className="text-foreground hover:no-underline" href={`/user/profile`}>
            <AccordionTrigger showIcon={false} className="bg-card px-4 text-base rounded-lg my-2">
              <UserInfo />
            </AccordionTrigger>
          </Link>
        </AccordionItem>
      ) : (
        <AccordionItem value="auth">
          <Link className="text-foreground hover:no-underline" href={`/auth`}>
            <AccordionTrigger showIcon={false} className="bg-card px-4 text-base rounded-lg my-2">
              ورود / ثبت نام
            </AccordionTrigger>
          </Link>
        </AccordionItem>
      )}
    </>
  );
}

"use client";
import { useEffect } from "react";
import useAuth from "@/lib/Auth";
import { getMe } from "@/lib/api/query/getMe";
import toast from "react-hot-toast";
import React from "react";

let init = true;
export default function CheckUserToken() {
  const { auth, login, logout } = useAuth();

  useEffect(() => {
    console.info(` auth:`, auth);
  }, [auth]);

  useEffect(() => {
    if (!auth || !init) return;
    init = false;
    const userId = auth?.user?.id;
    if (!userId) return;
    (async () => {
      try {
        const res = await getMe(auth.user?.id);
        // Filter out null values to match expected types
        const filteredData = Object.fromEntries(
          Object.entries(res?.data || {}).filter(([_, v]) => v !== null),
        );
        login({
          ...auth,
          user: {
            ...auth.user,
            ...filteredData,
          },
        });
      } catch (error: any) {
        if (error?.response?.status === 403) {
          toast.error("توکن نامعتبر یافت شد! درحال خروج...", { duration: Infinity });
          setTimeout(() => {
            logout();
          }, 2500);
        }
      }
    })();
  }, [auth]);

  return <></>;
}

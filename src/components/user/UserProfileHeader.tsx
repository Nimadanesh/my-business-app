"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, LogOut, MoreVertical } from "lucide-react";
import { ThemeSwitcher } from "../theme/theme-switcher";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "../ui/dropdown-menu";
import { DropdownMenuTrigger } from "../ui/dropdown-menu";
import { cn } from "@/lib/utils";
import LogoutPopUp from "@/components/common/LogoutPopUp";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAuth from "@/lib/Auth";
import toast from "react-hot-toast";

const UserProfileHeader = () => {
  const router = useRouter();
  const { logout } = useAuth();
  const queryClient = useQueryClient();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const logoutMutation = useMutation({
    mutationFn: () => {
      return logout({
        shouldRefresh: false,
      });
    },
    onSuccess: () => {
      toast("خروج از حساب با موفقیت انجام شد");
      setShowLogoutConfirm(false);
      router.push("/");
      queryClient.clear();
    },
    onError: () => {
      toast.error("خطا در هنگام خروج از حساب");
    },
  });

  return (
    <>
      <div className="flex justify-between items-center gap-2 p-2 w-full sticky top-0 bg-background z-10">
        <div className="w-2/12">
          <DropdownMenu dir="rtl" open={dropdownOpen} onOpenChange={setDropdownOpen}>
            <DropdownMenuTrigger>
              <div>
                <Button variant="outline" size="icon" className={`border`}>
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-background border-border" align="end">
              <DropdownMenuItem asChild>
                <ThemeSwitcher className="w-full text-start justify-start" showText={true} />
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Button
                  variant={"outline"}
                  className={cn("text-foreground bg-transparent justify-start", "w-full")}
                  size="icon"
                  onClick={() => {
                    setDropdownOpen(false);
                    setShowLogoutConfirm(true);
                  }}
                >
                  <LogOut className="size-6" />
                  خروج
                </Button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p className="w-8/12 text-center">حساب کاربری</p>
        <div className="w-2/12 flex justify-end">
          <Button variant={"outline"} onClick={() => router.back()}>
            <ArrowLeft className="" />
          </Button>
        </div>
      </div>
      <LogoutPopUp
        showDialog={showLogoutConfirm}
        setShowDialog={setShowLogoutConfirm}
        title="خروج از حساب کاربری"
        text="آیا از خروج مطمئن هستید؟"
        onClick={logoutMutation.mutate}
        isLoading={logoutMutation.isPending}
      />
    </>
  );
};

export default UserProfileHeader;

"use client";

import useAuth from "@/lib/Auth";
import { Button } from "@/components/ui/button";
import IconDone from "@/components/icons/IconDone";

const SuccessPopUp = ({ onComplete }: { onComplete: () => void }) => {
  const { auth } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <IconDone />
      <h1>درخواست موفق</h1>
      <p>{auth?.user?.name + " " + auth?.user?.lastName} عزیز اطلاعات شما با موفقیت ثبت شد</p>
      <Button onClick={onComplete}>ادامه</Button>
    </div>
  );
};

export default SuccessPopUp;

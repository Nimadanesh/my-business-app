import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import IconDone from "@/components/icons/IconDone";
import { Button } from "@/components/ui/button";

export default function SuccessPurchaseDrawer({
  showDialog,
  setShowDialog = undefined,
  onContinue,
  showRefferalCode = true,
  orderCode,
}: {
  showDialog: boolean;
  setShowDialog?: (showDialog: boolean) => void | undefined;
  onContinue: () => void;
  showRefferalCode?: boolean;
  orderCode?: string | null;
}) {
  return (
    <Dialog
      open={showDialog}
      onOpenChange={(open) => {
        if (!open && setShowDialog) {
          onContinue();
          setShowDialog(false);
        }
      }}
    >
      <DialogContent>
        <DialogTitle></DialogTitle>
        <div className={`flex flex-col gap-4 transition-opacity duration-300`}>
          <div className="flex flex-col items-center justify-center gap-4">
            <div>
              <IconDone />
            </div>
            <h1>درخواست موفق</h1>
            <p>سفارش شما با موفقیت ثبت شد </p>
            {/* TODO read from api response */}
            {showRefferalCode && <p>کد رهگیری: {orderCode || ""}</p>}
            <Button autoFocus onClick={onContinue}>
              ادامه
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

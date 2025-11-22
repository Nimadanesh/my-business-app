import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { useState } from "react";
import { toast } from "react-hot-toast";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId?: string;
  onSuccess: () => void;
}

export function DeleteOrderDialog({ open, onOpenChange, orderId, onSuccess }: Props) {
  const [isLoading, setIsLoading] = useState(false);

  const handleRemove = async () => {
    try {
      setIsLoading(true);
      const res = await axiosInstance.post("/api/order-form/remove-invoice", {
        inquryId: orderId,
      });
      toast(res.data.message);
      onSuccess();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => !isLoading && onOpenChange(false)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>حذف سفارش</DialogTitle>
          <DialogDescription>آیا از حذف این سفارش مطمئن هستید؟</DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-row justify-center align-middle items-center gap-4">
          <Button
            className="w-full"
            disabled={isLoading}
            isLoading={isLoading}
            onClick={handleRemove}
          >
            بله
          </Button>
          <Button
            className="w-full"
            variant={"outline"}
            onClick={() => !isLoading && onOpenChange(false)}
          >
            انصراف
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

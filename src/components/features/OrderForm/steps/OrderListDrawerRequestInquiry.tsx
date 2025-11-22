import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { useState } from "react";
import { OrderItem } from "../types";
import CheckoutDialog from "./CheckoutDialog";
import OrderListDrawerItems from "../components/OrderListDrawer/OrderListDrawerItems";
import { Plus } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: OrderItem[];
  onNext: () => void;
  setItems: (items: OrderItem[]) => void;
}

export default function OrderListDrawerRequestInquiry({
  open,
  onOpenChange,
  items,
  setItems,
  onNext,
}: Props) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<number | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const handleDelete = (index: number) => {
    setItemToDelete(index);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete !== null) {
      const newItems = [...items];
      newItems.splice(itemToDelete, 1);
      setItems(newItems);
      setItemToDelete(null);
      setDeleteDialogOpen(false);
      if (newItems.length === 0) {
        onOpenChange(false);
      }
    }
  };

  return (
    <>
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="h-[90dvh] p-0 bg-card rounded-t-[25px]">
          <div className="flex flex-col h-full">
            <DrawerHeader className="flex flex-col items-center gap-4 border-b border-border px-4 py-2.5">
              <DrawerTitle className="text-foreground text-base font-semibold">
                لیست سفارش
              </DrawerTitle>
            </DrawerHeader>

            <OrderListDrawerItems items={items} showDelete handleDelete={handleDelete} />

            <div className="p-6 bg-muted flex justify-center gap-4">
              <Button className="px-6" onClick={() => setCheckoutOpen(true)}>
                تکمیل سفارش
              </Button>
              <Button
                variant={"outline"}
                onClick={onNext}
                className="bg-transparent border-foreground text-foreground flex items-center gap-2"
              >
                <Plus />
                <span className="text-xs font-medium">افزودن محصول </span>
              </Button>
            </div>

            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
              <DialogContent className="bg-card">
                <DialogTitle className="text-center">حذف محصول</DialogTitle>
                <DialogDescription>
                  {itemToDelete !== null ? `${items[itemToDelete].product.title} حذف شود؟` : ""}
                </DialogDescription>
                <DialogFooter className="flex flex-row gap-2">
                  <Button
                    onClick={confirmDelete}
                    className="flex-1 bg-destructive hover:bg-destructive/90"
                  >
                    بله
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setDeleteDialogOpen(false)}
                    className="flex-1 bg-transparent border-foreground text-foreground hover:bg-foreground/10"
                  >
                    انصراف
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </DrawerContent>
      </Drawer>
      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} items={items} />
    </>
  );
}

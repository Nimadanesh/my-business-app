import React, { useState } from "react";
import { OrderItem } from "../types";
import Image from "next/image";
import OrderListDrawerRequestInquiry from "./OrderListDrawerRequestInquiry";
import GradBg from "@/components/GradBg";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

export default function IndexStep({
  nextStep,
  items,
  setItems,
  prevStep,
}: {
  nextStep: () => void;
  prevStep: () => void;
  items: OrderItem[];
  setItems: (items: OrderItem[]) => void;
}) {
  const [showList, setShowList] = useState(false);
  const router = useRouter();

  return (
    <div className="h-full flex flex-col items-center">
      <OrderListDrawerRequestInquiry
        open={showList}
        onOpenChange={setShowList}
        items={items}
        onNext={nextStep}
        setItems={setItems}
      />

      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        {items.length === 0 ? (
          <div className="text-muted-foreground">لیست شما خالی است</div>
        ) : (
          <button onClick={() => setShowList(true)} className="flex items-center gap-1">
            <span className="w-5 h-5 bg-primary/10 rounded-lg flex items-center justify-center me-1">
              <Image
                src="/icons/file-list-edit.svg"
                width={16}
                height={16}
                alt="list"
                className="text-primary"
              />
            </span>
            <span className="text-foreground text-sm">{items.length} محصول ثبت کرده اید</span>
            <span className="text-primary text-sm underline">مشاهده لیست</span>
          </button>
        )}
        <button
          onClick={nextStep}
          className="bg-primary text-foreground px-6 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus width={12} height={12} className="text-white" />
          <span className="text-xs text-white font-medium">
            {items.length === 0 ? "افزودن محصول" : "افزودن محصول بیشتر"}
          </span>
        </button>
      </div>

      <div className="flex flex-col justify-end p-4 w-full bg-background">
        {/* navigation buttons */}
        <GradBg className="w-full">
          <Button
            className="m-1 p-1 flex-1"
            disabled={items.length === 0}
            onClick={() => {
              setShowList(true);
            }}
            isLoading={false}
          >
            ادامه
          </Button>

          <Button className="m-1 p-1 flex-1" variant={"ghost"} onClick={prevStep}>
            لغو سفارش
          </Button>
        </GradBg>
      </div>
    </div>
  );
}

import { useState } from "react";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { toast } from "react-hot-toast";
import { orderFormInvoicesTabs } from "../../Invoices";

interface UseReInquiryProps {
  orderId?: string;
  refetchInvoices: () => void;
  onSuccess?: () => void;
}

export function useReInquiry({ orderId, refetchInvoices, onSuccess }: UseReInquiryProps) {
  const [isReInquiryLoading, setIsReInquiryLoading] = useState(false);

  const handleReInquiry = async () => {
    if (!orderId) return;

    const loadingToast = toast.loading("در حال استعلام مجدد...", { id: "re-inquiry" });
    try {
      setIsReInquiryLoading(true);
      const res = await axiosInstance.post("/api/order-form/re-inquiry", {
        inquryId: orderId,
      });
      refetchInvoices();
      toast.success(res.data.message, { id: loadingToast });
      onSuccess?.();
    } catch (error) {
      console.error(error);
      toast.error("خطا در استعلام مجدد");
    } finally {
      setIsReInquiryLoading(false);
    }
  };

  return {
    isReInquiryLoading,
    handleReInquiry,
  };
}

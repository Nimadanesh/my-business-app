"use client";
import * as React from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import TheImage from "@/components/TheImage";
import { updateMe } from "@/lib/api/mutations/updateMe";
import useAuth from "@/lib/Auth";
import { AmazingOffer, User, AppSetting } from "@/payload-types";
import { useEffect } from "react";
import { OrderDrawer } from "./OrderDrawer";

function ProductCard({ offer, appSettings }: { offer: AmazingOffer; appSettings: AppSetting }) {
  const { auth, login } = useAuth();
  const [isSaved, setIsSaved] = React.useState(false);
  const discountedPrice = offer.price ? offer.price * (1 - (offer?.discount ?? 0) / 100) : 0;
  const [isSaving, setIsSaving] = React.useState(false);

  useEffect(() => {
    setIsSaved(
      auth?.user?.savedAmazingOffers?.some(
        (item: any) => (typeof item === "object" ? item.id : item) === offer?.id,
      ) ?? false,
    );
  }, [isSaved, auth]);

  const handleSave = async () => {
    if (!auth) {
      toast("برای ذخیره محصول لطفا وارد شوید");
      return;
    }

    try {
      setIsSaving(true);

      const savedProducts = auth.user?.savedAmazingOffers || [];

      const currentSavedProducts = Array.isArray(savedProducts)
        ? savedProducts.map((product) => (typeof product === "object" ? product.id : product))
        : [];

      const updatedSavedProducts = isSaved
        ? currentSavedProducts.filter((id) => id !== offer?.id)
        : [...currentSavedProducts, offer?.id];

      const response = await updateMe(auth.user?.id, {
        savedAmazingOffers: updatedSavedProducts,
      });

      if (response?.data) {
        login({
          ...auth,
          user: {
            ...auth?.user,
            ...response.data.doc,
          },
        });
      }
    } catch (error) {
      console.error("Save error:", error);
      toast("مشکلی پیش آمد. لطفا دوباره تلاش کنید");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      id={offer?.productCode ?? ""}
      className="flex flex-col items-center w-full bg-card border rounded-lg pt-4"
    >
      <div className="flex flex-row justify-between items-center w-full px-4">
        <span className="text-sm text-muted-foreground">{offer?.productCode}</span>
        <span className="text-xl font-black bg-gradient-to-b from-primary to-primary/50 bg-clip-text text-transparent">
          {offer?.discount}%
        </span>
      </div>
      <div className="flex flex-col justify-center items-center w-full h-[163px] gap-2.5 relative">
        <TheImage
          image={typeof offer?.product === "object" ? offer.product.image : ""}
          className="w-full max-w-[220px] h-full object-contain"
        />
      </div>

      <div className="flex flex-col justify-center items-start w-full gap-2.5 p-4">
        <div className="flex flex-row justify-center items-center w-full gap-2.5">
          <h3 className="flex-grow text-right  text-base font-semibold">
            {typeof offer?.product === "object" ? offer.product.title : ""}
          </h3>
          <div className="flex flex-row items-center gap-2.5">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className={isSaving ? "opacity-50" : ""}
            >
              <Image
                src={isSaved ? "/images/bookmark-filled.svg" : "/images/bookmark.svg"}
                alt="save"
                width={18}
                height={18}
                className={`${isSaving ? "animate-pulse" : ""}`}
              />
            </button>
            <button
              onClick={async () => {
                if (navigator.share) {
                  await navigator.share({
                    title: typeof offer?.product === "object" ? offer.product.title : "",
                    text: `Check out this amazing offer: ${typeof offer?.product === "object" ? offer.product.title : ""}`,
                    url: window.location.href + `#${offer?.productCode}`,
                  });
                } else {
                  await navigator.clipboard.writeText(
                    window.location.href + `#${offer?.productCode}`,
                  );
                  toast("لینک کپی شد");
                }
              }}
            >
              <Image src="/images/vector2.svg" alt="share" width={20} height={20} />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-1.5 py-1 rounded-2xl bg-transparent">
          <div
            className="w-2 h-2 bg-transparent rounded-full"
            style={{
              backgroundColor: "#" + offer?.["color-value"],
            }}
          />
          <span className="text-muted-foreground text-sm font-medium">{offer?.["color-name"]}</span>
        </div>
      </div>

      <div className="flex flex-col w-full gap-1.5">
        {[
          { label: "عرض پانل :", value: `${offer?.panelWidth} cm` },
          { label: "طول پانل :", value: `${offer?.panelLength} cm` },
          { label: "فرمینگ :", value: offer?.forming },
          { label: "ضخامت پانل :", value: `${offer?.thickness} cm` },
        ].map((detail, index) => (
          <div
            key={index}
            className="flex flex-row justify-between items-center w-full gap-3 px-4 py-2 border-b border-border"
          >
            <span className="text-muted-foreground text-sm">{detail.label}</span>
            <span dir="ltr" className="text-sm">
              {detail.value}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-row justify-between items-end w-full px-4 py-5">
        <OrderDrawer appSettings={appSettings} offer={offer}>
          <button className="flex justify-center items-center gap-2 px-6 py-2 bg-primary rounded w-36 text-primary-foreground text-base font-medium">
            ثبت سفارش
          </button>
        </OrderDrawer>
        <div className="flex flex-col justify-center gap-1.5 flex-grow items-end">
          <div className="flex flex-row items-center w-full gap-2 justify-end">
            <span className="dark:text-[#4ED19B] text-[#2C3E37] text-sm font-medium px-1.5 pt-1 rounded dark:bg-[#2C3E37] bg-[#4ED19B]/20">
              {`${offer?.discount}%`}
            </span>
            <span className="text-base text-foreground/70 line-through">
              {offer?.price?.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-row justify-center items-center gap-2.5">
            <span className="text-[21px] text-foreground font-extrabold">
              {discountedPrice.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

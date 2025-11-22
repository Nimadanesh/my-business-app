import { cn } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";
import Image from "next/image";
import { useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import imageCompression from "browser-image-compression";
import toast from "react-hot-toast";
import useAuth from "@/lib/Auth";
import { uploadAvatar } from "@/lib/api/mutations/uploadAvatar";
import { updateAvatar } from "@/lib/api/mutations/updateAvatar";
import { Camera } from "lucide-react";

const UserAvatar = ({ isProfile = false }: { isProfile?: boolean }) => {
  const { auth, refresh } = useAuth();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const compressImage = async (file: File): Promise<File> => {
    try {
      const options = {
        maxSizeMB: 0.1, // 100KB target
        maxWidthOrHeight: 256, // Maximum width or height of 512px
        useWebWorker: true, // Use web workers for better performance
        fileType: "image/jpeg", // Convert to JPEG format for better compression
        initialQuality: 0.9, // Start with high quality and iterate down
      };

      const compressedFile = await imageCompression(file, options);

      // Use user ID in filename
      const newFileName = `${auth?.user?.id}-avatar.jpeg`;

      const compressedFileWithName = new File([compressedFile], newFileName, {
        type: "image/jpeg",
        lastModified: new Date().getTime(),
      });

      return compressedFileWithName;
    } catch (error) {
      console.error("Error compressing image:", error);
      return file;
    }
  };

  const uploadAvatarMutation = useMutation({
    mutationFn: async (file: File) => {
      setIsUploading(true);
      toast.loading("در حال بروزسانی تصویر پروفایل...", { id: "upload-avatar" });

      const compressedFile = await compressImage(file);

      const mediaData = await uploadAvatar(compressedFile, "پروفایل");

      return await updateAvatar(auth?.user?.id, mediaData.doc?.id);
    },
    onSuccess: (updatedUserData) => {
      refresh(updatedUserData.doc);
      queryClient.invalidateQueries({ queryKey: ["user", auth?.user?.id] });
      setIsUploading(false);
      toast.success("تصویر پروفایل با موفقیت به روز شد", { id: "upload-avatar" });
    },
    onError: (error) => {
      console.error("Upload error:", error);
      toast.error("خطا در هنگام آپلود تصویر", { id: "upload-avatar" });
      setIsUploading(false);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("فقط فایل‌های تصویری مجاز هستند");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      toast.error("حجم فایل نباید بیشتر از 20 مگابایت باشد");
      return;
    }

    uploadAvatarMutation.mutate(file);
  };

  return (
    <div className="relative">
      <Avatar
        onClick={() => {
          isProfile && !isUploading && fileInputRef.current?.click();
        }}
        className={cn("cursor-pointer", isProfile ? "w-24 h-24" : "w-12 h-12")}
      >
        <AvatarImage
          src={typeof auth?.user?.avatar === "object" ? auth?.user?.avatar?.url : undefined}
        />
        <AvatarFallback>
          <Image src="/images/user.png" alt="fallback avatar" fill />
        </AvatarFallback>
      </Avatar>
      {isProfile && (
        <>
          <input
            type="file"
            ref={fileInputRef}
            onClick={() => {
              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
            }}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            disabled={isUploading}
          />
          <div
            className={cn(
              "absolute bottom-0 -right-1 bg-primary rounded-full p-[0.4rem] cursor-pointer shadow-lg shadow-foreground/20",
              isUploading && "cursor-not-allowed",
            )}
            onClick={() => !isUploading && fileInputRef.current?.click()}
          >
            <Camera className="w-5 h-5 text-white" />
          </div>
        </>
      )}
    </div>
  );
};

export default UserAvatar;

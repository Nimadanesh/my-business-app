import { useState, useRef, useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import Image from "next/image";
import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { FloatingInput } from "@/components/ui/floating-input";
import { Pen, PenBox } from "lucide-react";

const FloatingFormInput = ({
  profileTheme = false,
  form,
  name,
  label,
  disabled = false,
  hidden = false,
}: {
  profileTheme?: boolean;
  form: UseFormReturn<any>;
  name: string;
  label: string;
  disabled?: boolean;
  hidden?: boolean;
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = () => {
      if (isEditing) setIsEditing(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isEditing]);

  if (hidden) return <></>;

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem
          onClick={() => {
            if (disabled) return;
            setIsEditing(true);
            inputRef.current?.focus();
          }}
        >
          <FormControl>
            <div className="relative">
              <FloatingInput
                id={name}
                label={label}
                {...field}
                ref={inputRef}
                disabled={disabled}
              />
              {/* Overlay to prevent direct clicks on input when not editing */}
              {profileTheme && !isEditing && (
                <div className="absolute inset-0 bg-transparent cursor-default z-10"></div>
              )}
              {profileTheme && name !== "phoneNumber" && (
                <PenBox
                  width={18}
                  height={18}
                  className="absolute text-primary top-3 left-3 cursor-pointer z-20"
                />
              )}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FloatingFormInput;

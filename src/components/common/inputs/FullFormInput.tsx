import { useState } from "react";

import FloatingFormInput from "@/components/common/inputs/FloatingFormInput";
import StatePickerFormInput from "@/components/common/inputs/StatePickerFormInput";
import { UseFormReturn } from "react-hook-form";
import { UserL2FormValues } from "@/components/common/userFormSchema";

const FullFormInput = ({
  profileTheme = false,
  form,
}: {
  profileTheme?: boolean;
  form: UseFormReturn<UserL2FormValues>;
}) => {
  const [openStatePicker, setOpenStatePicker] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <FloatingFormInput
        profileTheme={profileTheme}
        form={form}
        name="phoneNumber"
        label="شماره موبایل"
        disabled={profileTheme}
        hidden={profileTheme}
      />
      <FloatingFormInput profileTheme={profileTheme} form={form} name="name" label="نام" />
      <FloatingFormInput
        profileTheme={profileTheme}
        form={form}
        name="lastName"
        label="نام خانوادگی"
      />
      <StatePickerFormInput
        showLabel={false}
        form={form}
        openStatePicker={openStatePicker}
        setOpenStatePicker={setOpenStatePicker}
      />
      <FloatingFormInput
        profileTheme={profileTheme}
        form={form}
        name="info.businessName"
        label="نام بنگاه اقتصادی"
      />
      <FloatingFormInput profileTheme={profileTheme} form={form} name="info.address" label="آدرس" />
      <FloatingFormInput
        profileTheme={profileTheme}
        form={form}
        name="info.businessActivity"
        label="راسته فعالیت"
      />
    </div>
  );
};

export default FullFormInput;

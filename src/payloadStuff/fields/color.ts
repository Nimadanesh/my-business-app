import type { TextField } from "payload";

export const color = (overrides?: Omit<TextField, "type">): TextField => {
  const { name = "colorValue", label = "رنگ", admin, ...rest } = overrides ?? {};

  return {
    type: "text",
    name,
    label,
    admin: {
      ...admin,
      components: {
        Field: "@/components/admin/ColorPicker",
      },
    },
    ...rest,
  } as TextField;
};

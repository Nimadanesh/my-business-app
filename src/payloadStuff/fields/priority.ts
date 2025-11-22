import { Field } from "payload";

export const priority = (): Field => {
  return {
    name: "priority",
    label: "اولویت",
    type: "number",
    defaultValue: 0,
  };
};

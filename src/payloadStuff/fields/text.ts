import { Field } from "payload";

export const text = ({
  label = "عنوان",
  required = false,
  name = "title",
  unique = false,
  maxLength = 200,
}): Field => {
  return {
    name,
    type: "text",
    label,
    required,
    unique,
    maxLength,
  };
};

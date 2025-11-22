import { Field } from "payload";

export const media = ({ label = "عکس", required = false, name = "image" }): Field => {
  return {
    name,
    type: "upload",
    relationTo: "media",
    label,
    required,
  };
};

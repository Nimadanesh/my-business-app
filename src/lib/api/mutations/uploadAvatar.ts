import { axiosInstance } from "../axiosInstance";

export const uploadAvatar = async (file: File, alt?: string) => {
  const formData = new FormData();
  formData.append("file", file);
  if (alt) formData.append("alt", alt);

  const response = await axiosInstance.post("/api/avatars", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

import { User } from "@/payload-types";
import { axiosInstance } from "../axiosInstance";

export const updateMe = async (id?: string, data?: Partial<User>) => {
  if (!id) throw new Error();
  const response = await axiosInstance.patch(`/api/users/${id}`, data);
  return response.data;
};

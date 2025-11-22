import { User } from "@/payload-types";
import { axiosInstance } from "../axiosInstance";

export const getMe = async (id?: string): Promise<User | undefined> => {
  if (!id) return undefined;
  const response = await axiosInstance.get(`/api/users/${id}?depth=3`);
  return response.data;
};

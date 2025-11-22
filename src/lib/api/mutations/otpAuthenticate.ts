import type { User } from "@/payload-types";
import { axiosInstance } from "../axiosInstance";

export const otpAuthenticate = async (data: {
  name?: string | null;
  lastName?: string | null;
  phoneNumber?: string | null;
  state?: User["state"];
  info?: {
    businessName?: string | null;
    address?: string | null;
    businessActivity?: string | null;
  };
  noOtp?: boolean;
}) => {
  return axiosInstance.post("/api/auth/otp/authenticate", data);
};

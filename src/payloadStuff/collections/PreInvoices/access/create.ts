import type { Access } from "payload";
import { User } from "@/payload-types";

const create: Access = async ({ req, data }) => {
  const jwtData = req?.user as User;
  if (!jwtData) return false;
  return jwtData.id === data?.by;
};

export default create;

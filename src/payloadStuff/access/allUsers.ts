import { User } from "@/payload-types";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { Access } from "payload";

export const allUsers: Access = async ({ req }) => {
  const jwtData = req?.user as User;
  const jwt = new RoleChecker(jwtData?.roles);
  return jwt.allUsers();
};

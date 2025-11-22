import { User } from "@/payload-types";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { PayloadRequest } from "payload";

export const admins = ({ req }: { req: PayloadRequest }) => {
  const jwtData = req?.user as User;
  const jwt = new RoleChecker(jwtData?.roles);
  return jwt.isOneOfAdmins();
};

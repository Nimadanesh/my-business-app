import { User } from "@/payload-types";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { ClientUser, PayloadRequest } from "payload";

export const developerOrSuperAdmin = (args: { req?: PayloadRequest; user?: ClientUser }) => {
  const jwtData = (args.req?.user || args.user) as User;
  const jwt = new RoleChecker(jwtData?.roles);
  return jwt.isDeveloperOrSuperAdmin();
};

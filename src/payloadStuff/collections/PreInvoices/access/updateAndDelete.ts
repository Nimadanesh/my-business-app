import type { Access } from "payload";
import { User } from "@/payload-types";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";

const updateAndDelete: Access = async ({ req, data }) => {
  const jwtData = req?.user as User;
  const jwt = new RoleChecker(jwtData?.roles);
  if (!jwtData) return false;
  if (jwt.isOneOfAdmins()) return true;
  return jwtData.id === data?.by;
};

export default updateAndDelete;

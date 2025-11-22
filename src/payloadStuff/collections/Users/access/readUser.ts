import type { Access } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";

const readUser: Access = async ({ req, id }) => {
  const jwtData = req?.user;
  const jwt = new RoleChecker(jwtData?.roles);

  if (!jwtData) return false;

  if (jwt.isOneOfAdmins()) return true;

  const jwtOwnsUser = jwtData.id === id;
  return jwtOwnsUser;
};

export default readUser;

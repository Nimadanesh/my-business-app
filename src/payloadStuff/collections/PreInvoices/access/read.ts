import type { Access } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { User } from "@/payload-types";

const readPreInvoice: Access = async ({ req, id }) => {
  const jwtData = req?.user as User;
  const jwt = new RoleChecker(jwtData?.roles);

  if (!jwtData) return false;

  if (jwt.isOneOfAdmins()) return true;
  const jwtOwnsDoc = jwtData.id === id;
  return jwtOwnsDoc;
};

export default readPreInvoice;

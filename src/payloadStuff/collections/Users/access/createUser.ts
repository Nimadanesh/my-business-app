import type { Access } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { User } from "@/payload-types";

const createUser: Access = async ({ req, data }) => {
  const jwtData = req?.user as User;
  const jwt = new RoleChecker(jwtData?.roles);

  const user = new RoleChecker(data);

  if (jwtData) {
    if (jwt.isDeveloper()) {
      return true;
    } else if (jwt.isSuperAdmin()) {
      if (user.isDeveloper()) {
        return false;
      }
      return true;
    } else if (jwt.isAdminL2OrL1()) {
      if (user.isOneOfAdmins()) {
        return false;
      } else {
        return true;
      }
    } else {
      // already signed normal users can't create a new user
      return false;
    }
  }

  // public users can't create users
  return false;
};

export default createUser;

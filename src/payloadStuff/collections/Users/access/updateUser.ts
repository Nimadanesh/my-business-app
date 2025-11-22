import type { Access } from "payload";
import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
import { getLocalApi } from "@/lib/getLocalApi";
import { User } from "@/payload-types";

const updateUser: Access = async ({ req, id }) => {
  const jwtData = req?.user as User;
  const jwt = new RoleChecker(jwtData?.roles);

  if (!jwtData || !id) return false;

  const localApi = await getLocalApi();
  const userData = (await localApi.findByID({
    collection: "users",
    id: id,
  })) as User;
  const user = new RoleChecker(userData.roles);

  const jwtOwnsUser = jwtData.id === userData.id;

  if (jwtData) {
    if (jwt.isDeveloper()) {
      return true;
    } else if (jwt.isSuperAdmin()) {
      if (user.isDeveloper() || (user.isSuperAdmin() && !jwtOwnsUser)) {
        return false;
      }
      return true;
    } else if (jwt.isAdminL2OrL1()) {
      if (jwt.isDeveloperOrSuperAdmin() || (jwt.isAdminL2OrL1() && !jwtOwnsUser)) {
        return false;
      } else if (user.isOneOfUsers()) {
        return true;
      }
    }

    return jwtOwnsUser;
  }

  return false;
};

export default updateUser;

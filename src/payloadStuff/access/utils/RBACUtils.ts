import { User } from "@/payload-types";
import { rolesVerifier } from "./roelsVerifier";

enum Roles {
  DEVELOPER = "developer",
  SUPER_ADMIN = "super-admin",
  ADMIN_L2 = "admin-l2",
  ADMIN_L1 = "admin-l1",
  USER_L2 = "user-l2",
  USER_L1 = "user-l1",
}

export class RoleChecker {
  private userRoles: User["roles"];

  constructor(userRoles: User["roles"]) {
    this.userRoles = userRoles;
  }

  private checkRoles(maskRoles: Roles[]) {
    return rolesVerifier(maskRoles, this.userRoles);
  }

  allUsers() {
    return this.checkRoles([
      Roles.DEVELOPER,
      Roles.SUPER_ADMIN,
      Roles.ADMIN_L2,
      Roles.ADMIN_L1,
      Roles.USER_L2,
      Roles.USER_L1,
    ]);
  }

  isDeveloper() {
    return this.checkRoles([Roles.DEVELOPER]);
  }

  isSuperAdmin() {
    return this.checkRoles([Roles.SUPER_ADMIN]);
  }

  isDeveloperOrSuperAdmin() {
    return this.checkRoles([Roles.DEVELOPER, Roles.SUPER_ADMIN]);
  }

  isAdminL2() {
    return this.checkRoles([Roles.ADMIN_L2]);
  }

  isAdminL1() {
    return this.checkRoles([Roles.ADMIN_L1]);
  }

  isAdminL2OrL1() {
    return this.checkRoles([Roles.ADMIN_L2, Roles.ADMIN_L1]);
  }

  isOneOfAdmins() {
    return this.checkRoles([Roles.ADMIN_L1, Roles.ADMIN_L2, Roles.SUPER_ADMIN, Roles.DEVELOPER]);
  }

  isUserL2() {
    return this.checkRoles([Roles.USER_L2]);
  }

  isUserL1() {
    return this.checkRoles([Roles.USER_L1]);
  }

  isOneOfUsers() {
    return this.checkRoles([Roles.USER_L2, Roles.USER_L1]);
  }
}

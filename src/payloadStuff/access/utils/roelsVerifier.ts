import type { User } from "@/payload-types";

export const rolesVerifier = (
  maskRoles: User["roles"] = [],
  userRoles: User["roles"] = undefined,
): boolean =>
  maskRoles?.some((maskRole) => userRoles?.some((userRole) => userRole === maskRole)) ?? false;

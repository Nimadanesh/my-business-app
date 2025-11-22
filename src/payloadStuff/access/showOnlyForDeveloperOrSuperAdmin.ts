import { ClientUser } from "payload";
import { developerOrSuperAdmin } from "./developerOrSuperAdmin";

export const showOnlyForDeveloperOrSuperAdmin = (args: { user: ClientUser }) =>
  !developerOrSuperAdmin(args);

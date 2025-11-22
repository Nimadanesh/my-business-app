import { ClientUser } from "payload";
import { developer } from "./developer";

export const showOnlyForDeveloper = (args: { user: ClientUser }) => !developer(args);

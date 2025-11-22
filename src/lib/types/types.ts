import { AmazingOffer } from "@/payload-types";

export type Args = {
  params: Promise<{
    slug?: string | string[];
    id?: string | string[];
  }>;
};

export type Role = "user-l1" | "user-l2" | "admin-l1" | "admin-l2" | "super-admin" | "developer";

export type Roles = Role[];

export interface AuthData {
  exp?: number;
  token?: string;
  user?: {
    id?: string;
    name?: string;
    lastName?: string;
    state?: string;
    roles?: Roles;
    active?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    savedAmazingOffers?: AmazingOffer[];
    [key: string]: any;
  };
}

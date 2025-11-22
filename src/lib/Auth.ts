import { create } from "zustand";
import { persist } from "zustand/middleware";
import Cookies from "js-cookie";
import { AuthData } from "./types/types";
import { refresh } from "./utils";

interface AuthStore {
  isLoggedIn: boolean;
  auth: AuthData | null;
  login: (authData: AuthData) => void;
  refresh: (userData: AuthData) => void;
  logout: (options?: { shouldRefresh?: boolean }) => Promise<void>;
}

export const getAccessToken = () => {
  const authStore = localStorage.getItem("authStore");
  if (authStore) return JSON.parse(authStore)?.state?.auth.token;
  return;
};

const useAuth = create(
  persist<AuthStore>(
    (set, get) => ({
      isLoggedIn: false,
      auth: null,
      login: (authData) => {
        if (authData) {
          set({ isLoggedIn: true, auth: authData });
          Cookies.set("isLoggedIn", "true", { sameSite: "lax", expires: Infinity });
          Cookies.set("roles", authData.user?.roles?.join(",") ?? "", {
            sameSite: "lax",
            expires: Infinity,
          });
        }
      },
      refresh: (userData) => {
        const currentAuth = get().auth;
        if (currentAuth) {
          set({
            auth: {
              ...currentAuth,
              user: userData,
            },
          });
        }
      },
      logout: ({ shouldRefresh = true }: { shouldRefresh?: boolean } = {}) => {
        set({ isLoggedIn: false, auth: null });
        Cookies.remove("isLoggedIn");
        Cookies.remove("roles");
        localStorage.removeItem("authStore");

        if (shouldRefresh) refresh();
        return Promise.resolve();
      },
    }),
    {
      name: "authStore",
    },
  ),
);

export default useAuth;

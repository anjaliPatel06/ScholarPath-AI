"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import {
  api,
  registerApiAuthHandlers,
  requestRefreshToken,
  setApiAccessToken,
} from "@/lib/api";

/**
 * @typedef {{
 *   id: string,
 *   full_name: string,
 *   email: string,
 *   role: "student" | "admin",
 *   is_active: boolean,
 *   is_verified: boolean,
 * }} AuthUser
 *
 * @typedef {{
 *   user: AuthUser | null,
 *   accessToken: string | null,
 *   isAuthenticated: boolean,
 *   isLoading: boolean,
 *   role: "student" | "admin" | null,
 *   login: (credentials: { email: string, password: string }) => Promise<AuthUser>,
 *   register: (payload: { full_name: string, email: string, password: string }) => Promise<AuthUser>,
 *   logout: (options?: { redirectTo?: string }) => Promise<void>,
 *   refreshAccessToken: () => Promise<string | null>,
 *   fetchCurrentUser: (tokenOverride?: string | null) => Promise<AuthUser>,
 * }} AuthContextValue
 */

/** @type {import("react").Context<AuthContextValue | null>} */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const restorePromiseRef = useRef(null);

  const clearAuthState = useCallback(() => {
    setApiAccessToken(null);
    setAccessToken(null);
    setUser(null);
  }, []);

  const applySession = useCallback((nextToken, nextUser) => {
    setApiAccessToken(nextToken || null);
    setAccessToken(nextToken || null);
    if (nextUser !== undefined) {
      setUser(nextUser || null);
    }
  }, []);

  const fetchCurrentUser = useCallback(
    async (tokenOverride = null) => {
      if (tokenOverride) {
        setApiAccessToken(tokenOverride);
      }
      const response = await api.get("/api/v1/auth/me");
      const currentUser = response.data;
      setUser(currentUser);
      return currentUser;
    },
    []
  );

  const refreshAccessToken = useCallback(async () => {
    const data = await requestRefreshToken();
    applySession(data?.access_token || null, data?.user || null);
    return data?.access_token || null;
  }, [applySession]);

  const login = useCallback(
    async ({ email, password }) => {
      const response = await api.post("/api/v1/auth/login", {
        email,
        password,
      });
      const data = response.data;
      applySession(data.access_token, data.user);
      return data.user;
    },
    [applySession]
  );

  const register = useCallback(
    async ({ full_name, email, password }) => {
      await api.post("/api/v1/auth/register", {
        full_name,
        email,
        password,
      });
      return login({ email, password });
    },
    [login]
  );

  const logout = useCallback(
    async ({ redirectTo = "/" } = {}) => {
      try {
        await api.post("/api/v1/auth/logout");
      } catch {
        // Always clear local auth state even if logout request fails
      } finally {
        clearAuthState();
        if (redirectTo) {
          router.replace(redirectTo);
        }
      }
    },
    [clearAuthState, router]
  );

  useEffect(() => {
    registerApiAuthHandlers({
      onTokenRefreshed: (data) => {
        setAccessToken(data?.access_token || null);
        if (data?.user) {
          setUser(data.user);
        }
      },
      onAuthFailure: () => {
        clearAuthState();
        if (
          typeof window !== "undefined" &&
          window.location.pathname.startsWith("/dashboard")
        ) {
          router.replace("/?auth=login");
        }
      },
    });
  }, [clearAuthState, router]);

  useEffect(() => {
    let active = true;

    if (!restorePromiseRef.current) {
      restorePromiseRef.current = (async () => {
        const token = await refreshAccessToken();
        if (token) {
          return fetchCurrentUser(token);
        }
        return null;
      })();
    }

    restorePromiseRef.current
      .catch(() => {
        if (active) {
          clearAuthState();
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [clearAuthState, fetchCurrentUser, refreshAccessToken]);

  const value = useMemo(
    () => ({
      user,
      accessToken,
      isAuthenticated: Boolean(user && accessToken),
      isLoading,
      role: user?.role || null,
      login,
      register,
      logout,
      refreshAccessToken,
      fetchCurrentUser,
    }),
    [
      user,
      accessToken,
      isLoading,
      login,
      register,
      logout,
      refreshAccessToken,
      fetchCurrentUser,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** @returns {AuthContextValue} */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

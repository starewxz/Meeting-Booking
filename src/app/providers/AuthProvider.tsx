import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  authApi,
  clearStoredAccessToken,
  getStoredAccessToken,
  setStoredAccessToken,
} from "@/lib/api";
import type { LoginCredentials, RegisterDetails } from "@/lib/api";
import { onUnauthorizedResponse } from "@/lib/api/tokenStorage";
import type { User } from "@/types/user";
import { AuthContext } from "./AuthContext";
import type { AuthStatus } from "./AuthContext";

export interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // A stored token means we still need to verify it with the backend, so
  // status starts as "loading" only in that case — otherwise there is
  // nothing to wait for and we can resolve to "unauthenticated" immediately.
  const [status, setStatus] = useState<AuthStatus>(() =>
    getStoredAccessToken() ? "loading" : "unauthenticated",
  );
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const accessToken = getStoredAccessToken();
    if (!accessToken) return;

    authApi
      .getCurrentUser()
      .then((currentUser) => {
        setUser(currentUser);
        setStatus("authenticated");
      })
      .catch(() => {
        clearStoredAccessToken();
        setStatus("unauthenticated");
      });
  }, []);

  useEffect(() => {
    return onUnauthorizedResponse(() => {
      setUser(null);
      setStatus("unauthenticated");
    });
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const session = await authApi.login(credentials);
    setStoredAccessToken(session.accessToken);
    setUser(session.user);
    setStatus("authenticated");
  }, []);

  const register = useCallback(async (details: RegisterDetails) => {
    const session = await authApi.register(details);
    setStoredAccessToken(session.accessToken);
    setUser(session.user);
    setStatus("authenticated");
  }, []);

  const logout = useCallback(() => {
    clearStoredAccessToken();
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  const contextValue = useMemo(
    () => ({ status, user, login, register, logout }),
    [status, user, login, register, logout],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

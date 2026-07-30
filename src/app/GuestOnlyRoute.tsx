import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "@/app/providers";
import { FullScreenLoading } from "./FullScreenLoading";

export interface GuestOnlyRouteProps {
  children: ReactNode;
}

/**
 * Keeps already-authenticated users off /login and /register.
 */
export function GuestOnlyRoute({ children }: GuestOnlyRouteProps) {
  const { status } = useAuth();

  if (status === "loading") {
    return <FullScreenLoading />;
  }

  if (status === "authenticated") {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "@/app/providers";
import { FullScreenLoading } from "./FullScreenLoading";

export interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { status } = useAuth();

  if (status === "loading") {
    return <FullScreenLoading />;
  }

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

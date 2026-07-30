import { LoadingState } from "@/components/feedback";

/**
 * Shown while ProtectedRoute/GuestOnlyRoute are still waiting to find out
 * whether the current session is valid, so protected content never flashes
 * before the auth check resolves.
 */
export function FullScreenLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <LoadingState />
    </div>
  );
}

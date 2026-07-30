import { useCallback, useState } from "react";

export interface AsyncActionResult<Args extends unknown[], Result> {
  run: (...args: Args) => Promise<Result>;
  isLoading: boolean;
  error: unknown;
  resetError: () => void;
}

/**
 * Wraps a mutation (create/update/delete/join/leave, ...) with loading and
 * error state so components don't repeat the same try/catch/setState
 * boilerplate. The error is stored for callers that want to render it
 * inline, and rethrown so callers can also react to failure locally
 * (e.g. keep a modal open).
 */
export function useAsyncAction<Args extends unknown[], Result>(
  action: (...args: Args) => Promise<Result>,
): AsyncActionResult<Args, Result> {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const run = useCallback(
    async (...args: Args) => {
      setIsLoading(true);
      setError(null);
      try {
        return await action(...args);
      } catch (caughtError) {
        setError(caughtError);
        throw caughtError;
      } finally {
        setIsLoading(false);
      }
    },
    [action],
  );

  const resetError = useCallback(() => setError(null), []);

  return { run, isLoading, error, resetError };
}

import { useCallback, useEffect, useState } from "react";

export interface AsyncDataState<T> {
  data: T | null;
  isLoading: boolean;
  error: unknown;
}

export interface AsyncDataResult<T> extends AsyncDataState<T> {
  refetch: () => void;
}

/**
 * Loads data for a component and re-runs whenever `dependencies` changes.
 * `loadData` is intentionally not part of the dependency list — pass every
 * value it closes over through `dependencies` instead, the same way you
 * would list them for a plain `useEffect`.
 */
export function useAsyncData<T>(
  loadData: () => Promise<T>,
  dependencies: unknown[],
): AsyncDataResult<T> {
  const [state, setState] = useState<AsyncDataState<T>>({
    data: null,
    isLoading: true,
    error: null,
  });
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    // Marking the fetch as loading synchronously at the start of the effect
    // is React's own documented pattern for effect-based data fetching:
    // https://react.dev/reference/react/useEffect#fetching-data-with-effects
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState((previous) => ({ ...previous, isLoading: true, error: null }));

    loadData()
      .then((data) => {
        if (!isCancelled) setState({ data, isLoading: false, error: null });
      })
      .catch((error: unknown) => {
        if (!isCancelled) setState({ data: null, isLoading: false, error });
      });

    return () => {
      isCancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...dependencies, reloadToken]);

  const refetch = useCallback(() => setReloadToken((token) => token + 1), []);

  return { ...state, refetch };
}

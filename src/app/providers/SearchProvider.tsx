import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { SearchContext } from "./SearchContext";

export interface SearchProviderProps {
  children: ReactNode;
}

/**
 * Backs the header search input. Kept as plain in-memory state (not
 * persisted) since it's a transient filter, not a user preference — pages
 * that care about it (currently Rooms) read `searchQuery` and filter their
 * own data with it.
 */
export function SearchProvider({ children }: SearchProviderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const contextValue = useMemo(() => ({ searchQuery, setSearchQuery }), [searchQuery]);

  return (
    <SearchContext.Provider value={contextValue}>{children}</SearchContext.Provider>
  );
}

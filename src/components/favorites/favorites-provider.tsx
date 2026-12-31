"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  createFavoritesStore,
  type FavoritesSnapshot,
} from "@/lib/browser/favorites";
import type { ToolId } from "@/types/tool-route";

type FavoritesContextValue = FavoritesSnapshot & {
  toggle: (id: ToolId) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createFavoritesStore);
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  return (
    <FavoritesContext.Provider value={{ ...snapshot, toggle: store.toggle }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("FavoritesProvider is required.");
  return context;
}

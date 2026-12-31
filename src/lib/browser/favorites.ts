import { getToolById } from "@/config/tools";
import type { ToolId } from "@/types/tool-route";

export const FAVORITES_STORAGE_KEY = "utilo-favorites";

export function parseFavorites(value: string | null): ToolId[] {
  try {
    const parsed: unknown = JSON.parse(value ?? "[]");
    if (!Array.isArray(parsed)) return [];

    const ids = new Set<ToolId>();
    for (const item of parsed) {
      if (typeof item !== "string") continue;
      const tool = getToolById(item);
      if (tool) ids.add(tool.id);
    }
    return [...ids];
  } catch {
    return [];
  }
}

export type FavoritesSnapshot = {
  ids: readonly ToolId[];
  status: "loading" | "available" | "unavailable";
};

const initialSnapshot: FavoritesSnapshot = { ids: [], status: "loading" };

export function createFavoritesStore() {
  let snapshot = initialSnapshot;
  const listeners = new Set<() => void>();

  function publish(next: FavoritesSnapshot) {
    snapshot = next;
    listeners.forEach((listener) => listener());
  }

  function load() {
    try {
      publish({
        ids: parseFavorites(window.localStorage.getItem(FAVORITES_STORAGE_KEY)),
        status: "available",
      });
    } catch {
      publish({ ...snapshot, status: "unavailable" });
    }
  }

  function handleStorage(event: StorageEvent) {
    if (event.key !== FAVORITES_STORAGE_KEY && event.key !== null) return;
    if (snapshot.status === "unavailable") return;
    try {
      if (event.storageArea === window.localStorage) load();
    } catch {
      publish({ ...snapshot, status: "unavailable" });
    }
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    if (listeners.size === 1) {
      if (snapshot.status === "loading") load();
      window.addEventListener("storage", handleStorage);
    }
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0)
        window.removeEventListener("storage", handleStorage);
    };
  }

  function toggle(id: ToolId) {
    if (!getToolById(id) || snapshot.status === "loading") return;

    const ids = snapshot.ids.includes(id)
      ? snapshot.ids.filter((saved) => saved !== id)
      : [...snapshot.ids, id];
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
      publish({ ids, status: "available" });
    } catch {
      publish({ ids, status: "unavailable" });
    }
  }

  return {
    subscribe,
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initialSnapshot,
    toggle,
  };
}

// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import FavoritesPage from "../src/app/favorites/page";
import { CatalogExplorer } from "../src/components/catalog/catalog-explorer";
import { FavoriteToggle } from "../src/components/favorites/favorite-toggle";
import { FavoritesProvider } from "../src/components/favorites/favorites-provider";
import { FavoritesStorageNotice } from "../src/components/favorites/favorites-storage-notice";
import { getToolById } from "../src/config/tools";
import {
  FAVORITES_STORAGE_KEY,
  parseFavorites,
} from "../src/lib/browser/favorites";

const wordCounter = getToolById("text/word-counter")!;

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("Favorites", () => {
  it("normalizes stored IDs and recovers from malformed data", () => {
    expect(parseFavorites("{broken")).toEqual([]);
    expect(parseFavorites('{"id":"text/word-counter"}')).toEqual([]);
    expect(
      parseFavorites(
        JSON.stringify([
          wordCounter.id,
          wordCounter.id,
          "unknown/tool",
          null,
          42,
        ]),
      ),
    ).toEqual([wordCounter.id]);
  });

  it("updates the homepage and favorites page, persists and restores a selection", () => {
    const { unmount } = render(
      <FavoritesProvider>
        <CatalogExplorer />
      </FavoritesProvider>,
    );
    const popular = screen.getByRole("region", { name: "Popular tools" });
    const button = within(popular).getByRole("button", {
      name: "Favorite Word counter",
    });
    expect(button.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(button);
    expect(button.getAttribute("aria-pressed")).toBe("true");
    const favorites = screen.getByRole("region", { name: "Favorites" });
    expect(
      within(favorites).getByRole("link", { name: "View all favorites" }),
    ).toBeTruthy();
    expect(
      within(favorites)
        .getByRole("button", { name: "Favorite Word counter" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual([
      wordCounter.id,
    ]);
    unmount();

    render(
      <FavoritesProvider>
        <FavoritesPage />
      </FavoritesProvider>,
    );
    expect(
      screen.getByRole("link", { name: "Open tool: Word counter" }),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Favorite Word counter" }),
    );
    expect(screen.getByText("No favorites yet")).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Browse tools" }).getAttribute("href"),
    ).toBe("/");
    expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual(
      [],
    );
  });

  it("synchronizes with other browser tabs", () => {
    render(
      <FavoritesProvider>
        <FavoriteToggle tool={wordCounter} />
      </FavoritesProvider>,
    );
    const button = screen.getByRole("button", {
      name: "Favorite Word counter",
    });
    act(() => {
      localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify([wordCounter.id]),
      );
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: FAVORITES_STORAGE_KEY,
          storageArea: localStorage,
        }),
      );
    });
    expect(button.getAttribute("aria-pressed")).toBe("true");
    act(() => {
      localStorage.clear();
      window.dispatchEvent(
        new StorageEvent("storage", { key: null, storageArea: localStorage }),
      );
    });
    expect(button.getAttribute("aria-pressed")).toBe("false");
  });

  it("keeps favorites usable when storage cannot be read or written", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });
    render(
      <FavoritesProvider>
        <FavoritesStorageNotice />
        <FavoriteToggle tool={wordCounter} />
        <FavoritesPage />
      </FavoritesProvider>,
    );
    expect(screen.getByRole("alert").textContent).toContain(
      "Local storage is unavailable",
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Favorite Word counter" }),
    );
    expect(
      screen.getByRole("link", { name: "Open tool: Word counter" }),
    ).toBeTruthy();
  });

  it("preserves saved favorites in memory if a new write fails", () => {
    localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify([wordCounter.id]),
    );
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });
    render(
      <FavoritesProvider>
        <FavoritesStorageNotice />
        <FavoritesPage />
      </FavoritesProvider>,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Favorite Word counter" }),
    );
    expect(screen.getByText("No favorites yet")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toContain("this session");
  });
});

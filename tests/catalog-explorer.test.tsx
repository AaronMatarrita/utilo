// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render as renderComponent,
  screen,
} from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { CatalogExplorer } from "../src/components/catalog/catalog-explorer";
import { FavoritesProvider } from "../src/components/favorites/favorites-provider";

function render(component: ReactElement) {
  return renderComponent(component, { wrapper: FavoritesProvider });
}

describe("Catalog explorer", () => {
  afterEach(cleanup);

  it("replaces the homepage sections with matching tools while typing", () => {
    render(<CatalogExplorer />);

    const input = screen.getByRole("searchbox", { name: "Find a tool" });
    expect(screen.getByRole("heading", { name: "Popular tools" })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Browse by category" }),
    ).toBeTruthy();

    fireEvent.change(input, { target: { value: "JSON FORMATTER" } });

    expect(
      screen.getByRole("heading", { name: "Search results" }),
    ).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Popular tools" })).toBeNull();
    expect(
      screen.queryByRole("heading", { name: "Browse by category" }),
    ).toBeNull();
    expect(
      screen
        .getByRole("link", { name: "View tool: JSON formatter" })
        .getAttribute("href"),
    ).toBe("/developer/json-formatter");
    expect(screen.getByRole("status").textContent).toBe("1 tool found.");

    fireEvent.click(screen.getByRole("button", { name: "Clear search query" }));

    expect((input as HTMLInputElement).value).toBe("");
    expect(document.activeElement).toBe(input);
    expect(screen.getByRole("heading", { name: "Popular tools" })).toBeTruthy();
  });

  it("keeps category searches within the selected category", () => {
    render(<CatalogExplorer category="images" />);
    const input = screen.getByRole("searchbox", {
      name: "Find a tool in Images",
    });

    expect(
      screen.getByRole("link", { name: "View tool: Image resizer" }),
    ).toBeTruthy();
    expect(
      screen.queryByRole("link", { name: "Open tool: Word counter" }),
    ).toBeNull();

    fireEvent.change(input, { target: { value: "webp" } });

    expect(
      screen.getByRole("link", { name: "View tool: Image compressor" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "View tool: Image format converter" }),
    ).toBeTruthy();
    expect(
      screen.queryByRole("link", { name: "View tool: Image resizer" }),
    ).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("2 tools found.");
  });

  it("handles an unmatched query and restores the overview with Escape", () => {
    render(<CatalogExplorer />);
    const input = screen.getByRole("searchbox");

    fireEvent.change(input, { target: { value: "no-matching-tool" } });

    expect(
      screen.getByRole("heading", { name: "No tools found" }),
    ).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("0 tools found.");
    expect(screen.getByRole("button", { name: /^Clear search$/ })).toBeTruthy();

    fireEvent.keyDown(input, { key: "Escape" });

    expect((input as HTMLInputElement).value).toBe("");
    expect(
      screen.queryByRole("heading", { name: "No tools found" }),
    ).toBeNull();
    expect(
      screen.getByRole("heading", { name: "Browse by category" }),
    ).toBeTruthy();
  });

  it("focuses search using both keyboard shortcuts", () => {
    render(<CatalogExplorer />);
    const input = screen.getByRole("searchbox");

    fireEvent.keyDown(document, { key: "k", ctrlKey: true });
    expect(document.activeElement).toBe(input);

    (input as HTMLInputElement).blur();
    fireEvent.keyDown(document, { key: "k", metaKey: true });
    expect(document.activeElement).toBe(input);
  });

  it("does not steal focus from an open modal", () => {
    render(
      <>
        <CatalogExplorer />
        <div role="dialog" data-state="open" aria-label="Preferences">
          <button type="button">Close preferences</button>
        </div>
      </>,
    );
    const button = screen.getByRole("button", { name: "Close preferences" });
    button.focus();

    fireEvent.keyDown(document, { key: "k", ctrlKey: true });

    expect(document.activeElement).toBe(button);
  });
});

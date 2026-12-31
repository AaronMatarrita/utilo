import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "../src/app/page";
import { FavoritesProvider } from "../src/components/favorites/favorites-provider";

describe("Catalog homepage", () => {
  it("renders the featured tools, search and category entry points", () => {
    const html = renderToStaticMarkup(
      <FavoritesProvider>
        <Home />
      </FavoritesProvider>,
    );
    expect(html).toContain("Everyday digital tools.");
    expect(html).toContain('aria-label="Find a tool"');
    expect(html).toContain("Popular tools");
    expect(html).toContain("Browse by category");
    expect(html).toContain('href="/text/word-counter"');
    expect(html).toContain('href="/images/compress"');
    expect(html).toContain('href="/developer/json-formatter"');
    expect(html).toContain('href="/documents"');
    expect(html).toContain("Coming soon");
  });
});

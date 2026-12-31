import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import FavoritesPage from "../src/app/favorites/page";
import { FavoritesProvider } from "../src/components/favorites/favorites-provider";
import { ApplicationShell } from "../src/components/layout/application-shell";
import { PageBreadcrumbs } from "../src/components/layout/page-breadcrumbs";
import { SidebarNavigation } from "../src/components/layout/sidebar-navigation";
import {
  categoryNavigation,
  getBreadcrumbs,
  navigationCurrent,
  overviewNavigation,
} from "../src/config/navigation";

describe("Application navigation", () => {
  it("derives category destinations from the registered modules", () => {
    expect(categoryNavigation.map(({ href }) => href)).toEqual([
      "/text",
      "/images",
      "/developer",
      "/documents",
      "/productivity",
      "/data",
    ]);
    expect(overviewNavigation.favorites.href).toBe("/favorites");
  });

  it("distinguishes the current page from a parent category", () => {
    expect(navigationCurrent("/", "/")).toBe("page");
    expect(navigationCurrent("/images/", "/images")).toBe("page");
    expect(navigationCurrent("/images/compress", "/images")).toBe("location");
    expect(navigationCurrent("/images/compress", "/")).toBeUndefined();
    expect(navigationCurrent("/image-search", "/images")).toBeUndefined();
    expect(navigationCurrent("/images/unknown", "/images")).toBeUndefined();
  });

  it("constructs breadcrumbs for the overview, static pages and nested tools", () => {
    expect(getBreadcrumbs("/")).toEqual([overviewNavigation.allTools]);
    expect(getBreadcrumbs("/favorites")).toEqual([
      overviewNavigation.allTools,
      overviewNavigation.favorites,
    ]);
    expect(getBreadcrumbs("/design-system").at(-1)?.label).toBe(
      "Design system",
    );
    expect(getBreadcrumbs("/text").map(({ label }) => label)).toEqual([
      "All tools",
      "Text",
    ]);
    expect(getBreadcrumbs("/images/compress/")).toEqual([
      overviewNavigation.allTools,
      { href: "/images", label: "Images" },
      { href: "/images/compress", label: "Image compressor" },
    ]);
    expect(getBreadcrumbs("/images/word-counter").at(-1)?.label).toBe(
      "Page not found",
    );
  });

  it("marks active navigation links and exposes labeled breadcrumbs", () => {
    const sidebar = renderToStaticMarkup(
      <SidebarNavigation pathname="/images/compress" />,
    );
    const imagesLink = sidebar.match(/<a\b[^>]*href="\/images"[^>]*>/)?.[0];

    expect(sidebar).toContain('aria-label="Primary navigation"');
    expect(imagesLink).toContain('aria-current="location"');
    expect(sidebar).toContain('href="/favorites"');
    expect(sidebar).toContain("Processed on your device");

    const breadcrumbs = renderToStaticMarkup(
      <PageBreadcrumbs pathname="/images/compress" />,
    );
    expect(breadcrumbs).toContain('aria-label="Breadcrumb"');
    expect(breadcrumbs).toContain('href="/images"');
    expect(breadcrumbs).toContain('aria-current="page"');
    expect(breadcrumbs).toContain("Image compressor");
  });

  it("provides the shared main landmark, skip link and mobile menu control", () => {
    const shell = renderToStaticMarkup(
      <FavoritesProvider>
        <ApplicationShell>
          <h1>Example page</h1>
        </ApplicationShell>
      </FavoritesProvider>,
    );

    expect(shell).toContain('href="#main-content"');
    expect(shell).toContain('id="main-content"');
    expect(shell.match(/<main\b/g)).toHaveLength(1);
    expect(shell).toContain('aria-label="Open navigation"');
    expect(shell).toContain('aria-haspopup="dialog"');
    expect(shell).toContain('aria-label="Change theme"');
    expect(shell).toContain("lg:hidden");
    expect(shell).toContain("lg:block");
  });

  it("provides a reachable favorites page with hydration-safe loading state", () => {
    const html = renderToStaticMarkup(
      <FavoritesProvider>
        <FavoritesPage />
      </FavoritesProvider>,
    );
    expect(html).toContain(">Favorites</h1>");
    expect(html).toContain("Saved tools");
    expect(html).toContain("Loading favorites");
  });
});

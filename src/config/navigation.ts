import { categoryManifests, getTool } from "@/config/tool-routes";
import { categoryPath, toolPath } from "@/lib/routes";

export type NavigationLink = {
  href: string;
  label: string;
};

export const overviewNavigation = {
  allTools: { href: "/", label: "All tools" },
  favorites: { href: "/favorites", label: "Favorites" },
} satisfies Record<string, NavigationLink>;

export const categoryNavigation = categoryManifests.map(({ id, name }) => ({
  id,
  href: categoryPath(id),
  label: name,
}));

function normalizePathname(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

export function navigationCurrent(
  pathname: string,
  href: string,
): "page" | "location" | undefined {
  const path = normalizePathname(pathname);

  if (path === href) return "page";
  if (
    href !== "/" &&
    getBreadcrumbs(path)
      .slice(0, -1)
      .some((item) => item.href === href)
  ) {
    return "location";
  }

  return undefined;
}

export function getBreadcrumbs(pathname: string): NavigationLink[] {
  const path = normalizePathname(pathname);
  const { allTools, favorites } = overviewNavigation;

  if (path === allTools.href) return [allTools];
  if (path === favorites.href) return [allTools, favorites];
  if (path === "/design-system") {
    return [allTools, { href: path, label: "Design system" }];
  }

  const [, category, slug, ...rest] = path.split("/");
  const categoryLink = categoryNavigation.find(({ id }) => id === category);

  if (categoryLink && !slug && rest.length === 0) {
    return [allTools, categoryLink];
  }

  if (categoryLink && slug && rest.length === 0) {
    const route = getTool(category, slug);

    if (route) {
      return [
        allTools,
        categoryLink,
        {
          href: toolPath(route.category.id, route.tool.slug),
          label: route.tool.name,
        },
      ];
    }
  }

  return [allTools, { href: path, label: "Page not found" }];
}

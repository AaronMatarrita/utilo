import type { CategoryId, ToolRoute } from "@/types/tool-route";

export function categoryPath(category: CategoryId): `/${CategoryId}` {
  return `/${category}`;
}

export function toolPath(
  category: CategoryId,
  slug: ToolRoute["slug"],
): `/${CategoryId}/${string}` {
  return `/${category}/${slug}`;
}

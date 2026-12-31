import { categoryCatalog, toolCatalog } from "@/config/tools";

export function getCategoryStaticParams() {
  return categoryCatalog.map(({ id }) => ({ category: id }));
}

export function getToolStaticParams() {
  return toolCatalog.map(({ category, slug }) => ({ category, tool: slug }));
}

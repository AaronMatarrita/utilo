import { dataManifest } from "@/features/data/manifest";
import { developerManifest } from "@/features/developer/manifest";
import { documentsManifest } from "@/features/documents/manifest";
import { imagesManifest } from "@/features/images/manifest";
import { productivityManifest } from "@/features/productivity/manifest";
import { textManifest } from "@/features/text/manifest";
import { categoryPath, toolPath } from "@/lib/routes";
import type {
  CatalogCategory,
  CatalogTool,
  CategoryManifest,
  ToolCatalogFilters,
} from "@/types/tool-catalog";
import type { CategoryId } from "@/types/tool-route";

const manifests: { [Id in CategoryId]: CategoryManifest<Id> } = {
  text: textManifest,
  images: imagesManifest,
  developer: developerManifest,
  documents: documentsManifest,
  productivity: productivityManifest,
  data: dataManifest,
};

export const categoryCatalog: readonly CatalogCategory[] = Object.values(
  manifests,
).map((manifest): CatalogCategory => ({
  ...manifest,
  path: categoryPath(manifest.id),
  tools: manifest.tools.map((tool): CatalogTool => ({
    ...tool,
    id: `${manifest.id}/${tool.slug}`,
    category: manifest.id,
    path: toolPath(manifest.id, tool.slug),
    featured: tool.featured ?? false,
  })),
}));

export const toolCatalog: readonly CatalogTool[] = categoryCatalog.flatMap(
  ({ tools }) => tools,
);

export function getCategory(category: string) {
  return categoryCatalog.find(({ id }) => id === category);
}

export function getTool(category: string, slug: string) {
  const entry = getCategory(category);
  const tool = entry?.tools.find((item) => item.slug === slug);

  if (entry && tool) {
    return { category: entry, tool };
  }

  return undefined;
}

export function getToolById(id: string) {
  return toolCatalog.find((tool) => tool.id === id);
}

export function getTools({
  category,
  priority,
  availability,
  featured,
}: ToolCatalogFilters = {}): CatalogTool[] {
  return toolCatalog.filter(
    (tool) =>
      (category === undefined || tool.category === category) &&
      (priority === undefined || tool.priority === priority) &&
      (availability === undefined || tool.availability === availability) &&
      (featured === undefined || tool.featured === featured),
  );
}

function normalizeSearchText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function searchTools(
  query: string,
  filters: ToolCatalogFilters = {},
): CatalogTool[] {
  const terms = normalizeSearchText(query).trim().split(/\s+/).filter(Boolean);

  return getTools(filters).filter((tool) => {
    const searchableText = normalizeSearchText(
      [tool.name, tool.description, tool.slug, ...tool.keywords].join(" "),
    );

    return terms.every((term) => searchableText.includes(term));
  });
}

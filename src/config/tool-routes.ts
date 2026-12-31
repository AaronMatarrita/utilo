import { dataManifest } from "@/features/data/manifest";
import { developerManifest } from "@/features/developer/manifest";
import { documentsManifest } from "@/features/documents/manifest";
import { imagesManifest } from "@/features/images/manifest";
import { productivityManifest } from "@/features/productivity/manifest";
import { textManifest } from "@/features/text/manifest";
import type { CategoryId, CategoryManifest } from "@/types/tool-route";

const manifests = {
  text: textManifest,
  images: imagesManifest,
  developer: developerManifest,
  documents: documentsManifest,
  productivity: productivityManifest,
  data: dataManifest,
} satisfies { [Id in CategoryId]: CategoryManifest<Id> };

export const categoryManifests: readonly CategoryManifest[] =
  Object.values(manifests);

export function getCategory(category: string) {
  return categoryManifests.find((manifest) => manifest.id === category);
}

export function getTool(category: string, slug: string) {
  const manifest = getCategory(category);
  const tool = manifest?.tools.find((entry) => entry.slug === slug);

  if (manifest && tool) {
    return { category: manifest, tool };
  }

  return undefined;
}

export function getCategoryStaticParams() {
  return categoryManifests.map(({ id }) => ({ category: id }));
}

export function getToolStaticParams() {
  return categoryManifests.flatMap(({ id, tools }) =>
    tools.map(({ slug }) => ({ category: id, tool: slug })),
  );
}

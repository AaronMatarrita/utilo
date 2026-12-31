import type { CategoryManifest } from "@/types/tool-route";

export const documentsManifest = {
  id: "documents",
  name: "Documents",
  tools: [{ slug: "converter", name: "Document converter" }],
} as const satisfies CategoryManifest<"documents">;

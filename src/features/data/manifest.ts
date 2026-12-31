import type { CategoryManifest } from "@/types/tool-route";

export const dataManifest = {
  id: "data",
  name: "Data",
  tools: [
    { slug: "csv-to-json", name: "CSV to JSON converter" },
    { slug: "remove-duplicates", name: "Duplicate remover" },
  ],
} as const satisfies CategoryManifest<"data">;

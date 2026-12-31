import type { CategoryManifest } from "@/types/tool-catalog";

export const dataManifest = {
  id: "data",
  name: "Data",
  description:
    "Convert delimited data and clean repeated values while preserving structure.",
  icon: "database",
  tools: [
    {
      slug: "csv-to-json",
      name: "CSV to JSON converter",
      description:
        "Convert CSV data to JSON while preserving text values and handling quoted fields.",
      icon: "file-json",
      keywords: [
        "csv",
        "json",
        "spreadsheet",
        "delimiter",
        "headers",
        "quoted fields",
        "convert",
        "datos",
      ],
      priority: "P0",
      availability: "planned",
    },
    {
      slug: "remove-duplicates",
      name: "Duplicate remover",
      description:
        "Remove duplicate text lines or CSV rows while keeping the original order.",
      icon: "list-filter",
      keywords: [
        "duplicate",
        "unique",
        "deduplicate",
        "lines",
        "csv",
        "normalize",
        "case insensitive",
        "duplicados",
      ],
      priority: "P1",
      availability: "planned",
    },
  ],
} as const satisfies CategoryManifest<"data">;

import type { CategoryManifest } from "@/types/tool-catalog";

export const textManifest = {
  id: "text",
  name: "Text",
  description: "Count, compare and transform text for everyday writing tasks.",
  icon: "type",
  tools: [
    {
      slug: "word-counter",
      name: "Word counter",
      description:
        "Count words, characters, sentences and paragraphs, and estimate reading time.",
      icon: "text-cursor",
      keywords: [
        "word count",
        "characters",
        "sentences",
        "paragraphs",
        "reading time",
        "writing",
        "conteo",
      ],
      priority: "P0",
      availability: "available",
      featured: true,
    },
    {
      slug: "text-diff",
      name: "Text comparison",
      description: "Compare two texts and highlight additions and removals.",
      icon: "diff",
      keywords: [
        "diff",
        "compare",
        "changes",
        "additions",
        "deletions",
        "multiline",
        "comparar",
      ],
      priority: "P0",
      availability: "available",
    },
    {
      slug: "case-converter",
      name: "Case converter",
      description:
        "Convert text between uppercase, lowercase and common naming formats.",
      icon: "case-sensitive",
      keywords: [
        "uppercase",
        "lowercase",
        "capitalize",
        "camelCase",
        "PascalCase",
        "snake_case",
        "kebab-case",
        "mayúsculas",
      ],
      priority: "P0",
      availability: "planned",
    },
  ],
} as const satisfies CategoryManifest<"text">;

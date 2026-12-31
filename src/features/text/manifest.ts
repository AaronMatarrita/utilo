import type { CategoryManifest } from "@/types/tool-route";

export const textManifest = {
  id: "text",
  name: "Text",
  tools: [
    { slug: "word-counter", name: "Word counter" },
    { slug: "text-diff", name: "Text comparison" },
    { slug: "case-converter", name: "Case converter" },
  ],
} as const satisfies CategoryManifest<"text">;

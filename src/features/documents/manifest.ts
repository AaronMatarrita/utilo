import type { CategoryManifest } from "@/types/tool-catalog";

export const documentsManifest = {
  id: "documents",
  name: "Documents",
  description:
    "Prepare Markdown and plain-text documents for viewing or export.",
  icon: "file-text",
  tools: [
    {
      slug: "converter",
      name: "Document converter",
      description:
        "Preview Markdown and plain text, export Markdown as HTML or use browser PDF output.",
      icon: "file-code",
      keywords: [
        "markdown",
        "md",
        "txt",
        "plain text",
        "html",
        "pdf",
        "print",
        "convertir documentos",
      ],
      priority: "P1",
      availability: "planned",
    },
  ],
} as const satisfies CategoryManifest<"documents">;

import type { CategoryManifest } from "@/types/tool-catalog";

export const developerManifest = {
  id: "developer",
  name: "Developer",
  description:
    "Format data, create unique identifiers and encode text for development workflows.",
  icon: "code",
  tools: [
    {
      slug: "json-formatter",
      name: "JSON formatter",
      description:
        "Validate, format and minify JSON with configurable indentation.",
      icon: "braces",
      keywords: [
        "json",
        "format",
        "beautify",
        "pretty print",
        "validate",
        "indentation",
        "minify",
        "formatear",
      ],
      priority: "P0",
      availability: "planned",
      featured: true,
    },
    {
      slug: "uuid-generator",
      name: "UUID generator",
      description:
        "Generate random UUID v4 identifiers individually or in batches using Web Crypto.",
      icon: "fingerprint",
      keywords: [
        "uuid",
        "guid",
        "v4",
        "identifier",
        "random",
        "batch",
        "web crypto",
        "identificador",
      ],
      priority: "P1",
      availability: "planned",
    },
    {
      slug: "base64",
      name: "Base64 encoder and decoder",
      description:
        "Encode and decode Base64 text with UTF-8 support and input validation.",
      icon: "binary",
      keywords: [
        "base64",
        "encode",
        "decode",
        "utf-8",
        "unicode",
        "encoding",
        "codificar",
        "decodificar",
      ],
      priority: "P1",
      availability: "planned",
    },
  ],
} as const satisfies CategoryManifest<"developer">;

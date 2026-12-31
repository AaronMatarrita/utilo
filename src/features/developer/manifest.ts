import type { CategoryManifest } from "@/types/tool-route";

export const developerManifest = {
  id: "developer",
  name: "Developer",
  tools: [
    { slug: "json-formatter", name: "JSON formatter" },
    { slug: "uuid-generator", name: "UUID generator" },
    { slug: "base64", name: "Base64 encoder and decoder" },
  ],
} as const satisfies CategoryManifest<"developer">;

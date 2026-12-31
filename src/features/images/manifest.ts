import type { CategoryManifest } from "@/types/tool-route";

export const imagesManifest = {
  id: "images",
  name: "Images",
  tools: [
    { slug: "compress", name: "Image compressor" },
    { slug: "resize", name: "Image resizer" },
    { slug: "convert", name: "Image format converter" },
  ],
} as const satisfies CategoryManifest<"images">;

import type { CategoryManifest } from "@/types/tool-catalog";

export const imagesManifest = {
  id: "images",
  name: "Images",
  description: "Compress, resize and convert images directly in your browser.",
  icon: "image",
  tools: [
    {
      slug: "compress",
      name: "Image compressor",
      description:
        "Reduce JPG and WebP file sizes with adjustable quality and a size comparison.",
      icon: "image-down",
      keywords: [
        "compress",
        "optimize",
        "quality",
        "file size",
        "jpg",
        "jpeg",
        "webp",
        "comprimir",
      ],
      priority: "P0",
      availability: "planned",
      featured: true,
    },
    {
      slug: "resize",
      name: "Image resizer",
      description:
        "Change image dimensions in pixels and optionally preserve the aspect ratio.",
      icon: "maximize",
      keywords: [
        "resize",
        "dimensions",
        "width",
        "height",
        "pixels",
        "aspect ratio",
        "redimensionar",
      ],
      priority: "P0",
      availability: "planned",
    },
    {
      slug: "convert",
      name: "Image format converter",
      description:
        "Convert images between JPG, PNG and WebP with transparency and quality options.",
      icon: "repeat",
      keywords: [
        "format",
        "convert",
        "jpg",
        "jpeg",
        "png",
        "webp",
        "transparency",
        "convertir",
      ],
      priority: "P0",
      availability: "planned",
    },
  ],
} as const satisfies CategoryManifest<"images">;

import type { CategoryManifest } from "@/types/tool-route";

export const productivityManifest = {
  id: "productivity",
  name: "Productivity",
  tools: [
    { slug: "qr-generator", name: "QR code generator" },
    { slug: "password-generator", name: "Password generator" },
    { slug: "date-calculator", name: "Date calculator" },
  ],
} as const satisfies CategoryManifest<"productivity">;

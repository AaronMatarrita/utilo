import type { CategoryManifest } from "@/types/tool-catalog";

export const productivityManifest = {
  id: "productivity",
  name: "Productivity",
  description:
    "Create QR codes, generate passwords and calculate calendar dates.",
  icon: "layers",
  tools: [
    {
      slug: "qr-generator",
      name: "QR code generator",
      description:
        "Create customizable QR codes for text, links and Wi-Fi, and export them as PNG or SVG.",
      icon: "qr-code",
      keywords: [
        "qr code",
        "qrcode",
        "url",
        "link",
        "wi-fi",
        "wifi",
        "png",
        "svg",
        "scan",
        "código QR",
      ],
      priority: "P0",
      availability: "planned",
    },
    {
      slug: "password-generator",
      name: "Password generator",
      description:
        "Generate random passwords with configurable length and character groups using Web Crypto.",
      icon: "key",
      keywords: [
        "password",
        "random",
        "length",
        "symbols",
        "strength",
        "security",
        "web crypto",
        "contraseña",
      ],
      priority: "P0",
      availability: "planned",
    },
    {
      slug: "date-calculator",
      name: "Date calculator",
      description:
        "Calculate date differences or add and subtract days, weeks and months.",
      icon: "calendar-range",
      keywords: [
        "date",
        "calendar",
        "difference",
        "days",
        "weeks",
        "months",
        "leap year",
        "fechas",
      ],
      priority: "P1",
      availability: "planned",
    },
  ],
} as const satisfies CategoryManifest<"productivity">;

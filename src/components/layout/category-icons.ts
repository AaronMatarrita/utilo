import {
  CodeXml,
  Database,
  FileText,
  Image,
  Layers,
  Type,
  type LucideIcon,
} from "lucide-react";
import type { CategoryId } from "@/types/tool-route";

export const categoryIcons = {
  text: Type,
  images: Image,
  developer: CodeXml,
  documents: FileText,
  productivity: Layers,
  data: Database,
} satisfies Record<CategoryId, LucideIcon>;

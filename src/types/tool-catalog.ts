import type { CategoryId, ToolId, ToolRoute } from "@/types/tool-route";

export type CatalogIcon =
  | "type"
  | "image"
  | "code"
  | "file-text"
  | "layers"
  | "database"
  | "text-cursor"
  | "diff"
  | "case-sensitive"
  | "image-down"
  | "maximize"
  | "repeat"
  | "braces"
  | "fingerprint"
  | "binary"
  | "file-code"
  | "qr-code"
  | "key"
  | "calendar-range"
  | "file-json"
  | "list-filter";

export type ToolPriority = "P0" | "P1";
export type ToolAvailability = "planned" | "available";

export type ToolManifest = ToolRoute & {
  readonly description: string;
  readonly icon: CatalogIcon;
  readonly keywords: readonly string[];
  readonly priority: ToolPriority;
  readonly availability: ToolAvailability;
  readonly featured?: boolean;
};

export type CategoryManifest<Id extends CategoryId = CategoryId> = {
  readonly id: Id;
  readonly name: string;
  readonly description: string;
  readonly icon: CatalogIcon;
  readonly tools: readonly ToolManifest[];
};

export type CatalogTool = Omit<ToolManifest, "featured"> & {
  readonly id: ToolId;
  readonly category: CategoryId;
  readonly path: `/${ToolId}`;
  readonly featured: boolean;
};

export type CatalogCategory = Omit<CategoryManifest, "tools"> & {
  readonly path: `/${CategoryId}`;
  readonly tools: readonly CatalogTool[];
};

export type ToolCatalogFilters = {
  category?: CategoryId;
  priority?: ToolPriority;
  availability?: ToolAvailability;
  featured?: boolean;
};

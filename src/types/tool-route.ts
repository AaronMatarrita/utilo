export type CategoryId =
  "text" | "images" | "developer" | "documents" | "productivity" | "data";

export type ToolRoute = {
  readonly slug: string;
  readonly name: string;
};

export type CategoryManifest<Id extends CategoryId = CategoryId> = {
  readonly id: Id;
  readonly name: string;
  readonly tools: readonly ToolRoute[];
};

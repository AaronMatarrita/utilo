export type CategoryId =
  "text" | "images" | "developer" | "documents" | "productivity" | "data";

export type ToolRoute = {
  readonly slug: string;
  readonly name: string;
};

export type ToolId = `${CategoryId}/${string}`;

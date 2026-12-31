"use client";

import { Star } from "lucide-react";
import { useFavorites } from "@/components/favorites/favorites-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CatalogTool } from "@/types/tool-catalog";

export function FavoriteToggle({
  tool,
}: {
  tool: Pick<CatalogTool, "id" | "name">;
}) {
  const { ids, status, toggle } = useFavorites();
  const saved = ids.includes(tool.id);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      aria-label={`Favorite ${tool.name}`}
      aria-pressed={saved}
      title={saved ? "Remove from favorites" : "Add to favorites"}
      disabled={status === "loading"}
      onClick={() => toggle(tool.id)}
      className={cn(
        "shrink-0 text-muted-foreground",
        saved && "bg-accent text-primary hover:text-primary",
      )}
    >
      <Star
        aria-hidden="true"
        className={cn("size-5", saved && "fill-current")}
        strokeWidth={1.8}
      />
    </Button>
  );
}

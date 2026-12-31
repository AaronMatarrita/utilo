"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { ToolGrid } from "@/components/catalog/tool-grid";
import { useFavorites } from "@/components/favorites/favorites-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getTools } from "@/config/tools";

export function FavoriteTools({ overview = false }: { overview?: boolean }) {
  const { ids, status } = useFavorites();
  const tools = getTools().filter(({ id }) => ids.includes(id));

  if (overview && tools.length === 0) return null;

  return (
    <section aria-labelledby="favorite-tools-heading" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="favorite-tools-heading" className="text-section">
          {overview ? "Favorites" : "Saved tools"}
        </h2>
        {overview ? (
          <Button asChild variant="link">
            <Link href="/favorites">
              View all favorites <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        ) : (
          <p role="status" className="text-caption text-muted-foreground">
            {status === "loading"
              ? "Loading favorites…"
              : `${tools.length} ${tools.length === 1 ? "tool" : "tools"}`}
          </p>
        )}
      </div>
      {tools.length > 0 ? (
        <ToolGrid tools={overview ? tools.slice(0, 3) : tools} />
      ) : (
        status !== "loading" && (
          <Card className="border-dashed shadow-none">
            <CardContent className="flex flex-col items-center gap-3 px-5 py-8 text-center">
              <span className="flex size-12 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Star aria-hidden="true" className="size-6" strokeWidth={1.8} />
              </span>
              <h3 className="text-card-title">No favorites yet</h3>
              <p className="text-caption max-w-sm text-muted-foreground">
                Select the star on a tool to save it here for quick access.
              </p>
              <Button asChild variant="outline">
                <Link href="/">
                  Browse tools <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        )
      )}
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import { CategoryCard } from "@/components/catalog/category-card";
import { ToolGrid } from "@/components/catalog/tool-grid";
import { FavoriteTools } from "@/components/favorites/favorite-tools";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  categoryCatalog,
  getCategory,
  getTools,
  searchTools,
} from "@/config/tools";
import type { CategoryId } from "@/types/tool-route";

type CatalogExplorerProps = {
  category?: CategoryId;
};

export function CatalogExplorer({ category }: CatalogExplorerProps) {
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const isSearching = query.trim().length > 0;
  const categoryName = category ? getCategory(category)?.name : undefined;
  const tools = isSearching
    ? searchTools(query, { category })
    : getTools({ category });
  const countLabel = `${tools.length} ${tools.length === 1 ? "tool" : "tools"}`;
  const showOverview = !category && !isSearching;

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.repeat ||
        event.altKey ||
        event.shiftKey ||
        !(event.ctrlKey || event.metaKey) ||
        event.key.toLowerCase() !== "k" ||
        document.querySelector(
          '[role="dialog"][data-state="open"], [role="menu"][data-state="open"]',
        )
      ) {
        return;
      }

      event.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    }

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  function clearSearch() {
    setQuery("");
    searchRef.current?.focus();
  }

  return (
    <div className="space-y-8">
      <div
        role="search"
        aria-label={
          categoryName ? `Search ${categoryName} tools` : "Search tools"
        }
        className="relative"
      >
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
          strokeWidth={1.8}
        />
        <Input
          ref={searchRef}
          type="search"
          aria-label={
            categoryName ? `Find a tool in ${categoryName}` : "Find a tool"
          }
          aria-keyshortcuts="Control+k Meta+k"
          placeholder={
            categoryName
              ? `Search ${categoryName.toLowerCase()} tools…`
              : "Find a tool…"
          }
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && query) {
              event.preventDefault();
              clearSearch();
            }
          }}
          className="h-12 rounded-lg pr-14 pl-12 text-base md:text-base sm:pr-24 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Clear search query"
            className="absolute top-1/2 right-1 -translate-y-1/2 text-muted-foreground"
            onClick={clearSearch}
          >
            <X aria-hidden="true" strokeWidth={1.8} />
          </Button>
        ) : (
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 items-center gap-1 rounded-md border bg-muted px-2 py-1 text-label text-muted-foreground sm:inline-flex"
          >
            Ctrl K
          </kbd>
        )}
        <p role="status" aria-atomic="true" className="sr-only">
          {isSearching ? `${countLabel} found.` : ""}
        </p>
      </div>

      {showOverview ? (
        <>
          <FavoriteTools overview />
          <section aria-labelledby="featured-heading" className="space-y-4">
            <h2 id="featured-heading" className="text-section">
              Popular tools
            </h2>
            <ToolGrid tools={getTools({ featured: true })} />
          </section>
          <section aria-labelledby="categories-heading" className="space-y-4">
            <h2 id="categories-heading" className="text-section">
              Browse by category
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {categoryCatalog.map((item) => (
                <li className="min-w-0" key={item.id}>
                  <CategoryCard category={item} />
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <section aria-labelledby="results-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="results-heading" className="text-section">
              {isSearching ? "Search results" : "Tools"}
            </h2>
            <p className="text-caption text-muted-foreground">{countLabel}</p>
          </div>
          {tools.length > 0 ? (
            <ToolGrid tools={tools} />
          ) : (
            <Card className="border-dashed shadow-none">
              <CardContent className="flex flex-col items-center gap-3 px-5 py-8 text-center">
                <span className="flex size-12 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <SearchX
                    aria-hidden="true"
                    className="size-6"
                    strokeWidth={1.8}
                  />
                </span>
                <h3 className="text-card-title">No tools found</h3>
                <p className="text-caption max-w-sm text-muted-foreground">
                  {isSearching
                    ? "Try a different name or keyword."
                    : "Tools will appear here as they become available."}
                </p>
                {isSearching && (
                  <Button type="button" variant="outline" onClick={clearSearch}>
                    Clear search
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </section>
      )}
    </div>
  );
}

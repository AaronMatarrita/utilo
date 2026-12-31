import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { catalogIcons } from "@/components/catalog/catalog-icons";
import type { CatalogCategory } from "@/types/tool-catalog";

export function CategoryCard({ category }: { category: CatalogCategory }) {
  const Icon = catalogIcons[category.icon];
  const count = category.tools.length;

  return (
    <Link
      href={category.path}
      className="group flex h-full min-w-0 items-center gap-4 rounded-lg border bg-card p-4 text-card-foreground shadow-xs transition-colors hover:border-primary/40 hover:bg-accent/30"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
        <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1 space-y-0.5">
        <h3 className="text-card-title">{category.name}</h3>
        <p className="text-caption text-muted-foreground">
          {count} {count === 1 ? "tool" : "tools"}
        </p>
      </div>
      <ArrowRight
        aria-hidden="true"
        className="size-5 shrink-0 text-muted-foreground group-hover:text-primary"
        strokeWidth={1.8}
      />
    </Link>
  );
}

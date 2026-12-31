import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogExplorer } from "@/components/catalog/catalog-explorer";
import { catalogIcons } from "@/components/catalog/catalog-icons";
import { getCategoryStaticParams } from "@/config/tool-routes";
import { getCategory } from "@/config/tools";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategoryStaticParams();
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const manifest = getCategory(category);

  if (!manifest) notFound();

  return {
    title: `${manifest.name} | Utilo`,
    description: manifest.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const manifest = getCategory(category);

  if (!manifest) notFound();

  const Icon = catalogIcons[manifest.icon];

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground sm:size-14">
            <Icon aria-hidden="true" className="size-7" strokeWidth={1.8} />
          </span>
          <h1 className="text-page sm:text-display">{manifest.name}</h1>
        </div>
        <p className="text-body max-w-2xl text-muted-foreground">
          {manifest.description}
        </p>
      </div>
      <CatalogExplorer key={manifest.id} category={manifest.id} />
    </div>
  );
}

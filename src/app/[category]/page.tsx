import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoutePlaceholder } from "@/components/layout/route-placeholder";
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

  return (
    <RoutePlaceholder
      title={manifest.name}
      description={`${manifest.description} This category is currently in development.`}
      backHref="/"
      backLabel="Back to home"
    />
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoutePlaceholder } from "@/components/layout/route-placeholder";
import { getCategory, getCategoryStaticParams } from "@/config/tool-routes";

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

  return { title: `${manifest.name} | Utilo` };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const manifest = getCategory(category);

  if (!manifest) notFound();

  return (
    <RoutePlaceholder
      title={manifest.name}
      description="This category is currently in development."
      backHref="/"
      backLabel="Back to home"
    />
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoutePlaceholder } from "@/components/layout/route-placeholder";
import { FavoriteToggle } from "@/components/favorites/favorite-toggle";
import { getToolStaticParams } from "@/config/tool-routes";
import { getTool } from "@/config/tools";

type ToolPageProps = {
  params: Promise<{ category: string; tool: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getToolStaticParams();
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { category, tool } = await params;
  const route = getTool(category, tool);

  if (!route) notFound();

  return {
    title: `${route.tool.name} | Utilo`,
    description: route.tool.description,
    keywords: [...route.tool.keywords],
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { category, tool } = await params;
  const route = getTool(category, tool);

  if (!route) notFound();

  return (
    <RoutePlaceholder
      title={route.tool.name}
      description={`${route.tool.description} This tool is currently in development.`}
      backHref={route.category.path}
      backLabel={`Back to ${route.category.name}`}
      action={<FavoriteToggle tool={route.tool} />}
    />
  );
}

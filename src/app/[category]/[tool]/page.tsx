import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { RoutePlaceholder } from "@/components/layout/route-placeholder";
import { FavoriteToggle } from "@/components/favorites/favorite-toggle";
import { getToolStaticParams } from "@/config/tool-routes";
import { getTool } from "@/config/tools";
import { WordCounter } from "@/features/text/word-counter/word-counter";
import { TextComparison } from "@/features/text/text-diff/text-comparison";
import type { ToolId } from "@/types/tool-route";

const toolComponents: Partial<Record<ToolId, ComponentType>> = {
  "text/word-counter": WordCounter,
  "text/text-diff": TextComparison,
};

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

  const Tool = toolComponents[route.tool.id];
  if (Tool) {
    return (
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h1 className="text-page sm:text-display">{route.tool.name}</h1>
            <FavoriteToggle tool={route.tool} />
          </div>
          <p className="text-body max-w-2xl text-muted-foreground">
            {route.tool.description}
          </p>
        </div>
        <Tool />
      </div>
    );
  }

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

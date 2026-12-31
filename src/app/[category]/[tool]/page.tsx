import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoutePlaceholder } from "@/components/layout/route-placeholder";
import { getTool, getToolStaticParams } from "@/config/tool-routes";
import { categoryPath } from "@/lib/routes";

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

  return { title: `${route.tool.name} | Utilo` };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { category, tool } = await params;
  const route = getTool(category, tool);

  if (!route) notFound();

  return (
    <RoutePlaceholder
      title={route.tool.name}
      description="This tool is currently in development."
      backHref={categoryPath(route.category.id)}
      backLabel={`Back to ${route.category.name}`}
    />
  );
}

import { ToolCard } from "@/components/catalog/tool-card";
import type { CatalogTool } from "@/types/tool-catalog";

export function ToolGrid({ tools }: { tools: readonly CatalogTool[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {tools.map((tool) => (
        <li key={tool.id} className="min-w-0">
          <ToolCard tool={tool} />
        </li>
      ))}
    </ul>
  );
}

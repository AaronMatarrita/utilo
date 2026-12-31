import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { catalogIcons } from "@/components/catalog/catalog-icons";
import { FavoriteToggle } from "@/components/favorites/favorite-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { CatalogTool } from "@/types/tool-catalog";

export function ToolCard({ tool }: { tool: CatalogTool }) {
  const Icon = catalogIcons[tool.icon];
  const available = tool.availability === "available";
  const action = available ? "Open tool" : "View tool";

  return (
    <Card className="h-full gap-4 p-5 transition-colors hover:border-primary/40">
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
          <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
        </span>
        {!available && (
          <Badge variant="secondary" className="text-muted-foreground">
            Coming soon
          </Badge>
        )}
      </div>
      <CardContent className="flex-1 space-y-2 p-0">
        <h3 className="text-card-title">{tool.name}</h3>
        <p className="text-caption text-muted-foreground">{tool.description}</p>
      </CardContent>
      <CardFooter className="p-0">
        <Button asChild>
          <Link href={tool.path} aria-label={`${action}: ${tool.name}`}>
            {action} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <div className="ml-auto">
          <FavoriteToggle tool={tool} />
        </div>
      </CardFooter>
    </Card>
  );
}

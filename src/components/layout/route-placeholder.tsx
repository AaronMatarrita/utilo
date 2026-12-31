import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type RoutePlaceholderProps = {
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
  action?: ReactNode;
};

export function RoutePlaceholder({
  title,
  description,
  backHref,
  backLabel,
  action,
}: RoutePlaceholderProps) {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <h1 className="text-page sm:text-display">{title}</h1>
          {action}
        </div>
        <p className="text-body max-w-lg text-muted-foreground">
          {description}
        </p>
      </div>
      <Button asChild variant="outline">
        <Link href={backHref}>
          <ArrowLeft aria-hidden="true" /> {backLabel}
        </Link>
      </Button>
    </section>
  );
}

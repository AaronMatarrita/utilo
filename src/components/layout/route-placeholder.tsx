import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type RoutePlaceholderProps = {
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
};

export function RoutePlaceholder({
  title,
  description,
  backHref,
  backLabel,
}: RoutePlaceholderProps) {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-page sm:text-display">{title}</h1>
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

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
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
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-6 sm:px-10">
      <header className="flex items-center justify-between border-b py-5">
        <Link href="/" className="text-section tracking-tight">
          Utilo
        </Link>
        <ThemeToggle />
      </header>
      <main className="flex flex-1 flex-col justify-center gap-6 py-16 sm:py-24">
        <h1 className="text-page sm:text-display">{title}</h1>
        <p className="text-body max-w-lg text-muted-foreground">
          {description}
        </p>
        <div>
          <Button asChild variant="outline">
            <Link href={backHref}>
              <ArrowLeft aria-hidden="true" /> {backLabel}
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-6 sm:px-10">
      <header className="flex items-center justify-between border-b py-5">
        <Link href="/" className="text-section tracking-tight">
          Utilo
        </Link>
        <ThemeToggle />
      </header>
      <main className="flex flex-1 flex-col justify-center gap-6 py-16 sm:py-24">
        <h1 className="text-page max-w-2xl sm:text-display">
          Everyday Digital Tools
        </h1>
        <p className="text-body max-w-lg text-muted-foreground">
          A privacy-first toolkit for text, images, development, documents,
          productivity and data. Currently in development.
        </p>
        <div>
          <Button asChild>
            <Link href="/design-system">
              Preview the design system <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </main>
      <footer className="flex items-center gap-2 border-t py-5 text-caption text-muted-foreground">
        <ShieldCheck aria-hidden="true" className="size-5 text-primary" />
        Processed on your device
      </footer>
    </div>
  );
}

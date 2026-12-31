import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-page sm:text-display">Everyday Digital Tools</h1>
        <p className="text-body max-w-2xl text-muted-foreground">
          A privacy-first toolkit for text, images, development, documents,
          productivity and data. Currently in development.
        </p>
      </div>
      <Button asChild>
        <Link href="/design-system">
          Preview the design system <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </section>
  );
}

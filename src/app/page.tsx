import Link from "next/link";
import { CatalogExplorer } from "@/components/catalog/catalog-explorer";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-page sm:text-display">Everyday digital tools.</h1>
        <p className="text-body max-w-2xl text-muted-foreground">
          Simple tools for the tasks you do every day.
        </p>
      </div>
      <CatalogExplorer />
      <footer className="border-t py-4">
        <Link
          href="/design-system"
          className="text-caption text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Design system
        </Link>
      </footer>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CodeXml,
  Database,
  FileText,
  Image,
  Layers,
  ShieldCheck,
  Type,
} from "lucide-react";
import { ComponentExamples } from "@/components/design-system/component-examples";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Design system | Utilo",
};

const colors = [
  { name: "Canvas", token: "background", className: "bg-background" },
  { name: "Surface", token: "card", className: "bg-card" },
  { name: "Primary", token: "primary", className: "bg-primary" },
  { name: "Accent", token: "accent", className: "bg-accent" },
  { name: "Muted", token: "muted", className: "bg-muted" },
  { name: "Destructive", token: "destructive", className: "bg-destructive" },
];

const categories = [
  { name: "Text", icon: Type },
  { name: "Images", icon: Image },
  { name: "Developer", icon: CodeXml },
  { name: "Documents", icon: FileText },
  { name: "Productivity", icon: Layers },
  { name: "Data", icon: Database },
];

export default function DesignSystem() {
  return (
    <div className="mx-auto min-h-dvh max-w-7xl px-5 sm:px-8 lg:px-12">
      <header className="flex items-center justify-between gap-4 border-b py-5">
        <Button asChild variant="ghost" className="-ml-3 gap-2">
          <Link href="/">
            <ArrowLeft aria-hidden="true" />
            <span className="text-card-title">Utilo</span>
          </Link>
        </Button>
        <ThemeToggle />
      </header>

      <main className="space-y-12 py-10 sm:py-14">
        <div className="space-y-3">
          <h1 className="text-page sm:text-display">Design system</h1>
          <p className="text-body max-w-2xl text-muted-foreground">
            Explore the colors, typography and interactive components that form
            the foundation of Utilo. Switch themes to see how they adapt.
          </p>
        </div>

        <section aria-labelledby="foundations-heading" className="space-y-4">
          <h2 id="foundations-heading" className="text-section">
            Foundations
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Color palette</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {colors.map((color) => (
                    <div key={color.token} className="min-w-0 space-y-2">
                      <div
                        aria-hidden="true"
                        className={`h-16 rounded-md border ${color.className}`}
                      />
                      <dt className="text-caption font-medium">{color.name}</dt>
                      <dd className="text-label font-mono text-muted-foreground">
                        {color.token}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Typography</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <p className="text-label text-muted-foreground">
                    Instrument Sans
                  </p>
                  <p className="text-page">Everyday digital tools.</p>
                  <p className="text-body text-muted-foreground">
                    Simple tools for the tasks you do every day.
                  </p>
                </div>
                <div className="space-y-2 border-t pt-5">
                  <p className="text-label text-muted-foreground">
                    IBM Plex Mono
                  </p>
                  <pre className="text-code overflow-x-auto rounded-md bg-muted p-4">
                    {`{\n  "status": "ready",\n  "processing": "local"\n}`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section aria-labelledby="components-heading" className="space-y-4">
          <h2 id="components-heading" className="text-section">
            Components
          </h2>
          <ComponentExamples />
        </section>

        <section aria-labelledby="icons-heading" className="space-y-4">
          <h2 id="icons-heading" className="text-section">
            Iconography
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="flex items-center gap-4 rounded-lg border bg-card p-4"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                  <Icon
                    aria-hidden="true"
                    className="size-6"
                    strokeWidth={1.8}
                  />
                </span>
                <span className="text-body font-medium">{name}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="flex items-center gap-2 border-t py-5 text-caption text-muted-foreground">
        <ShieldCheck aria-hidden="true" className="size-5 text-primary" />
        Processed on your device
      </footer>
    </div>
  );
}

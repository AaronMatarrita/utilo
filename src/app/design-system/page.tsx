import type { Metadata } from "next";
import { ComponentExamples } from "@/components/design-system/component-examples";
import { ToolWorkspaceExample } from "@/components/design-system/tool-workspace-example";
import { catalogIcons } from "@/components/catalog/catalog-icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { categoryCatalog } from "@/config/tools";

export const metadata: Metadata = {
  title: "Design system | Utilo",
};

const colors = [
  {
    name: "Canvas",
    token: "background",
    className: "bg-background text-foreground",
  },
  { name: "Surface", token: "card", className: "bg-card text-card-foreground" },
  {
    name: "Primary",
    token: "primary",
    className: "bg-primary text-primary-foreground",
  },
  {
    name: "Primary hover",
    token: "primary-hover",
    className: "bg-primary-hover text-primary-foreground",
  },
  {
    name: "Secondary",
    token: "secondary",
    className: "bg-secondary text-secondary-foreground",
  },
  {
    name: "Accent",
    token: "accent",
    className: "bg-accent text-accent-foreground",
  },
  {
    name: "Muted",
    token: "muted",
    className: "bg-muted text-muted-foreground",
  },
  {
    name: "Success",
    token: "success",
    className: "bg-success text-success-foreground",
  },
  {
    name: "Information",
    token: "info",
    className: "bg-info text-info-foreground",
  },
  {
    name: "Warning",
    token: "warning",
    className: "bg-warning text-warning-foreground",
  },
  {
    name: "Error",
    token: "destructive-muted",
    className: "bg-destructive-muted text-destructive-muted-foreground",
  },
  {
    name: "Disabled",
    token: "disabled",
    className: "bg-disabled text-disabled-foreground",
  },
];

export default function DesignSystem() {
  return (
    <div className="space-y-8">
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
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Color palette</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
                {colors.map((color) => (
                  <div
                    key={color.token}
                    className="min-w-0 overflow-hidden rounded-md border"
                  >
                    <div
                      aria-hidden="true"
                      className={`flex h-14 items-center px-3 font-heading text-section ${color.className}`}
                    >
                      Aa
                    </div>
                    <div className="space-y-1 border-t px-3 py-2">
                      <dt className="text-caption font-medium">{color.name}</dt>
                      <dd className="text-label font-mono wrap-anywhere text-muted-foreground">
                        {color.token}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Typography</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3 md:divide-x">
              <div className="min-w-0 space-y-2 md:pr-4">
                <p className="text-label text-muted-foreground">
                  DM Sans · Headings
                </p>
                <p className="font-heading text-page">
                  Everyday digital tools.
                </p>
                <p className="font-heading text-card-title">
                  Find your next tool
                </p>
              </div>
              <div className="min-w-0 space-y-2 md:pr-4">
                <p className="text-label text-muted-foreground">
                  Geist · Interface
                </p>
                <p className="text-body font-medium">
                  Simple tools for everyday tasks.
                </p>
                <p className="text-body text-muted-foreground">
                  Process inputs, review results and copy your output.
                </p>
              </div>
              <div className="min-w-0 space-y-2">
                <p className="text-label text-muted-foreground">
                  Geist Mono · Technical content
                </p>
                <pre className="text-code overflow-x-auto rounded-md border bg-muted p-3">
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

      <section aria-labelledby="tool-workspace-heading" className="space-y-4">
        <h2 id="tool-workspace-heading" className="text-section">
          Tool workspace
        </h2>
        <ToolWorkspaceExample />
      </section>

      <section aria-labelledby="icons-heading" className="space-y-4">
        <h2 id="icons-heading" className="text-section">
          Iconography
        </h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categoryCatalog.map(({ id, name, icon }) => {
            const Icon = catalogIcons[icon];
            return (
              <li
                key={id}
                className="flex items-center gap-3 rounded-lg border bg-card p-3"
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
            );
          })}
        </ul>
      </section>
    </div>
  );
}

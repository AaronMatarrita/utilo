import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DesignSystem from "../src/app/design-system/page";
import { FavoritesProvider } from "../src/components/favorites/favorites-provider";
import { ApplicationShell } from "../src/components/layout/application-shell";
import { TooltipProvider } from "../src/components/ui/tooltip";
import { Button } from "../src/components/ui/button";
import { Input } from "../src/components/ui/input";

describe("Design system", () => {
  it("renders the design preview and labeled controls", () => {
    const html = renderToStaticMarkup(
      <TooltipProvider>
        <FavoritesProvider>
          <ApplicationShell>
            <DesignSystem />
          </ApplicationShell>
        </FavoritesProvider>
      </TooltipProvider>,
    );
    expect(html).toContain("Design system");
    expect(html).toContain("Change theme");
    expect(html).toContain('for="example-text"');
    expect(html).toContain('aria-describedby="example-text-hint"');
    expect(html).toContain("Iconography");
    expect(html).toContain("Tool workspace");
    expect(html).toContain("Sample file");
    expect(html).toContain("Output preview");
    expect(html).toContain("DM Sans");
    expect(html).toContain("Geist Mono");
    expect(html).toContain('data-variant="success"');
    expect(html).toContain('data-variant="warning"');
    expect(html).toContain('data-variant="info"');
  });

  it("preserves disabled button and input validation attributes", () => {
    const button = renderToStaticMarkup(<Button disabled>Copy</Button>);
    expect(button).toContain('disabled=""');
    expect(button).toContain("bg-primary");

    const input = renderToStaticMarkup(
      <Input aria-invalid="true" aria-describedby="error" />,
    );
    expect(input).toContain('aria-invalid="true"');
    expect(input).toContain('aria-describedby="error"');
  });
});

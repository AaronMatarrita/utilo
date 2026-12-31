import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "../src/app/page";

describe("Foundation landing page", () => {
  it("identifies the product and its development status", () => {
    const html = renderToStaticMarkup(<Home />);
    expect(html).toContain("Everyday Digital Tools");
    expect(html).toContain("Currently in development.");
  });
});

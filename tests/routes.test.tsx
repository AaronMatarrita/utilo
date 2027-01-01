import { renderToStaticMarkup } from "react-dom/server";
import { FavoritesProvider } from "../src/components/favorites/favorites-provider";
import { describe, expect, it } from "vitest";
import CategoryPage, {
  dynamicParams as categoryDynamicParams,
  generateMetadata as categoryMetadata,
  generateStaticParams as categoryParams,
} from "../src/app/[category]/page";
import ToolPage, {
  dynamicParams as toolDynamicParams,
  generateMetadata as toolMetadata,
  generateStaticParams as toolParams,
} from "../src/app/[category]/[tool]/page";
import { getCategory, getTool } from "../src/config/tools";
import { categoryPath, toolPath } from "../src/lib/routes";

describe("Static route registrations", () => {
  it("generates the six planned category paths", () => {
    expect(categoryDynamicParams).toBe(false);
    expect(
      categoryParams().map(({ category }) => categoryPath(category)),
    ).toEqual([
      "/text",
      "/images",
      "/developer",
      "/documents",
      "/productivity",
      "/data",
    ]);
  });

  it("generates all fifteen unique planned tool paths", () => {
    const params = toolParams();
    const paths = params.map(({ category, tool }) => toolPath(category, tool));

    expect(toolDynamicParams).toBe(false);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toEqual([
      "/text/word-counter",
      "/text/text-diff",
      "/text/case-converter",
      "/images/compress",
      "/images/resize",
      "/images/convert",
      "/developer/json-formatter",
      "/developer/uuid-generator",
      "/developer/base64",
      "/documents/converter",
      "/productivity/qr-generator",
      "/productivity/password-generator",
      "/productivity/date-calculator",
      "/data/csv-to-json",
      "/data/remove-duplicates",
    ]);

    for (const { category, tool } of params) {
      expect(getTool(category, tool)?.tool.slug).toBe(tool);
    }
  });

  it("does not resolve unknown categories or mismatched tool slugs", () => {
    expect(getCategory("unknown")).toBeUndefined();
    expect(getCategory("constructor")).toBeUndefined();
    expect(getCategory("design-system")).toBeUndefined();
    expect(getTool("text", "json-formatter")).toBeUndefined();
    expect(getTool("unknown", "compress")).toBeUndefined();
    expect(getTool("images", "unknown")).toBeUndefined();
  });

  it("renders category catalog pages and tool placeholders with valid links", async () => {
    const categoryProps = { params: Promise.resolve({ category: "images" }) };
    const toolProps = {
      params: Promise.resolve({ category: "images", tool: "compress" }),
    };
    const categoryHtml = renderToStaticMarkup(
      <FavoritesProvider>
        {await CategoryPage(categoryProps)}
      </FavoritesProvider>,
    );
    const toolHtml = renderToStaticMarkup(
      <FavoritesProvider>{await ToolPage(toolProps)}</FavoritesProvider>,
    );

    expect(categoryHtml).toContain(">Images</h1>");
    expect(categoryHtml).toContain('aria-label="Find a tool in Images"');
    expect(categoryHtml).toContain('href="/images/compress"');
    expect(categoryHtml).toContain('href="/images/resize"');
    expect(categoryHtml).toContain('href="/images/convert"');
    expect(categoryHtml).not.toContain('href="/developer/json-formatter"');
    expect(toolHtml).toContain("Image compressor");
    expect(toolHtml).toContain('aria-label="Favorite Image compressor"');
    expect(toolHtml).toContain('href="/images"');
    await expect(categoryMetadata(categoryProps)).resolves.toEqual({
      title: "Images | Utilo",
      description:
        "Compress, resize and convert images directly in your browser.",
    });
    const metadata = await toolMetadata(toolProps);
    expect(metadata).toMatchObject({
      title: "Image compressor | Utilo",
      description:
        "Reduce JPG and WebP file sizes with adjustable quality and a size comparison.",
    });
    expect(metadata.keywords).toContain("compress");
  });

  it("rejects unregistered route parameters", async () => {
    await expect(
      CategoryPage({ params: Promise.resolve({ category: "unknown" }) }),
    ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    await expect(
      ToolPage({
        params: Promise.resolve({ category: "data", tool: "word-counter" }),
      }),
    ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });

  it("renders the available word counter instead of its development page", async () => {
    const html = renderToStaticMarkup(
      <FavoritesProvider>
        {await ToolPage({
          params: Promise.resolve({ category: "text", tool: "word-counter" }),
        })}
      </FavoritesProvider>,
    );
    expect(getTool("text", "word-counter")?.tool.availability).toBe(
      "available",
    );
    expect(html).toContain("Your text");
    expect(html).toContain("Characters without spaces");
    expect(html).toContain("Reading time");
    expect(html).toContain('aria-label="Favorite Word counter"');
    expect(html).not.toContain("currently in development");
  });

  it("renders the available text comparison with both inputs", async () => {
    const html = renderToStaticMarkup(
      <FavoritesProvider>
        {await ToolPage({
          params: Promise.resolve({ category: "text", tool: "text-diff" }),
        })}
      </FavoritesProvider>,
    );
    expect(getTool("text", "text-diff")?.tool.availability).toBe("available");
    expect(html).toContain("Original text");
    expect(html).toContain("Modified text");
    expect(html).toContain("Compare texts");
    expect(html).toContain('aria-label="Favorite Text comparison"');
    expect(html).not.toContain("currently in development");
  });
});

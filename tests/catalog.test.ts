import { describe, expect, it } from "vitest";
import { catalogIcons } from "../src/components/catalog/catalog-icons";
import {
  categoryCatalog,
  getCategory,
  getTool,
  getToolById,
  getTools,
  searchTools,
  toolCatalog,
} from "../src/config/tools";
import {
  getCategoryStaticParams,
  getToolStaticParams,
} from "../src/config/tool-routes";
import { categoryPath, toolPath } from "../src/lib/routes";

describe("Typed tool catalog", () => {
  it("registers all six categories and fifteen tool definitions", () => {
    expect(categoryCatalog.map(({ id, tools }) => [id, tools.length])).toEqual([
      ["text", 3],
      ["images", 3],
      ["developer", 3],
      ["documents", 1],
      ["productivity", 3],
      ["data", 2],
    ]);
    expect(toolCatalog).toHaveLength(15);
    expect(new Set(toolCatalog.map(({ id }) => id)).size).toBe(15);
    expect(new Set(toolCatalog.map(({ path }) => path)).size).toBe(15);
  });

  it("provides complete metadata, valid icons and stable routes", () => {
    for (const category of categoryCatalog) {
      expect(category.description.trim()).not.toBe("");
      expect(category.path).toBe(categoryPath(category.id));
      expect(catalogIcons[category.icon]).toBeDefined();
      expect(getCategory(category.id)).toBe(category);

      for (const tool of category.tools) {
        expect(tool.description.trim()).not.toBe("");
        expect(tool.name.trim()).not.toBe("");
        expect(tool.keywords.length).toBeGreaterThan(0);
        expect(tool.keywords.every((keyword) => keyword.trim())).toBe(true);
        expect(catalogIcons[tool.icon]).toBeDefined();
        expect(tool.category).toBe(category.id);
        expect(tool.id).toBe(`${category.id}/${tool.slug}`);
        expect(tool.path).toBe(toolPath(category.id, tool.slug));
        expect(getToolById(tool.id)).toBe(tool);
        expect(getTool(category.id, tool.slug)?.tool).toBe(tool);
      }
    }

    expect(getToolById("text/json-formatter")).toBeUndefined();
    expect(getToolById("unknown")).toBeUndefined();
  });

  it("derives static route parameters from the catalog without gaps", () => {
    expect(
      getCategoryStaticParams().map(({ category }) => categoryPath(category)),
    ).toEqual(categoryCatalog.map(({ path }) => path));
    expect(
      getToolStaticParams().map(({ category, tool }) =>
        toolPath(category, tool),
      ),
    ).toEqual(toolCatalog.map(({ path }) => path));
  });

  it("filters by priority, category, availability and featured selection", () => {
    expect(getTools({ priority: "P0" })).toHaveLength(10);
    expect(getTools({ priority: "P1" })).toHaveLength(5);
    expect(getTools({ category: "images", priority: "P0" })).toHaveLength(3);
    expect(getTools({ category: "images", priority: "P1" })).toEqual([]);
    expect(getTools({ availability: "planned" })).toEqual(
      toolCatalog.filter((tool) => tool.availability === "planned"),
    );
    expect(getTools({ availability: "available" })).toEqual(
      toolCatalog.filter((tool) => tool.availability === "available"),
    );
    expect(getTools({ featured: true }).map(({ id }) => id)).toEqual([
      "text/word-counter",
      "images/compress",
      "developer/json-formatter",
    ]);
    expect(getTools({ featured: false })).toHaveLength(12);
  });

  it("searches names, descriptions and keywords without case or accent sensitivity", () => {
    expect(searchTools("  JSON FORMATTER  ").map(({ id }) => id)).toEqual([
      "developer/json-formatter",
    ]);
    expect(searchTools("reading time").map(({ id }) => id)).toContain(
      "text/word-counter",
    );
    expect(searchTools("indentation").map(({ id }) => id)).toContain(
      "developer/json-formatter",
    );
    expect(searchTools("mayusculas").map(({ id }) => id)).toContain(
      "text/case-converter",
    );
    expect(searchTools("contrasena").map(({ id }) => id)).toContain(
      "productivity/password-generator",
    );
    expect(
      searchTools("webp", { category: "images" }).map(({ id }) => id),
    ).toEqual(["images/compress", "images/convert"]);
    expect(
      searchTools("CSV text", { priority: "P1" }).map(({ id }) => id),
    ).toEqual(["data/remove-duplicates"]);
    expect(searchTools("unknown-tool-query")).toEqual([]);
    expect(searchTools("   ", { category: "text" })).toEqual(
      getTools({ category: "text" }),
    );
  });
});

import { describe, expect, it } from "vitest";
import robots from "../src/app/robots";

describe("Foundation indexing policy", () => {
  it("discourages crawling before the public release", () => {
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });
});

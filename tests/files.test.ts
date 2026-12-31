import { describe, expect, it } from "vitest";
import { formatFileSize, validateToolFile } from "../src/lib/browser/files";

describe("Tool files", () => {
  it("formats byte units", () => {
    expect(formatFileSize(0)).toBe("0 B");
    expect(formatFileSize(1023)).toBe("1023 B");
    expect(formatFileSize(1024)).toBe("1 KiB");
    expect(formatFileSize(1536)).toBe("1.5 KiB");
    expect(formatFileSize(1024 ** 2)).toBe("1 MiB");
  });

  it("accepts matching extensions, MIME types and wildcards", () => {
    const file = new File(["abc"], "sample.TXT", { type: "text/plain" });
    expect(validateToolFile(file, { accept: ".txt", maxBytes: 3 })).toBeNull();
    expect(
      validateToolFile(file, { accept: "application/json, text/plain" }),
    ).toBeNull();
    expect(validateToolFile(file, { accept: "text/*" })).toBeNull();
    expect(validateToolFile(file, { accept: ".pdf" })).toMatch(
      /supported format/,
    );
    expect(validateToolFile(file, { maxBytes: 2 })).toMatch(/2 B/);
  });
});

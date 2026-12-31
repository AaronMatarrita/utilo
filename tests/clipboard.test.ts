import { afterEach, describe, expect, it, vi } from "vitest";
import { copyText } from "../src/lib/browser/clipboard";

describe("Browser clipboard adapter", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("copies the supplied text to the browser clipboard", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });

    await copyText("Utilo");

    expect(writeText).toHaveBeenCalledExactlyOnceWith("Utilo");
  });

  it("rejects when the Clipboard API is unavailable", async () => {
    vi.stubGlobal("navigator", undefined);
    await expect(copyText("Utilo")).rejects.toThrow(
      "Clipboard API is unavailable",
    );

    vi.stubGlobal("navigator", {});
    await expect(copyText("Utilo")).rejects.toThrow(
      "Clipboard API is unavailable",
    );
  });

  it("preserves clipboard permission failures for the caller", async () => {
    const error = new Error("Clipboard permission denied");
    vi.stubGlobal("navigator", {
      clipboard: { writeText: vi.fn().mockRejectedValue(error) },
    });

    await expect(copyText("Utilo")).rejects.toBe(error);
  });
});

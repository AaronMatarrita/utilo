import { applyPatch } from "diff";
import { describe, expect, it } from "vitest";
import { compareText } from "../src/features/text/text-diff/compare-text";

describe("Text comparison processing", () => {
  it("identifies additions and removals within a sentence", () => {
    const result = compareText("Hello old world.", "Hello new world.")!;
    expect(result.changes).toEqual([
      { kind: "unchanged", text: "Hello " },
      { kind: "removed", text: "old" },
      { kind: "added", text: "new" },
      { kind: "unchanged", text: " world." },
    ]);
    expect(result.additions).toBe(1);
    expect(result.removals).toBe(1);
    expect(applyPatch("Hello old world.", result.patch)).toBe(
      "Hello new world.",
    );
  });

  it("handles identical text and both empty inputs", () => {
    expect(compareText("", "")).toMatchObject({
      changes: [],
      additions: 0,
      removals: 0,
    });
    expect(compareText("same\ntext", "same\ntext")).toMatchObject({
      changes: [{ kind: "unchanged", text: "same\ntext" }],
      additions: 0,
      removals: 0,
    });
  });

  it("handles one empty side in either direction", () => {
    const added = compareText("", "Hello\nworld")!;
    expect(added.changes).toEqual([{ kind: "added", text: "Hello\nworld" }]);
    expect(applyPatch("", added.patch)).toBe("Hello\nworld");
    const removed = compareText("Hello\nworld", "")!;
    expect(removed.changes).toEqual([
      { kind: "removed", text: "Hello\nworld" },
    ]);
    expect(applyPatch("Hello\nworld", removed.patch)).toBe("");
  });

  it.each([
    ["Café\nold line\nfin", "Café\nnew line\nextra\nfin"],
    ["a  b\n", "a\tb\n\n"],
    ["First\r\nLast\r\n", "First\r\nLast!\r\n"],
    ["Hola 👩‍💻", "Hola 🌍"],
  ])(
    "preserves both inputs and produces an applicable patch for %j and %j",
    (original, modified) => {
      const result = compareText(original, modified)!;
      const originalText = result.changes
        .filter(({ kind }) => kind !== "added")
        .map(({ text }) => text)
        .join("");
      const modifiedText = result.changes
        .filter(({ kind }) => kind !== "removed")
        .map(({ text }) => text)
        .join("");
      expect(originalText).toBe(original);
      expect(modifiedText).toBe(modified);
      expect(applyPatch(original, result.patch)).toBe(modified);
    },
  );
});

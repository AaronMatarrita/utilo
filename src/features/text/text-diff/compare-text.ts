import { createTwoFilesPatch, diffWordsWithSpace } from "diff";

export type TextChange = {
  kind: "unchanged" | "added" | "removed";
  text: string;
};

export type TextComparison = {
  changes: TextChange[];
  additions: number;
  removals: number;
  patch: string;
};

// Bound costly comparisons so very different documents do not lock the UI.
const comparisonTimeout = 350;

export function compareText(
  original: string,
  modified: string,
): TextComparison | null {
  const diff = diffWordsWithSpace(original, modified, {
    timeout: comparisonTimeout,
  });
  if (!diff) return null;

  const changes = diff
    .filter(({ value }) => value.length > 0)
    .map(({ value, added, removed }): TextChange => ({
      kind: added ? "added" : removed ? "removed" : "unchanged",
      text: value,
    }));

  const patch = createTwoFilesPatch(
    "original.txt",
    "modified.txt",
    original,
    modified,
    undefined,
    undefined,
    { timeout: comparisonTimeout },
  );
  if (patch === undefined) return null;

  return {
    changes,
    additions: changes.filter(({ kind }) => kind === "added").length,
    removals: changes.filter(({ kind }) => kind === "removed").length,
    patch,
  };
}

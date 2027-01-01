import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  new URL("../src/app/globals.css", import.meta.url),
  "utf8",
);

function readTokens(selector: string) {
  const block =
    css.match(new RegExp(`${selector}\\s*\\{([^}]+)\\}`))?.[1] ?? "";
  return Object.fromEntries(
    Array.from(
      block.matchAll(/--([\w-]+):\s*([^;]+);/g),
      ([, token, value]) => [token, value.trim()],
    ),
  );
}

function resolveColor(tokens: Record<string, string>, name: string): string {
  const value = tokens[name];
  const reference = value?.match(/^var\(--([\w-]+)\)$/)?.[1];
  if (reference) return resolveColor(tokens, reference);
  if (!value || !/^#[\da-f]{6}$/i.test(value))
    throw new Error(`Missing hex color for ${name}`);
  return value;
}

function luminance(hex: string) {
  const channels = [1, 3, 5].map((offset) => {
    const channel = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(first: string, second: string) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const light = readTokens(":root");
const dark = { ...light, ...readTokens("\\.dark") };

const textPairs = [
  ["foreground", "background"],
  ["card-foreground", "card"],
  ["popover-foreground", "popover"],
  ["sidebar-foreground", "sidebar"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["muted-foreground", "muted"],
  ["muted-foreground", "sidebar"],
  ["primary-foreground", "primary"],
  ["primary-foreground", "primary-hover"],
  ["primary", "background"],
  ["primary", "accent"],
  ["secondary-foreground", "secondary"],
  ["accent-foreground", "accent"],
  ["destructive-foreground", "destructive"],
  ["destructive", "card"],
  ["destructive-muted-foreground", "destructive-muted"],
  ["success-foreground", "success"],
  ["success-foreground", "card"],
  ["success-foreground", "sidebar"],
  ["warning-foreground", "warning"],
  ["info-foreground", "info"],
  ["disabled-foreground", "disabled"],
];

const interactivePairs = [
  ["input", "background"],
  ["input", "card"],
  ["input", "popover"],
  ["ring", "background"],
  ["ring", "card"],
  ["ring", "sidebar"],
  ["foreground", "input"],
];

describe.each([
  ["light", light],
  ["dark", dark],
] as const)("%s design theme", (_name, tokens) => {
  it.each(textPairs)(
    "maintains text contrast for %s on %s",
    (foreground, background) => {
      expect(
        contrast(
          resolveColor(tokens, foreground),
          resolveColor(tokens, background),
        ),
      ).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(interactivePairs)(
    "maintains non-text contrast for %s on %s",
    (foreground, background) => {
      expect(
        contrast(
          resolveColor(tokens, foreground),
          resolveColor(tokens, background),
        ),
      ).toBeGreaterThanOrEqual(3);
    },
  );
});

it("honors the reduced-motion media preference", () => {
  const reducedMotion = css.match(
    /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*[^{}]+\{([^}]+)\}/,
  )?.[1];
  expect(reducedMotion).toContain("animation-duration: 0.01ms !important");
  expect(reducedMotion).toContain("transition-duration: 0.01ms !important");
  expect(reducedMotion).toContain("scroll-behavior: auto !important");
});

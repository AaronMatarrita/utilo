// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TextComparison } from "../src/features/text/text-diff/text-comparison";
import { compareText } from "../src/features/text/text-diff/compare-text";
import { copyText } from "../src/lib/browser/clipboard";

vi.mock("../src/lib/browser/clipboard", () => ({ copyText: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe("Text comparison tool", () => {
  it("highlights both sides, copies a unified patch and clears stale results", async () => {
    vi.mocked(copyText).mockResolvedValue(undefined);
    render(<TextComparison />);
    const original = screen.getByRole("textbox", {
      name: "Original text",
    }) as HTMLTextAreaElement;
    const modified = screen.getByRole("textbox", {
      name: "Modified text",
    }) as HTMLTextAreaElement;
    const copy = screen.getByRole("button", {
      name: "Copy",
    }) as HTMLButtonElement;
    expect(copy.disabled).toBe(true);
    fireEvent.change(original, {
      target: { value: "Hello old world.\nSecond line." },
    });
    fireEvent.change(modified, {
      target: { value: "Hello new world.\nSecond line." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Compare texts" }));
    const oldPane = screen.getByRole("region", { name: "Original result" });
    const newPane = screen.getByRole("region", { name: "Modified result" });
    expect(oldPane.querySelector("del")?.textContent).toContain("old");
    expect(newPane.querySelector("ins")?.textContent).toContain("new");
    expect(oldPane.querySelector("ins")).toBeNull();
    expect(newPane.querySelector("del")).toBeNull();
    expect(oldPane.textContent).toContain("Second line.");
    fireEvent.click(copy);
    await screen.findByText("Copied to clipboard.");
    expect(copyText).toHaveBeenCalledWith(
      compareText(original.value, modified.value)?.patch,
    );
    fireEvent.change(modified, { target: { value: "Changed" } });
    expect(
      screen.queryByRole("region", { name: "Modified result" }),
    ).toBeNull();
    expect(copy.disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(original.value).toBe("");
    expect(modified.value).toBe("");
  });

  it("shows empty and identical comparisons and escapes markup", () => {
    render(<TextComparison />);
    const compare = screen.getByRole("button", { name: "Compare texts" });
    fireEvent.click(compare);
    expect(screen.getByText("Both texts are empty.")).toBeTruthy();
    const original = screen.getByRole("textbox", { name: "Original text" });
    const modified = screen.getByRole("textbox", { name: "Modified text" });
    fireEvent.change(modified, { target: { value: "<b>Example</b>" } });
    fireEvent.click(compare);
    expect(
      within(screen.getByRole("region", { name: "Original result" })).getByText(
        "Empty text",
      ),
    ).toBeTruthy();
    const pane = screen.getByRole("region", { name: "Modified result" });
    expect(pane.textContent).toContain("<b>Example</b>");
    expect(pane.querySelector("b")).toBeNull();
    fireEvent.change(original, { target: { value: "<b>Example</b>" } });
    fireEvent.click(compare);
    expect(screen.getByText("The texts are identical.")).toBeTruthy();
  });
});

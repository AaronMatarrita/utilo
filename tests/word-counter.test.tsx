// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WordCounter } from "../src/features/text/word-counter/word-counter";
import { copyText } from "../src/lib/browser/clipboard";

vi.mock("../src/lib/browser/clipboard", () => ({ copyText: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

function statistic(label: string) {
  return screen.getByText(label, { selector: "dt" }).nextElementSibling
    ?.textContent;
}

describe("Word counter tool", () => {
  it("updates live statistics, copies the original text and resets the input", async () => {
    vi.mocked(copyText).mockResolvedValue(undefined);
    render(<WordCounter />);
    const input = screen.getByRole("textbox", {
      name: "Your text",
    }) as HTMLTextAreaElement;
    const copy = screen.getByRole("button", {
      name: "Copy",
    }) as HTMLButtonElement;
    expect(copy.disabled).toBe(true);
    expect(statistic("Words")).toBe("0");
    expect(statistic("Reading time")).toBe("0 sec");

    const text = "Hello world!\n\nGood day.";
    fireEvent.change(input, { target: { value: text } });
    expect(statistic("Words")).toBe("4");
    expect(statistic("Characters")).toBe("23");
    expect(statistic("Characters without spaces")).toBe("19");
    expect(statistic("Sentences")).toBe("2");
    expect(statistic("Paragraphs")).toBe("2");
    expect(statistic("Reading time")).toBe("2 sec");
    fireEvent.click(copy);
    await screen.findByText("Copied to clipboard.");
    expect(copyText).toHaveBeenCalledWith(text);

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(input.value).toBe("");
    expect(statistic("Words")).toBe("0");
    expect(statistic("Characters")).toBe("0");
    expect(statistic("Paragraphs")).toBe("0");
    expect(copy.disabled).toBe(true);
  });
});

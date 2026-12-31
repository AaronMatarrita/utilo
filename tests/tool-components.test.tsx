// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ToolWorkspaceExample } from "../src/components/design-system/tool-workspace-example";
import { ToolResult } from "../src/components/tools/tool-result";
import { copyText } from "../src/lib/browser/clipboard";
import { downloadFile } from "../src/lib/browser/download";

vi.mock("../src/lib/browser/clipboard", () => ({ copyText: vi.fn() }));
vi.mock("../src/lib/browser/download", () => ({ downloadFile: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe("Shared tool workspace", () => {
  it("updates, copies, downloads and resets output", async () => {
    vi.mocked(copyText).mockResolvedValue(undefined);
    render(<ToolWorkspaceExample />);
    fireEvent.change(screen.getByLabelText("Example input"), {
      target: { value: "Hello" },
    });
    expect(
      (screen.getByLabelText("Output preview") as HTMLTextAreaElement).value,
    ).toBe("Hello");
    fireEvent.change(screen.getByLabelText("Output format"), {
      target: { value: "json" },
    });
    const output = JSON.stringify({ text: "Hello", file: null }, null, 2);
    expect(
      (screen.getByLabelText("Output preview") as HTMLTextAreaElement).value,
    ).toBe(output);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    await screen.findByText("Copied to clipboard.");
    expect(copyText).toHaveBeenCalledWith(output);
    fireEvent.click(screen.getByRole("button", { name: "Download" }));
    expect(downloadFile).toHaveBeenCalledWith({
      filename: "utilo-example.json",
      data: output,
      mimeType: "application/json",
    });
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByText("Your result will appear here.")).toBeTruthy();
    expect(
      (screen.getByRole("button", { name: "Copy" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
  });

  it("validates selected and dropped files and supports removal", () => {
    render(<ToolWorkspaceExample />);
    const file = new File(["abc"], "sample.txt", { type: "text/plain" });
    fireEvent.change(
      screen.getByLabelText("Sample file", { selector: "input" }),
      { target: { files: [file] } },
    );
    expect(screen.getByText("sample.txt")).toBeTruthy();
    expect(screen.getByText("3 B")).toBeTruthy();
    fireEvent.drop(screen.getByRole("group", { name: "Sample file" }), {
      dataTransfer: {
        files: [new File(["pdf"], "sample.pdf", { type: "application/pdf" })],
      },
    });
    expect(screen.getByRole("alert").textContent).toMatch(/supported format/);
    expect(screen.getByText("sample.txt")).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Remove file: sample.txt" }),
    );
    expect(screen.queryByText("sample.txt")).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("exposes clipboard and processing errors", async () => {
    vi.mocked(copyText).mockRejectedValue(new Error("denied"));
    const { rerender } = render(<ToolWorkspaceExample />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect((await screen.findByRole("alert")).textContent).toMatch(
      /Copy is unavailable/,
    );
    rerender(<ToolResult state="processing" />);
    expect(screen.getByRole("status").textContent).toBe("Processing…");
    rerender(<ToolResult state="error" message="Invalid input" />);
    expect(screen.getByRole("alert").textContent).toBe("Invalid input");
  });
});

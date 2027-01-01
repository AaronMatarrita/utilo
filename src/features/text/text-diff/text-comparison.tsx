"use client";

import { useState } from "react";
import { Diff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolActions } from "@/components/tools/tool-actions";
import { ToolPanel } from "@/components/tools/tool-panel";
import { ToolResult } from "@/components/tools/tool-result";
import { ToolTextField } from "@/components/tools/tool-text-field";
import { compareText, type TextComparison as Comparison } from "./compare-text";
import { ComparisonView } from "./comparison-view";

export function TextComparison() {
  const [original, setOriginal] = useState("");
  const [modified, setModified] = useState("");
  const [comparison, setComparison] = useState<Comparison | null>(null);
  const [error, setError] = useState(false);

  function clearResult() {
    setComparison(null);
    setError(false);
  }

  function reset() {
    setOriginal("");
    setModified("");
    clearResult();
  }

  function compare() {
    const result = compareText(original, modified);
    setComparison(result);
    setError(result === null);
  }

  const status = comparison
    ? `${comparison.additions} added and ${comparison.removals} removed segments.`
    : undefined;

  return (
    <div className="space-y-4">
      <ToolPanel
        title="Input"
        description="Enter the original and modified versions to find the differences."
        footer={
          <Button type="button" onClick={compare}>
            <Diff aria-hidden="true" />
            Compare texts
          </Button>
        }
      >
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <ToolTextField
            label="Original text"
            value={original}
            onChange={(value) => {
              setOriginal(value);
              clearResult();
            }}
            placeholder="Paste the original text…"
            className="min-h-48"
          />
          <ToolTextField
            label="Modified text"
            value={modified}
            onChange={(value) => {
              setModified(value);
              clearResult();
            }}
            placeholder="Paste the modified text…"
            className="min-h-48"
          />
        </div>
      </ToolPanel>
      <ToolPanel
        title="Comparison"
        description="Review changes side by side. Copy exports a unified diff patch."
        footer={
          <ToolActions copyValue={comparison?.patch ?? null} onReset={reset} />
        }
      >
        <ToolResult
          state={error ? "error" : comparison ? "ready" : "empty"}
          message={
            error
              ? "The comparison took too long. Try comparing smaller sections."
              : (status ?? "Compare two texts to see the differences.")
          }
        >
          {comparison && <ComparisonView comparison={comparison} />}
        </ToolResult>
      </ToolPanel>
    </div>
  );
}

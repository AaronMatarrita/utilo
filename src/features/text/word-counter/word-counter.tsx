"use client";

import { useMemo, useState } from "react";
import { ToolActions } from "@/components/tools/tool-actions";
import { ToolPanel } from "@/components/tools/tool-panel";
import { ToolResult } from "@/components/tools/tool-result";
import { ToolTextField } from "@/components/tools/tool-text-field";
import { ToolWorkspace } from "@/components/tools/tool-workspace";
import {
  countWords,
  formatReadingTime,
  READING_WORDS_PER_MINUTE,
} from "./count-words";

const numberFormat = new Intl.NumberFormat("en");

export function WordCounter() {
  const [text, setText] = useState("");
  const statistics = useMemo(() => countWords(text), [text]);
  const metrics = [
    { label: "Words", value: numberFormat.format(statistics.words) },
    { label: "Characters", value: numberFormat.format(statistics.characters) },
    {
      label: "Characters without spaces",
      value: numberFormat.format(statistics.charactersWithoutSpaces),
    },
    { label: "Sentences", value: numberFormat.format(statistics.sentences) },
    { label: "Paragraphs", value: numberFormat.format(statistics.paragraphs) },
    {
      label: "Reading time",
      value: formatReadingTime(statistics.readingSeconds),
    },
  ];

  return (
    <ToolWorkspace
      input={
        <ToolPanel
          title="Input"
          description="Paste or type your text to see live statistics."
          footer={
            <ToolActions
              copyValue={text.length > 0 ? text : null}
              onReset={() => setText("")}
            />
          }
        >
          <ToolTextField
            id="word-counter-input"
            label="Your text"
            value={text}
            onChange={setText}
            placeholder="Start typing or paste your text here…"
            className="min-h-64"
          />
        </ToolPanel>
      }
      result={
        <ToolPanel title="Statistics" description="Updated as you type.">
          <ToolResult
            state="ready"
            message={`${statistics.words} ${statistics.words === 1 ? "word" : "words"}.`}
          >
            <dl className="grid grid-cols-2 gap-3">
              {metrics.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex min-w-0 flex-col gap-2 rounded-lg border bg-muted/40 p-3 sm:p-4"
                >
                  <dt className="text-caption break-words text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="text-section break-words font-semibold tabular-nums text-foreground">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-caption text-muted-foreground">
              Reading time is estimated at {READING_WORDS_PER_MINUTE} words per
              minute. Paragraphs are separated by blank lines.
            </p>
          </ToolResult>
        </ToolPanel>
      }
    />
  );
}

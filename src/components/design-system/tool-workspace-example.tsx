"use client";

import { useId, useState } from "react";
import { ToolActions } from "@/components/tools/tool-actions";
import { ToolFileInput } from "@/components/tools/tool-file-input";
import { ToolOptions } from "@/components/tools/tool-options";
import { ToolPanel } from "@/components/tools/tool-panel";
import { ToolResult } from "@/components/tools/tool-result";
import { ToolTextField } from "@/components/tools/tool-text-field";
import { ToolWorkspace } from "@/components/tools/tool-workspace";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";

export function ToolWorkspaceExample() {
  const id = useId();
  const [text, setText] = useState("Everyday digital tools.");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [format, setFormat] = useState("text");
  const [pretty, setPretty] = useState(true);
  const json = format === "json";
  const fileMetadata = file
    ? { name: file.name, size: file.size, type: file.type }
    : null;
  const result =
    !text && !file
      ? null
      : json
        ? JSON.stringify(
            { text, file: fileMetadata },
            null,
            pretty ? 2 : undefined,
          )
        : [text, file ? `File: ${file.name}` : ""].filter(Boolean).join("\n");

  return (
    <ToolWorkspace
      input={
        <ToolPanel title="Input" headingLevel="h3">
          <ToolTextField
            label="Example input"
            value={text}
            onChange={setText}
            placeholder="Enter some text"
          />
          <ToolFileInput
            label="Sample file"
            file={file}
            onFileChange={setFile}
            onError={setFileError}
            error={fileError}
            description="Optional; the preview uses file metadata."
            accept=".txt,.csv,.json,text/plain,text/csv,application/json"
            maxBytes={1024 * 1024}
          />
        </ToolPanel>
      }
      options={
        <ToolOptions headingLevel="h3">
          <div className="space-y-2">
            <Label htmlFor={`${id}-format`}>Output format</Label>
            <NativeSelect
              id={`${id}-format`}
              value={format}
              onChange={(event) => setFormat(event.target.value)}
              className="h-10"
            >
              <NativeSelectOption value="text">Plain text</NativeSelectOption>
              <NativeSelectOption value="json">JSON</NativeSelectOption>
            </NativeSelect>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-md border p-3">
            <Label htmlFor={`${id}-pretty`}>Indent JSON</Label>
            <Switch
              id={`${id}-pretty`}
              checked={pretty}
              onCheckedChange={setPretty}
              disabled={!json}
            />
          </div>
        </ToolOptions>
      }
      result={
        <ToolPanel
          title="Result"
          headingLevel="h3"
          footer={
            <ToolActions
              copyValue={result}
              download={
                result === null
                  ? null
                  : {
                      filename: json
                        ? "utilo-example.json"
                        : "utilo-example.txt",
                      data: result,
                      mimeType: json
                        ? "application/json"
                        : "text/plain;charset=utf-8",
                    }
              }
              onReset={() => {
                setText("");
                setFile(null);
                setFileError(null);
                setFormat("text");
                setPretty(true);
              }}
            />
          }
        >
          <ToolResult state={result === null ? "empty" : "ready"}>
            {result !== null && (
              <ToolTextField
                label="Output preview"
                value={result}
                readOnly
                monospace={json}
              />
            )}
          </ToolResult>
        </ToolPanel>
      }
    />
  );
}

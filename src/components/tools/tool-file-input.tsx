"use client";

import { useId, useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { formatFileSize, validateToolFile } from "@/lib/browser/files";
import { cn } from "@/lib/utils";

type ToolFileInputProps = {
  id?: string;
  label: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  onError: (message: string | null) => void;
  description?: string;
  error?: string | null;
  accept?: string;
  maxBytes?: number;
  disabled?: boolean;
};

export function ToolFileInput({
  id,
  label,
  file,
  onFileChange,
  onError,
  description,
  error,
  accept,
  maxBytes,
  disabled = false,
}: ToolFileInputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const labelId = `${fieldId}-label`;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const limitId = maxBytes !== undefined ? `${fieldId}-limit` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy =
    [descriptionId, limitId, errorId].filter(Boolean).join(" ") || undefined;

  function selectFiles(files: FileList | readonly File[]) {
    if (disabled || files.length === 0) return;

    if (files.length > 1) {
      onError("Choose one file at a time.");
      return;
    }

    const selected = files[0];
    const validationError = validateToolFile(selected, { accept, maxBytes });
    onError(validationError);
    if (!validationError) onFileChange(selected);
  }

  function removeFile() {
    onError(null);
    onFileChange(null);
  }

  return (
    <div className="min-w-0 space-y-2">
      <Label id={labelId} htmlFor={fieldId}>
        {label}
      </Label>
      {description && (
        <p id={descriptionId} className="text-caption text-muted-foreground">
          {description}
        </p>
      )}
      <input
        ref={inputRef}
        id={fieldId}
        type="file"
        accept={accept}
        disabled={disabled}
        hidden
        onChange={(event) => {
          if (event.currentTarget.files) selectFiles(event.currentTarget.files);
          // Allow selecting the same file again after removal or an error.
          event.currentTarget.value = "";
        }}
        aria-describedby={describedBy}
        aria-invalid={Boolean(error) || undefined}
      />

      <div
        role="group"
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        className={cn(
          "flex flex-col items-center gap-3 rounded-lg border border-dashed border-input bg-card px-4 py-6 text-center transition-colors duration-150",
          dragging && !disabled && "border-primary bg-accent/50",
          error && "border-destructive",
          disabled && "opacity-60",
        )}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = disabled ? "none" : "copy";
          if (!disabled) setDragging(true);
        }}
        onDragLeave={(event) => {
          if (
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setDragging(false);
          }
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          selectFiles(event.dataTransfer.files);
        }}
      >
        <span className="flex size-11 items-center justify-center rounded-md bg-accent text-accent-foreground">
          <Upload aria-hidden="true" className="size-5" strokeWidth={1.8} />
        </span>
        <p className="text-caption text-muted-foreground">
          Drop a file here or choose from your device.
        </p>
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          aria-label={`Choose file for ${label}`}
        >
          Choose file
        </Button>
        {maxBytes !== undefined && (
          <p id={limitId} className="text-label text-muted-foreground">
            Maximum size: {formatFileSize(maxBytes)}
          </p>
        )}
      </div>

      {file && (
        <div className="flex min-w-0 items-center gap-3 rounded-md border bg-muted/60 p-3">
          <FileText
            aria-hidden="true"
            className="size-5 shrink-0 text-primary"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-caption font-medium" title={file.name}>
              {file.name}
            </p>
            <p className="text-label text-muted-foreground">
              {formatFileSize(file.size)}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Remove file: ${file.name}`}
            disabled={disabled}
            onClick={removeFile}
          >
            <X aria-hidden="true" />
          </Button>
        </div>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

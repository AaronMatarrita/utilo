"use client";

import { useId } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type ToolTextFieldProps = {
  id?: string;
  label: string;
  value: string;
  description?: string;
  error?: string | null;
  placeholder?: string;
  monospace?: boolean;
  disabled?: boolean;
  required?: boolean;
  className?: string;
} & (
  | { readOnly: true; onChange?: never }
  | { readOnly?: false; onChange: (value: string) => void }
);

export function ToolTextField({
  id,
  label,
  value,
  description,
  error,
  placeholder,
  monospace = false,
  disabled = false,
  required = false,
  className,
  readOnly = false,
  onChange,
}: ToolTextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy =
    [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={fieldId}>{label}</Label>
      {description && (
        <p id={descriptionId} className="text-caption text-muted-foreground">
          {description}
        </p>
      )}
      <Textarea
        id={fieldId}
        value={value}
        readOnly={readOnly}
        disabled={disabled}
        required={required}
        placeholder={placeholder}
        onChange={
          onChange ? (event) => onChange(event.target.value) : undefined
        }
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={cn(
          "min-h-40 resize-y",
          monospace && "font-mono text-code md:text-code",
          className,
        )}
      />
      {error && (
        <p id={errorId} role="alert" className="text-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

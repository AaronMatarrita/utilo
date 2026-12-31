import type { ReactNode } from "react";
import { ToolPanel } from "@/components/tools/tool-panel";

type ToolOptionsProps = {
  title?: string;
  description?: string;
  headingLevel?: "h2" | "h3";
  disabled?: boolean;
  children: ReactNode;
};

export function ToolOptions({
  title = "Options",
  description,
  headingLevel,
  disabled = false,
  children,
}: ToolOptionsProps) {
  return (
    <ToolPanel
      title={title}
      description={description}
      headingLevel={headingLevel}
    >
      <fieldset
        disabled={disabled}
        className="min-w-0 space-y-4 disabled:opacity-60"
      >
        <legend className="sr-only">{title}</legend>
        {children}
      </fieldset>
    </ToolPanel>
  );
}

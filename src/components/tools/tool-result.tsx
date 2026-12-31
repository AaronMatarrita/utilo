import type { ReactNode } from "react";
import { CircleAlert, FileText, LoaderCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

type ToolResultProps = {
  state: "empty" | "processing" | "ready" | "error";
  message?: string;
  children?: ReactNode;
};

export function ToolResult({ state, message, children }: ToolResultProps) {
  const processing = state === "processing";
  const status =
    message ??
    (processing
      ? "Processing…"
      : state === "empty"
        ? "Your result will appear here."
        : "Result ready.");
  const Icon = processing ? LoaderCircle : FileText;

  return (
    <div className="min-w-0">
      <div
        role="status"
        className={
          state === "ready" || state === "error"
            ? "sr-only"
            : "flex min-h-40 flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-muted/40 p-6 text-center text-caption text-muted-foreground"
        }
      >
        {(state === "empty" || processing) && (
          <Icon
            aria-hidden="true"
            className={
              processing ? "size-6 motion-safe:animate-spin" : "size-6"
            }
          />
        )}
        {state !== "error" && status}
      </div>
      {state === "error" && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden="true" />
          <AlertDescription>
            {message ??
              "Unable to generate the result. Check your input and try again."}
          </AlertDescription>
        </Alert>
      )}
      <div aria-busy={processing}>{state === "ready" && children}</div>
    </div>
  );
}

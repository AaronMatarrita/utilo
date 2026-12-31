"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Copy,
  Download,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/browser/clipboard";
import { downloadFile, type ToolDownload } from "@/lib/browser/download";

type ToolActionsProps = {
  copyValue?: string | null;
  download?: ToolDownload | null;
  onReset?: () => void;
  disabled?: boolean;
};

type Feedback = {
  action: "copy" | "download";
  source: string | Blob;
  error: boolean;
  message: string;
};

export function ToolActions({
  copyValue,
  download,
  onReset,
  disabled = false,
}: ToolActionsProps) {
  const [copying, setCopying] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const unavailable = disabled || copying;
  const currentFeedback =
    feedback &&
    (feedback.action === "copy"
      ? feedback.source === copyValue
      : feedback.source === download?.data)
      ? feedback
      : null;

  async function handleCopy() {
    if (copyValue == null || unavailable) return;
    setCopying(true);
    setFeedback(null);
    try {
      await copyText(copyValue);
      setFeedback({
        action: "copy",
        source: copyValue,
        error: false,
        message: "Copied to clipboard.",
      });
    } catch {
      setFeedback({
        action: "copy",
        source: copyValue,
        error: true,
        message: "Copy is unavailable. Select the text and copy it manually.",
      });
    } finally {
      setCopying(false);
    }
  }

  function handleDownload() {
    if (!download || unavailable) return;
    try {
      downloadFile(download);
      setFeedback({
        action: "download",
        source: download.data,
        error: false,
        message: "Download started.",
      });
    } catch {
      setFeedback({
        action: "download",
        source: download.data,
        error: true,
        message: "Unable to start the download. Please try again.",
      });
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {copyValue !== undefined && (
          <Button
            type="button"
            disabled={unavailable || copyValue === null}
            onClick={handleCopy}
          >
            {copying ? (
              <LoaderCircle
                aria-hidden="true"
                className="motion-safe:animate-spin"
              />
            ) : (
              <Copy aria-hidden="true" />
            )}
            {copying ? "Copying…" : "Copy"}
          </Button>
        )}
        {download !== undefined && (
          <Button
            type="button"
            variant="outline"
            disabled={unavailable || download === null}
            onClick={handleDownload}
          >
            <Download aria-hidden="true" />
            Download
          </Button>
        )}
        {onReset && (
          <Button
            type="button"
            variant="ghost"
            disabled={unavailable}
            onClick={() => {
              setFeedback(null);
              onReset();
            }}
          >
            <RotateCcw aria-hidden="true" />
            Reset
          </Button>
        )}
      </div>
      <div role="status" className="text-caption text-muted-foreground">
        {currentFeedback && !currentFeedback.error && (
          <span className="flex items-center gap-2">
            <CheckCircle2
              aria-hidden="true"
              className="size-4 shrink-0 text-primary"
            />
            {currentFeedback.message}
          </span>
        )}
      </div>
      {currentFeedback?.error && (
        <p
          role="alert"
          className="flex items-center gap-2 text-caption text-destructive"
        >
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {currentFeedback.message}
        </p>
      )}
    </div>
  );
}

export type ToolDownload = {
  filename: string;
  data: string | Blob;
  mimeType?: string;
};

export function downloadFile({ filename, data, mimeType }: ToolDownload): void {
  if (
    typeof document === "undefined" ||
    typeof URL.createObjectURL !== "function" ||
    typeof URL.revokeObjectURL !== "function"
  ) {
    throw new Error("File downloads are unavailable.");
  }

  const blob =
    typeof data === "string"
      ? new Blob([data], {
          type: mimeType ?? "text/plain;charset=utf-8",
        })
      : data;
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  try {
    link.href = url;
    link.download = filename;
    link.hidden = true;
    document.body.append(link);
    link.click();
  } finally {
    link.remove();
    // Allow the browser to begin the download before releasing the URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

const sizeUnits = ["B", "KiB", "MiB", "GiB", "TiB"] as const;

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;

  const unit = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    sizeUnits.length - 1,
  );
  const value = bytes / 1024 ** unit;
  return `${Number(value.toFixed(1))} ${sizeUnits[unit]}`;
}

type FileConstraints = {
  accept?: string;
  maxBytes?: number;
};

export function validateToolFile(
  file: File,
  { accept, maxBytes }: FileConstraints = {},
): string | null {
  if (maxBytes !== undefined && file.size > maxBytes) {
    return `Choose a file no larger than ${formatFileSize(maxBytes)}.`;
  }

  const formats =
    accept
      ?.toLowerCase()
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean) ?? [];
  const name = file.name.toLowerCase();
  const mime = file.type.toLowerCase();

  const accepted =
    formats.length === 0 ||
    formats.some((format) => {
      if (format.startsWith(".")) return name.endsWith(format);
      if (format === "*/*") return true;
      if (format.endsWith("/*")) return mime.startsWith(format.slice(0, -1));
      return mime === format;
    });

  return accepted ? null : "Choose a file in a supported format.";
}

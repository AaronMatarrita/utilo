export async function copyText(text: string): Promise<void> {
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    throw new Error("The Clipboard API is unavailable.");
  }

  await navigator.clipboard.writeText(text);
}

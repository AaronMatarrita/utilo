import type { TextChange, TextComparison } from "./compare-text";

const changeStyles = {
  added:
    "rounded-sm bg-success text-success-foreground decoration-2 underline underline-offset-2",
  removed:
    "rounded-sm bg-destructive-muted text-destructive-muted-foreground line-through decoration-2",
};

function visibleChange(text: string): string {
  const withLineBreaks = text.replace(/\r\n|\r|\n/g, "↵\n");
  return /^\s+$/u.test(text)
    ? withLineBreaks.replace(/ /g, "·").replace(/\t/g, "→\t")
    : withLineBreaks;
}

function ComparisonPane({
  title,
  changes,
  side,
}: {
  title: string;
  changes: TextChange[];
  side: "original" | "modified";
}) {
  const visible = changes.filter(
    ({ kind }) => kind !== (side === "original" ? "added" : "removed"),
  );

  return (
    <div className="min-w-0 space-y-2">
      <h3 className="text-card-title">{title}</h3>
      <div
        role="region"
        aria-label={title}
        tabIndex={0}
        className="min-h-32 max-h-128 overflow-auto rounded-md border bg-muted/30 p-3 sm:p-4"
      >
        {visible.length === 0 ? (
          <p className="text-caption text-muted-foreground">Empty text</p>
        ) : (
          <pre className="text-code whitespace-pre-wrap wrap-anywhere">
            {visible.map(({ text, kind }, index) => {
              if (kind === "unchanged") return <span key={index}>{text}</span>;
              const Mark = kind === "added" ? "ins" : "del";
              return (
                <Mark key={index} className={changeStyles[kind]}>
                  <span className="sr-only">
                    {kind === "added" ? "Added: " : "Removed: "}
                  </span>
                  {visibleChange(text)}
                </Mark>
              );
            })}
          </pre>
        )}
      </div>
    </div>
  );
}

export function ComparisonView({ comparison }: { comparison: TextComparison }) {
  const { changes, additions, removals } = comparison;
  const numberFormat = new Intl.NumberFormat("en");
  const identical = additions === 0 && removals === 0;

  return (
    <div className="space-y-4">
      {identical ? (
        <p className="rounded-md border bg-muted/40 p-3 text-caption font-medium">
          {changes.length === 0
            ? "Both texts are empty."
            : "The texts are identical."}
        </p>
      ) : (
        <div className="flex flex-wrap gap-2 text-caption font-medium">
          <span className="rounded-md bg-success px-3 py-1.5 text-success-foreground">
            + {numberFormat.format(additions)} added{" "}
            {additions === 1 ? "segment" : "segments"}
          </span>
          <span className="rounded-md bg-destructive-muted px-3 py-1.5 text-destructive-muted-foreground">
            − {numberFormat.format(removals)} removed{" "}
            {removals === 1 ? "segment" : "segments"}
          </span>
        </div>
      )}
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <ComparisonPane
          title="Original result"
          changes={changes}
          side="original"
        />
        <ComparisonPane
          title="Modified result"
          changes={changes}
          side="modified"
        />
      </div>
      <p className="text-caption text-muted-foreground">
        Added text is underlined and removed text is struck through. Changed
        whitespace is shown with visible markers.
      </p>
    </div>
  );
}

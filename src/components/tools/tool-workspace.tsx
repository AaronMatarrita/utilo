import type { ReactNode } from "react";

type ToolWorkspaceProps = {
  input: ReactNode;
  options?: ReactNode;
  result: ReactNode;
};

export function ToolWorkspace({ input, options, result }: ToolWorkspaceProps) {
  return (
    <div className="grid min-w-0 items-start gap-4 xl:grid-cols-2">
      <div className="min-w-0 space-y-4">
        {input}
        {options}
      </div>
      <div className="min-w-0">{result}</div>
    </div>
  );
}

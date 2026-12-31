import type { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ToolPanelProps = {
  title: string;
  description?: string;
  headingLevel?: "h2" | "h3";
  children: ReactNode;
  footer?: ReactNode;
};

export function ToolPanel({
  title,
  description,
  headingLevel: Heading = "h2",
  children,
  footer,
}: ToolPanelProps) {
  return (
    <Card className="h-full min-w-0 gap-5">
      <CardHeader className="px-4 sm:px-6">
        <CardTitle>
          <Heading>{title}</Heading>
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="min-w-0 flex-1 space-y-4 px-4 sm:px-6">
        {children}
      </CardContent>
      {footer && (
        <CardFooter className="block border-t px-4 pt-4 sm:px-6">
          {footer}
        </CardFooter>
      )}
    </Card>
  );
}

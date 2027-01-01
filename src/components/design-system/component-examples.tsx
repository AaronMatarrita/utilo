"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Copy,
  Info,
  LoaderCircle,
  RotateCcw,
  ShieldCheck,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { copyText } from "@/lib/browser/clipboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const exampleText = "Everyday Digital Tools";

type Feedback = { kind: "success" | "error"; message: string };

export function ComponentExamples() {
  const [sample, setSample] = useState(exampleText);
  const [name, setName] = useState("JSON formatter");
  const [nameTouched, setNameTouched] = useState(false);
  const [copying, setCopying] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const nameInvalid = nameTouched && !name.trim();

  async function copySample() {
    setCopying(true);
    try {
      await copyText(sample);
      setFeedback({ kind: "success", message: "Sample copied to clipboard." });
    } catch {
      setFeedback({
        kind: "error",
        message: "Copy is unavailable. Select the text and copy it manually.",
      });
    } finally {
      setCopying(false);
    }
  }

  function changeSample(value: string) {
    setSample(value);
    setFeedback(null);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Inputs and actions</CardTitle>
          <CardDescription>
            Edit the sample, copy its contents, or clear and restore it.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="example-text">Sample text</Label>
            <Textarea
              id="example-text"
              className="min-h-28 resize-y"
              value={sample}
              onChange={(event) => changeSample(event.target.value)}
              placeholder="Enter text…"
              aria-describedby="example-text-hint"
            />
            <p
              id="example-text-hint"
              className="text-caption text-muted-foreground"
            >
              This example stays in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button disabled={!sample || copying} onClick={copySample}>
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
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  onClick={() => changeSample(exampleText)}
                  disabled={sample === exampleText || copying}
                >
                  <RotateCcw aria-hidden="true" /> Restore
                </Button>
              </TooltipTrigger>
              <TooltipContent>Restore the original example</TooltipContent>
            </Tooltip>
            <Button
              variant="destructive"
              onClick={() => changeSample("")}
              disabled={!sample || copying}
            >
              <Trash2 aria-hidden="true" /> Clear
            </Button>
          </div>

          {feedback ? (
            <Alert
              variant={feedback.kind === "error" ? "destructive" : "success"}
              role={feedback.kind === "error" ? "alert" : "status"}
            >
              {feedback.kind === "error" ? (
                <CircleAlert aria-hidden="true" />
              ) : (
                <CheckCircle2 aria-hidden="true" />
              )}
              <AlertTitle>
                {feedback.kind === "error" ? "Attention" : "Success"}
              </AlertTitle>
              <AlertDescription>{feedback.message}</AlertDescription>
            </Alert>
          ) : (
            <Alert role="status" variant="info">
              <Info aria-hidden="true" />
              <AlertTitle>Ready</AlertTitle>
              <AlertDescription>
                Choose an action to see its feedback state.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Validation and status</CardTitle>
          <CardDescription>
            Clear the tool name and leave the field to see validation feedback.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="example-name">Tool name</Label>
            <Input
              id="example-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              onBlur={() => setNameTouched(true)}
              aria-invalid={nameInvalid}
              aria-required="true"
              required
              aria-describedby={
                nameInvalid ? "example-name-error" : "example-name-hint"
              }
            />
            {nameInvalid ? (
              <p
                id="example-name-error"
                role="alert"
                className="text-caption text-destructive"
              >
                Enter a tool name.
              </p>
            ) : (
              <p
                id="example-name-hint"
                className="text-caption text-muted-foreground"
              >
                A short, recognizable name is required.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="example-disabled">Disabled input</Label>
            <Input id="example-disabled" disabled value="Unavailable" />
          </div>

          <Separator />

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">
              <CheckCircle2 aria-hidden="true" />
              Ready
            </Badge>
            <Badge variant="secondary">Local processing</Badge>
            <Badge variant="info">
              <Info aria-hidden="true" />
              Information
            </Badge>
            <Badge variant="warning">
              <TriangleAlert aria-hidden="true" />
              Warning
            </Badge>
            <Badge variant="destructive">
              <CircleAlert aria-hidden="true" />
              Error
            </Badge>
          </div>

          <Alert role="note" variant="success">
            <ShieldCheck aria-hidden="true" />
            <AlertTitle>Privacy by design</AlertTitle>
            <AlertDescription>
              Provide clear feedback whenever input or output is handled.
            </AlertDescription>
          </Alert>
          <Alert role="note" variant="warning">
            <TriangleAlert aria-hidden="true" />
            <AlertTitle>Check your input</AlertTitle>
            <AlertDescription>
              Review the selected format before processing.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}

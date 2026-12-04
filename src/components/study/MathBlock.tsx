import * as React from "react";
import katex from "katex";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const KATEX_CACHE = new Map<string, string>();

function renderKatexCached(tex: string, displayMode: boolean): string {
  const key = `${displayMode ? "1" : "0"}:${tex}`;
  const cached = KATEX_CACHE.get(key);
  if (cached !== undefined) return cached;

  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode,
  });
  KATEX_CACHE.set(key, html);
  return html;
}

interface MathProps {
  tex: string;
  className?: string;
}

export const Math = React.memo(function Math({ tex, className }: MathProps) {
  const html = renderKatexCached(tex, false);

  return (
    <span
      className={cn("inline-block align-middle", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

interface FormulaBlockProps {
  tex: string;
  label?: string;
  className?: string;
}

export const FormulaBlock = React.memo(function FormulaBlock({
  tex,
  label,
  className,
}: FormulaBlockProps) {
  const html = renderKatexCached(tex, true);

  return (
    <Card className={cn("border-l-2 border-l-primary/80 bg-muted/50", className)}>
      <CardContent className="flex flex-col gap-2 py-4">
        {label ? (
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
        ) : null}
        <div
          className="overflow-x-auto text-center"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </CardContent>
    </Card>
  );
});

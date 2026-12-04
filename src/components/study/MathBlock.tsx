import katex from "katex";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MathProps {
  tex: string;
  className?: string;
}

export function Math({ tex, className }: MathProps) {
  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: false,
  });

  return (
    <span
      className={cn("inline-block align-middle", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface FormulaBlockProps {
  tex: string;
  label?: string;
  className?: string;
}

export function FormulaBlock({ tex, label, className }: FormulaBlockProps) {
  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: true,
  });

  return (
    <Card className={cn("bg-muted/40", className)}>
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
}

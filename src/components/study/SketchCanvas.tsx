import * as React from "react";
import rough from "roughjs";
import type { Drawable, Options } from "roughjs/bin/core";
import type { RoughGenerator } from "roughjs/bin/generator";
import { annotate } from "rough-notation";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const SKETCH_COLORS = {
  sumi: "#1F1B18",
  sumiMuted: "#685F57",
  vermillion: "#C93B2B",
  vermillionSoft: "#F7E8E5",
  paper: "#FAF7F2",
  cream: "#F4EFE6",
} as const;

export interface SketchDrawContext {
  gen: RoughGenerator;
  defaults: (overrides?: Options) => Options;
  vermillion: (overrides?: Options) => Options;
}

export interface BrushPathItem {
  d: string;
  fill: string;
  opacity?: number;
}

interface SketchFigureProps {
  title: string;
  caption?: string;
  width?: number;
  height?: number;
  seed?: number;
  draw: (ctx: SketchDrawContext) => Drawable[];
  brushPaths?: BrushPathItem[];
  labels?: React.ReactNode;
  className?: string;
}

export const SketchFigure = React.memo(function SketchFigure({
  title,
  caption,
  width = 640,
  height = 240,
  seed = 42,
  draw,
  brushPaths,
  labels,
  className,
}: SketchFigureProps) {
  const paths = React.useMemo(() => {
    const gen = rough.generator();
    const ctx: SketchDrawContext = {
      gen,
      defaults: (overrides?: Options) => ({
        stroke: SKETCH_COLORS.sumi,
        strokeWidth: 1.6,
        roughness: 1.35,
        bowing: 1.2,
        seed,
        ...overrides,
      }),
      vermillion: (overrides?: Options) => ({
        stroke: SKETCH_COLORS.vermillion,
        fill: SKETCH_COLORS.vermillionSoft,
        fillStyle: "hachure",
        hachureGap: 6,
        strokeWidth: 1.8,
        roughness: 1.35,
        bowing: 1.2,
        seed,
        ...overrides,
      }),
    };

    const drawables = draw(ctx);
    return drawables.flatMap((d) => gen.toPaths(d));
  }, [draw, seed]);

  return (
    <Card className={cn("overflow-hidden bg-card", className)}>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex flex-col gap-0.5">
          <CardTitle className="text-base">{title}</CardTitle>
          {caption ? <CardDescription>{caption}</CardDescription> : null}
        </div>
        <Badge variant="outline" className="border-primary/40 text-primary">
          Sketch
        </Badge>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="w-full overflow-x-auto rounded-md border bg-background p-2">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full min-w-[440px]"
            role="img"
            aria-label={title}
          >
            {paths.map((p, idx) => (
              <path
                key={idx}
                d={p.d}
                stroke={p.stroke}
                strokeWidth={p.strokeWidth}
                fill={p.fill ?? "none"}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
            {brushPaths?.map((b, idx) => (
              <path
                key={`b-${idx}`}
                d={b.d}
                fill={b.fill}
                opacity={b.opacity ?? 0.9}
              />
            ))}
            {labels}
          </svg>
        </div>
      </CardContent>
    </Card>
  );
});

interface InkHighlightProps {
  children: React.ReactNode;
  type?: "underline" | "circle" | "box" | "highlight";
  color?: string;
}

export const InkHighlight = React.memo(function InkHighlight({
  children,
  type = "underline",
  color = SKETCH_COLORS.vermillion,
}: InkHighlightProps) {
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const annotation = annotate(el, {
      type,
      color,
      strokeWidth: 1.6,
      padding: 2,
      animate: false,
    });
    annotation.show();
    return () => {
      annotation.remove();
    };
  }, [type, color]);

  return (
    <span ref={ref} className="inline-block font-medium">
      {children}
    </span>
  );
});

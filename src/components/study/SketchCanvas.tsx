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
  sumi: "var(--sketch-ink)",
  sumiMuted: "var(--sketch-ink-muted)",
  vermillion: "var(--sketch-vermillion)",
  vermillionSoft: "var(--sketch-vermillion-soft)",
  paper: "var(--sketch-paper)",
  cream: "var(--sketch-cream)",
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
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [edges, setEdges] = React.useState({ left: false, right: false });

  const updateEdges = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const left = el.scrollLeft > 2;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setEdges((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  }, []);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateEdges();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    if (el.firstElementChild) {
      ro.observe(el.firstElementChild);
    }
    return () => ro.disconnect();
  }, [updateEdges, width, height]);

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
        <div className="relative">
          {edges.left ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-px left-px z-10 w-6 rounded-l-md bg-gradient-to-r from-background/95 to-transparent"
            />
          ) : null}
          {edges.right ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-px right-px z-10 w-6 rounded-r-md bg-gradient-to-l from-background/95 to-transparent"
            />
          ) : null}
          <div
            ref={scrollRef}
            onScroll={updateEdges}
            className="w-full overflow-x-auto rounded-md border bg-background p-2"
          >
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

    let disposed = false;
    let rafId = 0;
    let annotation: ReturnType<typeof annotate> | null = null;

    const mountAnnotation = () => {
      if (disposed) return;
      annotation?.remove();
      annotation = annotate(el, {
        type,
        color,
        strokeWidth: 1.6,
        padding: 2,
        animate: false,
        multiline: true,
      });
      annotation.show();
    };

    mountAnnotation();

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!disposed) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(mountAnnotation);
        }
      });
    }

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      const target = el.parentElement ?? el;
      let lastWidth = target.getBoundingClientRect().width;
      let lastHeight = target.getBoundingClientRect().height;
      ro = new ResizeObserver((entries) => {
        const rect = entries[0]?.contentRect;
        if (
          rect &&
          Math.abs(rect.width - lastWidth) < 0.5 &&
          Math.abs(rect.height - lastHeight) < 0.5
        ) {
          return;
        }
        if (rect) {
          lastWidth = rect.width;
          lastHeight = rect.height;
        }
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(mountAnnotation);
      });
      ro.observe(target);
      if (target !== el) {
        ro.observe(el);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      annotation?.remove();
    };
  }, [type, color]);

  return (
    <span ref={ref} className="inline font-medium">
      {children}
    </span>
  );
});

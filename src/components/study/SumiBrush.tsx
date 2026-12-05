import * as React from "react";
import { getStroke, type StrokeOptions } from "perfect-freehand";
import { cn } from "@/lib/utils";

function getSvgPathFromStroke(stroke: number[][]) {
  if (!stroke.length) return "";
  const d = stroke.reduce(
    (acc, [x0, y0], i, arr) => {
      const [x1, y1] = arr[(i + 1) % arr.length];
      acc.push(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
      return acc;
    },
    ["M", ...stroke[0], "Q"] as (string | number)[]
  );
  d.push("Z");
  return d.join(" ");
}

export function createBrushPath(
  points: [number, number, number][],
  options?: StrokeOptions
): string {
  return getSvgPathFromStroke(
    getStroke(points, {
      size: 4.5,
      thinning: 0.65,
      smoothing: 0.6,
      streamline: 0.55,
      simulatePressure: false,
      ...options,
    })
  );
}

const BRUSH_PATH = createBrushPath(
  [
    [4, 9, 0.25],
    [48, 7.5, 0.65],
    [140, 8.2, 0.85],
    [260, 7.2, 0.78],
    [390, 8.6, 0.7],
    [510, 7.8, 0.55],
    [596, 9, 0.15],
  ],
  { size: 5 }
);

interface SumiBrushDividerProps {
  className?: string;
}

export const SumiBrushDivider = React.memo(function SumiBrushDivider({
  className,
}: SumiBrushDividerProps) {
  return (
    <svg
      viewBox="0 0 600 16"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("h-2.5 w-full text-primary/85", className)}
    >
      <path d={BRUSH_PATH} fill="currentColor" />
    </svg>
  );
});

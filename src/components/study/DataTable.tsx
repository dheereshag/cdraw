import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export interface DataTableColumn {
  header: string;
  className?: string;
}

interface DataTableProps {
  columns: DataTableColumn[];
  rows: React.ReactNode[][];
  className?: string;
}

export function DataTable({ columns, rows, className }: DataTableProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [edges, setEdges] = React.useState({ left: false, right: false });

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const scroller = container.querySelector<HTMLElement>(
      '[data-slot="table-container"]'
    );
    if (!scroller) return;

    const updateEdges = () => {
      const left = scroller.scrollLeft > 2;
      const right =
        scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 2;
      setEdges((prev) =>
        prev.left === left && prev.right === right ? prev : { left, right }
      );
    };

    updateEdges();
    scroller.addEventListener("scroll", updateEdges, { passive: true });

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateEdges);
      ro.observe(scroller);
      if (scroller.firstElementChild) {
        ro.observe(scroller.firstElementChild);
      }
    }

    return () => {
      scroller.removeEventListener("scroll", updateEdges);
      ro?.disconnect();
    };
  }, [columns, rows]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full overflow-hidden rounded-lg border", className)}
    >
      {edges.left ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-card/95 to-transparent"
        />
      ) : null}
      {edges.right ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-card/95 to-transparent"
        />
      ) : null}
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            {columns.map((col, idx) => (
              <TableHead key={idx} className={cn("font-semibold", col.className)}>
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIdx) => (
            <TableRow key={rowIdx}>
              {row.map((cell, cellIdx) => (
                <TableCell key={cellIdx} className="align-top whitespace-normal">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

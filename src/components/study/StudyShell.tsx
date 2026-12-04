import * as React from "react";
import { Link } from "@void/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BookOpen01Icon,
  Menu01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SumiBrushDivider } from "@/components/study/SumiBrush";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export interface TocSection {
  id: string;
  title: string;
  part?: string;
}

interface StudyShellProps {
  activeUnit?: "overview" | "unit1" | "unit2" | "unit3";
  unitTitle?: string;
  unitSubtitle?: string;
  sections?: TocSection[];
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { id: "overview", label: "Overview", href: "/" },
  { id: "unit1", label: "Unit 1", href: "/unit1" },
  { id: "unit2", label: "Unit 2", href: "/unit2" },
  { id: "unit3", label: "Unit 3", href: "/unit3" },
] as const;

export function StudyShell({
  activeUnit = "overview",
  unitTitle,
  unitSubtitle,
  sections = [],
  searchQuery = "",
  onSearchChange,
  children,
}: StudyShellProps) {
  const renderToc = () => (
    <nav className="flex flex-col gap-1">
      {sections.map((sec) => (
        <a
          key={sec.id}
          href={`#${sec.id}`}
          className="rounded-md border-l-2 border-transparent px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:border-l-primary hover:bg-muted hover:text-foreground"
        >
          {sec.part ? (
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-primary/80">
              {sec.part}
            </span>
          ) : null}
          <span className="line-clamp-2">{sec.title}</span>
        </a>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {sections.length > 0 ? (
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="lg:hidden"
                    aria-label="Open table of contents"
                  >
                    <HugeiconsIcon icon={Menu01Icon} />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72">
                  <SheetHeader>
                    <SheetTitle>Contents</SheetTitle>
                  </SheetHeader>
                  <ScrollArea className="mt-4 h-[calc(100vh-6rem)] pr-3">
                    {renderToc()}
                  </ScrollArea>
                </SheetContent>
              </Sheet>
            ) : null}

            <Link
              href="/"
              className="flex items-center gap-2 font-serif text-lg font-semibold leading-none tracking-tight"
            >
              <HugeiconsIcon
                icon={BookOpen01Icon}
                className="size-4 shrink-0 text-primary"
              />
              <div className="translate-y-0.5">ChemNotes</div>
            </Link>

            <nav className="hidden items-center gap-1 sm:flex">
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.id}
                  asChild
                  variant={activeUnit === item.id ? "secondary" : "ghost"}
                  size="sm"
                  className={
                    activeUnit === item.id
                      ? "border-b-2 border-primary font-medium text-foreground"
                      : undefined
                  }
                >
                  <Link href={item.href}>{item.label}</Link>
                </Button>
              ))}
            </nav>
          </div>

          {onSearchChange ? (
            <div className="relative w-44 sm:w-64">
              <HugeiconsIcon
                icon={Search01Icon}
                className="pointer-events-none absolute left-2.5 top-2.5 size-4 text-muted-foreground"
              />
              <Input
                type="search"
                placeholder="Filter topics..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-8"
              />
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-1 overflow-x-auto border-t px-4 py-2 sm:hidden">
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.id}
              asChild
              variant={activeUnit === item.id ? "secondary" : "ghost"}
              size="sm"
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        {unitTitle ? (
          <div className="mb-6 flex flex-col gap-2">
            <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
              {unitTitle}
            </h1>
            {unitSubtitle ? (
              <p className="text-sm text-muted-foreground sm:text-base">
                {unitSubtitle}
              </p>
            ) : null}
            <SumiBrushDivider className="mt-1 max-w-md" />
          </div>
        ) : null}

        <div
          className={cn(
            "grid gap-8",
            sections.length > 0 ? "lg:grid-cols-[240px_1fr]" : "grid-cols-1"
          )}
        >
          {sections.length > 0 ? (
            <aside className="hidden lg:block">
              <div className="sticky top-20 flex max-h-[calc(100vh-7rem)] flex-col rounded-lg border bg-card p-3">
                <p className="mb-2 shrink-0 px-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  On this page
                </p>
                <div className="min-h-0 overflow-y-auto pr-1">
                  {renderToc()}
                </div>
              </div>
            </aside>
          ) : null}

          <main className="flex min-w-0 flex-col gap-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

import * as React from "react";
import { Link } from "@void/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  BookOpen01Icon,
  Cancel01Icon,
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

export interface UnitNavLink {
  label: string;
  href: string;
}

interface StudyShellProps {
  activeUnit?: "overview" | "unit1" | "unit2" | "unit3";
  unitTitle?: string;
  unitSubtitle?: string;
  sections?: TocSection[];
  visibleSectionIds?: string[];
  prevUnit?: UnitNavLink;
  nextUnit?: UnitNavLink;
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
  visibleSectionIds,
  prevUnit,
  nextUnit,
  searchQuery = "",
  onSearchChange,
  children,
}: StudyShellProps) {
  const [mobileTocOpen, setMobileTocOpen] = React.useState(false);
  const mobileNavRef = React.useRef<HTMLElement>(null);
  const [mobileNavEdges, setMobileNavEdges] = React.useState({
    left: false,
    right: false,
  });

  const visibleSections = React.useMemo(() => {
    if (!visibleSectionIds) return sections;
    const visibleSet = new Set(visibleSectionIds);
    return sections.filter((sec) => visibleSet.has(sec.id));
  }, [sections, visibleSectionIds]);

  const totalCount = sections.length;
  const visibleCount = visibleSections.length;

  const [activeSectionId, setActiveSectionId] = React.useState<string | null>(
    visibleSections[0]?.id ?? null
  );

  // Keep activeSectionId valid when filtered sections change
  React.useEffect(() => {
    if (visibleSections.length === 0) {
      setActiveSectionId(null);
      return;
    }
    setActiveSectionId((prev) =>
      prev && visibleSections.some((s) => s.id === prev)
        ? prev
        : visibleSections[0].id
    );
  }, [visibleSections]);

  // Track currently visible sections with IntersectionObserver
  React.useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      visibleSections.length === 0
    ) {
      return;
    }

    const visibleIds = visibleSections.map((s) => s.id);
    const intersecting = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        }
        const firstActive = visibleIds.find((id) => intersecting.has(id));
        if (firstActive) {
          setActiveSectionId(firstActive);
        }
      },
      {
        rootMargin: "-96px 0px -60% 0px",
        threshold: [0, 0.2],
      }
    );

    for (const id of visibleIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [visibleSections]);

  // Track horizontal overflow on mobile unit nav for scroll-edge fade
  const updateMobileNavEdges = React.useCallback(() => {
    const el = mobileNavRef.current;
    if (!el) return;
    const left = el.scrollLeft > 2;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setMobileNavEdges((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  }, []);

  React.useEffect(() => {
    const el = mobileNavRef.current;
    if (!el) return;
    updateMobileNavEdges();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateMobileNavEdges);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateMobileNavEdges]);

  const mobileNavMask = React.useMemo(() => {
    const { left, right } = mobileNavEdges;
    if (!left && !right) return undefined;
    if (left && right) {
      return "linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)";
    }
    if (right) {
      return "linear-gradient(to right, black 0px, black calc(100% - 20px), transparent)";
    }
    return "linear-gradient(to right, transparent, black 20px, black 100%)";
  }, [mobileNavEdges]);

  const handleBackToTop = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, []);

  const renderToc = (onSelect?: () => void) => {
    if (visibleSections.length === 0) {
      return (
        <p className="px-2.5 py-2 text-xs text-muted-foreground">
          No matching topics.
        </p>
      );
    }

    return (
      <nav aria-label="Table of contents" className="flex flex-col gap-1">
        {visibleSections.map((sec) => {
          const isActive = activeSectionId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={() => {
                setActiveSectionId(sec.id);
                onSelect?.();
              }}
              className={cn(
                "rounded-md border-l-2 px-2.5 py-1.5 text-sm transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] motion-reduce:active:scale-100",
                isActive
                  ? "border-l-primary bg-accent/60 font-medium text-foreground"
                  : "border-transparent text-muted-foreground hover:border-l-primary/60 hover:bg-muted hover:text-foreground"
              )}
            >
              {sec.part ? (
                <span className="block text-xs font-semibold uppercase tracking-wider text-primary/80">
                  {sec.part}
                </span>
              ) : null}
              <span className="line-clamp-2">{sec.title}</span>
            </a>
          );
        })}
      </nav>
    );
  };

  const showFooter = Boolean(prevUnit || nextUnit || totalCount > 0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 bg-background/75 backdrop-blur-xl backdrop-saturate-180">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {totalCount > 0 ? (
              <Sheet open={mobileTocOpen} onOpenChange={setMobileTocOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="size-8 sm:size-9 lg:hidden"
                    aria-label="Open table of contents"
                  >
                    <HugeiconsIcon icon={Menu01Icon} />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72">
                  <SheetHeader className="flex flex-row items-center justify-between pr-10">
                    <SheetTitle>Contents</SheetTitle>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {visibleCount} of {totalCount}
                    </span>
                  </SheetHeader>
                  <ScrollArea className="mt-4 h-[calc(100dvh-6rem)] pr-3">
                    {renderToc(() => setMobileTocOpen(false))}
                  </ScrollArea>
                </SheetContent>
              </Sheet>
            ) : null}

            <Link
              href="/"
              className="flex items-center gap-1.5 font-serif text-base font-semibold leading-none tracking-tight whitespace-nowrap sm:gap-2 sm:text-lg"
            >
              <HugeiconsIcon
                icon={BookOpen01Icon}
                className="size-4 shrink-0 text-primary"
              />
              <span>ChemNotes</span>
            </Link>

            <nav
              aria-label="Unit navigation"
              className="hidden items-center gap-1 sm:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeUnit === item.id;
                return (
                  <Button
                    key={item.id}
                    asChild
                    variant={isActive ? "secondary" : "ghost"}
                    size="sm"
                    className={
                      isActive
                        ? "border-b-2 border-primary font-medium text-foreground"
                        : undefined
                    }
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </Button>
                );
              })}
            </nav>
          </div>

          {onSearchChange ? (
            <div className="relative min-w-0 flex-1 max-w-[11.5rem] sm:max-w-none sm:w-64 sm:flex-none">
              <HugeiconsIcon
                icon={Search01Icon}
                className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                aria-label="Filter topics"
                placeholder="Filter topics..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="h-8 pl-8 pr-8 text-sm sm:h-9 [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery.length > 0 ? (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear filter"
                  className="absolute top-1/2 right-1.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <HugeiconsIcon icon={Cancel01Icon} className="size-3.5" />
                </button>
              ) : null}
              {totalCount > 0 ? (
                <span aria-live="polite" className="sr-only">
                  {visibleCount} of {totalCount} topics
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-border/60 to-transparent sm:hidden"
        />

        <nav
          ref={mobileNavRef}
          aria-label="Mobile unit navigation"
          onScroll={updateMobileNavEdges}
          style={
            mobileNavMask
              ? { maskImage: mobileNavMask, WebkitMaskImage: mobileNavMask }
              : undefined
          }
          className="flex items-center gap-1 overflow-x-auto px-4 py-1.5 sm:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeUnit === item.id;
            return (
              <Button
                key={item.id}
                asChild
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className={cn(
                  "shrink-0",
                  isActive &&
                    "border-b-2 border-primary font-medium text-foreground"
                )}
              >
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </Button>
            );
          })}
        </nav>

        <div
          aria-hidden="true"
          className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-border/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-full h-3 bg-gradient-to-b from-background/40 to-transparent"
        />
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
            totalCount > 0 ? "lg:grid-cols-[240px_1fr]" : "grid-cols-1"
          )}
        >
          {totalCount > 0 ? (
            <aside className="hidden lg:block">
              <div className="sticky top-20 flex max-h-[calc(100dvh-7rem)] flex-col rounded-lg border bg-card p-3">
                <div className="mb-2 flex shrink-0 items-center justify-between gap-2 px-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    On this page
                  </p>
                  <span
                    aria-live="polite"
                    className="text-xs tabular-nums text-muted-foreground"
                  >
                    {visibleCount} of {totalCount}
                  </span>
                </div>
                <div className="min-h-0 overflow-y-auto pr-1">
                  {renderToc()}
                </div>
              </div>
            </aside>
          ) : null}

          <main className="flex min-w-0 flex-col gap-6">
            {children}

            {showFooter ? (
              <footer className="mt-6 border-t border-border/60 pt-6">
                <nav
                  aria-label="Unit pagination"
                  className="flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex min-w-0 flex-1 justify-start">
                    {prevUnit ? (
                      <Button
                        asChild
                        variant="outline"
                        className="h-auto max-w-full justify-start gap-2.5 px-3.5 py-2.5 text-left"
                      >
                        <Link href={prevUnit.href}>
                          <HugeiconsIcon
                            icon={ArrowLeft01Icon}
                            className="size-4 shrink-0 text-muted-foreground"
                          />
                          <span className="flex min-w-0 flex-col">
                            <span className="text-xs font-normal text-muted-foreground">
                              Previous
                            </span>
                            <span className="truncate text-sm font-medium">
                              {prevUnit.label}
                            </span>
                          </span>
                        </Link>
                      </Button>
                    ) : null}
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleBackToTop}
                    className="shrink-0 text-muted-foreground hover:text-foreground"
                  >
                    <HugeiconsIcon
                      icon={ArrowUp01Icon}
                      data-icon="inline-start"
                    />
                    Back to top
                  </Button>

                  <div className="flex min-w-0 flex-1 justify-end">
                    {nextUnit ? (
                      <Button
                        asChild
                        variant="outline"
                        className="h-auto max-w-full justify-end gap-2.5 px-3.5 py-2.5 text-right"
                      >
                        <Link href={nextUnit.href}>
                          <span className="flex min-w-0 flex-col">
                            <span className="text-xs font-normal text-muted-foreground">
                              Next
                            </span>
                            <span className="truncate text-sm font-medium">
                              {nextUnit.label}
                            </span>
                          </span>
                          <HugeiconsIcon
                            icon={ArrowRight01Icon}
                            className="size-4 shrink-0 text-muted-foreground"
                          />
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </nav>
              </footer>
            ) : null}
          </main>
        </div>
      </div>
    </div>
  );
}

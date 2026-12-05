import { useDeferredValue, useMemo } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  QuickReviewQuiz,
  type QuizQuestion,
} from "@/components/study/QuickReviewQuiz";
import type { TocSection } from "@/components/study/StudyShell";
import {
  hasPart1Match,
  PART1_SECTION_KEYWORDS,
  Part1Nanotechnology,
} from "./Part1Nanotechnology";
import {
  hasPart2Match,
  PART2_SECTION_KEYWORDS,
  Part2Polymers,
} from "./Part2Polymers";

export const UNIT_2_SECTIONS: TocSection[] = [
  {
    id: "nano-fundamentals",
    title: "1. Fundamentals of Nanotechnology",
  },
  {
    id: "nano-classification",
    title: "2. Classification of Nanomaterials",
  },
  {
    id: "nano-properties",
    title: "3. Properties of Nano-scale Materials",
  },
  {
    id: "nano-applications",
    title: "4. Major Applications & Innovations",
  },
  {
    id: "polymer-fundamentals",
    title: "5. Fundamentals of Polymers",
  },
  {
    id: "polymer-classification",
    title: "6. Classification of Polymers",
  },
  {
    id: "polymer-properties",
    title: "7. Key Polymer Properties",
  },
  {
    id: "polymer-applications",
    title: "8. General Applications of Polymers",
  },
  {
    id: "biodegradable-polymers",
    title: "9. Biodegradable Polymers",
  },
  {
    id: "unit2-quiz",
    title: "Quick Review Questions",
  },
];

const UNIT_2_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "u2-q1",
    question:
      "Which of the following is a unique property of nanomaterials compared to bulk materials?",
    options: [
      { id: "a", label: "A) Low surface area" },
      { id: "b", label: "B) Reduced reactivity" },
      { id: "c", label: "C) Quantum effects" },
      { id: "d", label: "D) Higher melting point" },
    ],
    correctId: "c",
    explanation:
      "At the nanoscale (1–100 nm), quantum confinement, electron tunneling, and discrete energy levels dominate, altering electrical, optical, and magnetic behaviors.",
  },
  {
    id: "u2-q2",
    question: "Which of the following is a carbon-based nanomaterial?",
    options: [
      { id: "a", label: "A) Zinc oxide" },
      { id: "b", label: "B) Silver nanoparticles" },
      { id: "c", label: "C) Carbon nanotubes" },
      { id: "d", label: "D) Titanium dioxide" },
    ],
    correctId: "c",
    explanation:
      "Carbon nanotubes (SWCNTs and MWCNTs) are 1D carbon-based nanomaterials alongside fullerenes (0D), graphene (2D), and nanodiamonds.",
  },
  {
    id: "u2-q3",
    question: "The degree of polymerization is defined as:",
    options: [
      { id: "a", label: "A) Number of cross-links in a polymer" },
      { id: "b", label: "B) Number of monomers in a polymer chain" },
      { id: "c", label: "C) Weight of monomers in polymer" },
      { id: "d", label: "D) Density of polymer" },
    ],
    correctId: "b",
    explanation:
      "Degree of polymerization (DP or Xn) is the number of repeating monomer units in a polymer chain, calculated as DP = M / M0.",
  },
  {
    id: "u2-q4",
    question: "Which of the following affects the crystallinity of a polymer?",
    options: [
      { id: "a", label: "A) Chain regularity" },
      { id: "b", label: "B) Molecular weight" },
      { id: "c", label: "C) Side groups" },
      { id: "d", label: "D) All of the above" },
    ],
    correctId: "d",
    explanation:
      "Chain regularity (tacticity), chain branching/side groups, intermolecular forces, molecular weight, and cooling rate all influence how regularly polymer chains pack.",
  },
  {
    id: "u2-q5",
    question: "Nanosensors are primarily used for:",
    options: [
      { id: "a", label: "A) Food preservation" },
      { id: "b", label: "B) Health and environmental monitoring" },
      { id: "c", label: "C) Solar energy generation" },
      { id: "d", label: "D) Strengthening materials" },
    ],
    correctId: "b",
    explanation:
      "Chemical, biological, and physical nanosensors detect gases, pollutants, biomolecules, and physiological signals for health and environmental monitoring.",
  },
  {
    id: "u2-q6",
    question: "Polylactic acid (PLA) is an example of:",
    options: [
      { id: "a", label: "A) Thermoset plastic" },
      { id: "b", label: "B) Metal alloy" },
      { id: "c", label: "C) Biodegradable polymer" },
      { id: "d", label: "D) Nanomaterial sensor" },
    ],
    correctId: "c",
    explanation:
      "PLA is a synthetic biodegradable thermoplastic aliphatic polyester derived from renewable resources like corn starch, sugarcane, and cassava.",
  },
];

function matchesQuery(query: string, text: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return text.toLowerCase().includes(q);
}

function filterQuizQuestions(query: string): QuizQuestion[] {
  const q = query.trim().toLowerCase();
  if (!q) return UNIT_2_QUIZ_QUESTIONS;
  return UNIT_2_QUIZ_QUESTIONS.filter((item) => {
    const text = [
      typeof item.question === "string" ? item.question : "",
      ...item.options.map((o) => (typeof o.label === "string" ? o.label : "")),
      typeof item.explanation === "string" ? item.explanation : "",
      "quick review quiz questions",
    ]
      .join(" ")
      .toLowerCase();
    return text.includes(q);
  });
}

export function getVisibleUnit2SectionIds(query: string): string[] {
  const q = query.trim();
  if (!q) {
    return UNIT_2_SECTIONS.map((sec) => sec.id);
  }

  const sectionMatchers: Record<string, boolean> = {
    "nano-fundamentals": matchesQuery(q, PART1_SECTION_KEYWORDS.fundamentals),
    "nano-classification": matchesQuery(
      q,
      PART1_SECTION_KEYWORDS.classification
    ),
    "nano-properties": matchesQuery(q, PART1_SECTION_KEYWORDS.properties),
    "nano-applications": matchesQuery(q, PART1_SECTION_KEYWORDS.applications),
    "polymer-fundamentals": matchesQuery(q, PART2_SECTION_KEYWORDS.fundamentals),
    "polymer-classification": matchesQuery(
      q,
      PART2_SECTION_KEYWORDS.classification
    ),
    "polymer-properties": matchesQuery(q, PART2_SECTION_KEYWORDS.properties),
    "polymer-applications": matchesQuery(q, PART2_SECTION_KEYWORDS.generalApps),
    "biodegradable-polymers": matchesQuery(
      q,
      PART2_SECTION_KEYWORDS.biodegradable
    ),
    "unit2-quiz": filterQuizQuestions(q).length > 0,
  };

  return UNIT_2_SECTIONS.filter((sec) => sectionMatchers[sec.id]).map(
    (sec) => sec.id
  );
}

interface Unit2ViewProps {
  searchQuery?: string;
  onClearSearch?: () => void;
}

export function Unit2View({
  searchQuery = "",
  onClearSearch,
}: Unit2ViewProps) {
  const deferredQuery = useDeferredValue(searchQuery);
  const hasPart1 = hasPart1Match(deferredQuery);
  const hasPart2 = hasPart2Match(deferredQuery);

  const filteredQuestions = useMemo(
    () => filterQuizQuestions(deferredQuery),
    [deferredQuery]
  );

  const hasQuiz = filteredQuestions.length > 0;

  if (!hasPart1 && !hasPart2 && !hasQuiz) {
    return (
      <Alert>
        <AlertTitle>No matching topics</AlertTitle>
        <AlertDescription className="gap-2.5">
          <p>
            No sections or review questions in Unit 2 match &ldquo;
            {deferredQuery.trim() || searchQuery}&rdquo;. Try clearing or
            broadening your search filter.
          </p>
          {onClearSearch ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClearSearch}
            >
              Clear filter
            </Button>
          ) : null}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {hasPart1 ? <Part1Nanotechnology searchQuery={deferredQuery} /> : null}

      {hasPart1 && hasPart2 ? <Separator /> : null}

      {hasPart2 ? <Part2Polymers searchQuery={deferredQuery} /> : null}

      {(hasPart1 || hasPart2) && hasQuiz ? <Separator /> : null}

      {hasQuiz ? (
        <section
          id="unit2-quiz"
          className="study-section flex flex-col gap-4 scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
            Quick Review Questions
          </h2>

          <QuickReviewQuiz
            title="Unit 2 Quick Review"
            questions={filteredQuestions}
            storageKey="chemnotes-quiz-unit2"
          />
        </section>
      ) : null}
    </div>
  );
}

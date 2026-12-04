import { useDeferredValue } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  QuickReviewQuiz,
  type QuizQuestion,
} from "@/components/study/QuickReviewQuiz";
import type { TocSection } from "@/components/study/StudyShell";
import { hasPart1Match, Part1Nanotechnology } from "./Part1Nanotechnology";
import { hasPart2Match, Part2Polymers } from "./Part2Polymers";

export const UNIT_2_SECTIONS: TocSection[] = [
  {
    id: "nano-fundamentals",
    title: "1. Fundamentals of Nanotechnology",
    part: "Part I: Nanotechnology",
  },
  {
    id: "nano-classification",
    title: "2. Classification of Nanomaterials",
    part: "Part I: Nanotechnology",
  },
  {
    id: "nano-properties",
    title: "3. Properties of Nano-scale Materials",
    part: "Part I: Nanotechnology",
  },
  {
    id: "nano-applications",
    title: "4. Major Applications & Innovations",
    part: "Part I: Nanotechnology",
  },
  {
    id: "polymer-fundamentals",
    title: "5. Fundamentals of Polymers",
    part: "Part II: Polymers",
  },
  {
    id: "polymer-classification",
    title: "6. Classification of Polymers",
    part: "Part II: Polymers",
  },
  {
    id: "polymer-properties",
    title: "7. Key Polymer Properties",
    part: "Part II: Polymers",
  },
  {
    id: "polymer-applications",
    title: "8. General Applications of Polymers",
    part: "Part II: Polymers",
  },
  {
    id: "biodegradable-polymers",
    title: "9. Biodegradable Polymers",
    part: "Part II: Polymers",
  },
  {
    id: "unit2-quiz",
    title: "Quick Review Questions",
    part: "Part III: Review",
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

interface Unit2ViewProps {
  searchQuery?: string;
}

export function Unit2View({ searchQuery = "" }: Unit2ViewProps) {
  const deferredQuery = useDeferredValue(searchQuery);
  const q = deferredQuery.trim().toLowerCase();
  const hasPart1 = hasPart1Match(deferredQuery);
  const hasPart2 = hasPart2Match(deferredQuery);

  const filteredQuestions = q
    ? UNIT_2_QUIZ_QUESTIONS.filter((item) => {
        const text = [
          typeof item.question === "string" ? item.question : "",
          ...item.options.map((o) => (typeof o.label === "string" ? o.label : "")),
          typeof item.explanation === "string" ? item.explanation : "",
          "quick review quiz questions",
        ]
          .join(" ")
          .toLowerCase();
        return text.includes(q);
      })
    : UNIT_2_QUIZ_QUESTIONS;

  const hasQuiz = filteredQuestions.length > 0;

  if (!hasPart1 && !hasPart2 && !hasQuiz) {
    return (
      <Alert>
        <AlertTitle>No matching topics</AlertTitle>
        <AlertDescription>
          No sections or review questions in Unit 2 match &ldquo;{searchQuery}
          &rdquo;. Try clearing or broadening your search filter.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {hasPart1 ? <Part1Nanotechnology searchQuery={searchQuery} /> : null}

      {hasPart1 && hasPart2 ? <Separator /> : null}

      {hasPart2 ? <Part2Polymers searchQuery={searchQuery} /> : null}

      {(hasPart1 || hasPart2) && hasQuiz ? <Separator /> : null}

      {hasQuiz ? (
        <section id="unit2-quiz" className="flex flex-col gap-4 scroll-mt-20">
          <div className="flex flex-col gap-1">
            <Badge variant="outline" className="w-fit">
              Part III
            </Badge>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              Quick Review Questions
            </h2>
          </div>

          <QuickReviewQuiz
            title="Unit 2 Quick Review"
            questions={filteredQuestions}
          />
        </section>
      ) : null}
    </div>
  );
}

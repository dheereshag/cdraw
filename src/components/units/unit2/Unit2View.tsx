import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  QuickReviewQuiz,
  type QuizQuestion,
} from "@/components/study/QuickReviewQuiz";
import type { TocSection } from "@/components/study/StudyShell";
import { Part1Nanotechnology } from "./Part1Nanotechnology";
import { Part2Polymers } from "./Part2Polymers";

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

const PART1_KEYWORDS =
  "1 fundamentals nanotechnology nanoscale 1-100 nm scale reference 10^-9 surface area volume ratio quantum effects tunneling confinement size-dependent self-assembly molecular precision 2 classification nanomaterials dimensions 0d 1d 2d 3d graphene mxenes h-bn tmds mofs dendrimers fullerenes c60 carbon nanotubes swcnts mwcnts nanodiamonds pure metal au ag pt cu metal oxide monps tio2 zno fe2o3 fe3o4 cuo cu2o ag2o al2o3 ceo2 metal-doped composites organic polymeric nanospheres nanocapsules polymeric micelles quantum dots 3 properties nano-scale mechanical tensile strength cnts electrical electronic barium titanate perovskite piezoelectric optical beer-lambert surface plasmon resonance thermal graphene sio2 polycarbonate magnetic superparamagnetism mri chemical surface energy catalytic adsorption 4 major applications recent innovations nanoelectronics moore ballistic transport molecular electronics cnt-fets single-electron transistors sets coulomb blockade quantum dot qled nanowire zno inp si memristors nanomedicine targeted drug delivery liposomes dendrimers polymeric gold silica diagnostics imaging covid-19 cancer therapy epr active targeting doxil nanofibers silver nanosensors chemical biological biosensors physical co2 nox glucose wearables energy solar hydrogen fuel cells batteries environment water purification air remediation zero-valent iron consumer uv sunscreens industrial coatings nano-lubricants concrete";

const PART2_KEYWORDS =
  "5 fundamentals polymers monomer polymerization ethene polythene historical milestones natural dna rna proteins polysaccharides rubber thomas hancock charles goodyear vulcanization pvc 1838 polystyrene 1839 bakelite 1909 rayon 1911 herman staudinger 1919 functionality f=1 f=2 f>=3 monofunctional bifunctional polyfunctional linear cross-linked network 6 classification polymers origin source structure mode formation addition condensation thermal response molecular forces elastomers fibers tacticity isotactic syndiotactic atactic crystallinity polarity homo-chain hetero-chain linear cyclic branched network cross-linked thermoplastics thermosetting van der waals covalent teflon ptfe polyurethanes bakelite phenolic resins novolac resol formaldehyde 7 key polymer properties molecular weight degree of polymerization dp xn mn mw m0 56000 28 2000 flow viscosity commercial range crystallinity amorphous tacticity branching hdpe ldpe intermolecular forces hydrogen bonding nylon cooling rate x-ray diffraction xrd density differential scanning calorimetry dsc opaque transparent pmma polycarbonate pet 8 general applications polymers packaging automotive medical sutures prosthetics textiles electronics wire coatings construction agriculture pipes mulch 9 biodegradable polymers recent innovations natural starch cellulose chitosan synthetic pla pga pcl pbs microbial pha phb polylactic acid c3h4o2 corn starch sugarcane cassava polycondensation ring-opening 3d printing polyhydroxyalkanoates carbon-excess nitrogen phosphorus cupriavidus necator alcaligenes eutrophus bacillus megaterium fermentation cell harvesting extraction purification phv phbv pho phhx";

export function Unit2View({ searchQuery = "" }: Unit2ViewProps) {
  const q = searchQuery.trim().toLowerCase();
  const hasPart1 = !q || PART1_KEYWORDS.includes(q);
  const hasPart2 = !q || PART2_KEYWORDS.includes(q);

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

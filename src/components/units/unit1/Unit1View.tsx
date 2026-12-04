import * as React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Math } from "@/components/study/MathBlock";
import {
  QuickReviewQuiz,
  type QuizQuestion,
} from "@/components/study/QuickReviewQuiz";
import type { TocSection } from "@/components/study/StudyShell";
import { Part1IndustrialChemistry } from "./Part1IndustrialChemistry";
import { Part2FuelsEnergy } from "./Part2FuelsEnergy";
import { Part3GreenChemistryCCUS } from "./Part3GreenChemistryCCUS";

export const UNIT_1_SECTIONS: TocSection[] = [
  {
    id: "sec-1-fundamentals",
    title: "1. Fundamentals of Industrial Chemistry",
    part: "Part I: Industrial Chemistry",
  },
  {
    id: "sec-2-terminologies",
    title: "2. Key Terminologies & Process Modes",
    part: "Part I: Industrial Chemistry",
  },
  {
    id: "sec-3-integration",
    title: "3. Integration with Engineering Disciplines",
    part: "Part I: Industrial Chemistry",
  },
  {
    id: "sec-4-processes",
    title: "4. Basic Industrial Processes",
    part: "Part I: Industrial Chemistry",
  },
  {
    id: "sec-5-haber-bosch",
    title: "5. Case Study: Haber-Bosch Ammonia",
    part: "Part I: Industrial Chemistry",
  },
  {
    id: "sec-6-fuels",
    title: "6. Classification of Fuels",
    part: "Part II: Fuels & Energy",
  },
  {
    id: "sec-7-energy-sources",
    title: "7. Energy Sources: Renewable vs. Non-Renewable",
    part: "Part II: Fuels & Energy",
  },
  {
    id: "sec-8-green-chemistry",
    title: "8. Environmental & Green Chemistry",
    part: "Part III: Green Chemistry & CCUS",
  },
  {
    id: "sec-9-ccus",
    title: "9. Carbon Capture, Utilization & Storage (CCUS)",
    part: "Part III: Green Chemistry & CCUS",
  },
  {
    id: "sec-10-quiz",
    title: "Quick Review Questions",
    part: "Part IV: Review",
  },
];

const SECTION_KEYWORDS: Record<string, string> = {
  "sec-1-fundamentals":
    "fundamentals industrial chemistry historical evolution 18th 19th 20th 21st century lead chamber sulfuric acid haber bosch petrochemicals polymers pharmaceuticals scope scale-up agriculture textiles energy",
  "sec-2-terminologies":
    "key terminologies process modes feedstock catalyst homogeneous heterogeneous biocatalysts enzymes reactor cstr yield percentage formula by-product glycerol saponification batch continuous",
  "sec-3-integration":
    "integration engineering disciplines chemical automobile mechanical civil biotechnology biomedical food technology mechatronics robotics electrical electronics cvd catalytic converters cement geopolymers fermentation",
  "sec-4-processes":
    "basic industrial processes unit operations physical mechanical crushing grinding screening sieving filtration sedimentation centrifugation heat transfer evaporation distillation drying crystallization mass transfer absorption adsorption extraction leaching unit processes chemical nitration sulfonation halogenation hydrogenation oxidation reduction polymerization hydrolysis",
  "sec-5-haber-bosch":
    "industrial case study ammonia production haber-bosch haber bosch process nitrogen hydrogen iron catalyst promoters steam reforming water-gas shift equilibrium exothermic fertilizers urea tnt refrigeration",
  "sec-6-fuels":
    "classification fuels fossil coal anthracite bituminous lignite peat petroleum crude oil black gold natural gas methane biofuels biodiesel bioethanol biomethanol synthetic synfuels ctl gtl btl coal-to-liquid gas-to-liquid biomass-to-liquid waste-to-fuel fischer-tropsch mtg pyrolysis fermentation e-fuels electro-fuels hydrogen carbon-neutral syngas sng kerosene diesel gasoline briquettes pellets algal cellulosic sasol",
  "sec-7-energy-sources":
    "energy sources renewable non-renewable solar wind hydropower biomass geothermal coal petroleum natural gas nuclear uranium thorium sustainability pollution cost",
  "sec-8-green-chemistry":
    "environmental green chemistry 12 principles prevention atom economy less hazardous synthesis safer chemicals solvents supercritical co2 energy efficiency renewable feedstocks reduce derivatives catalysis degradation real-time analysis inherently safer significance applications challenges",
  "sec-9-ccus":
    "carbon capture utilization storage ccus net zero 2050 value chain compression transport geological storage saline aquifers post-combustion pre-combustion oxy-fuel chemical absorption amines mea physical adsorption zeolites mofs membrane separation cryogenic distillation biological fixation eor urea mineralization synthetic fuels algae dac direct air capture climeworks electrochemical bio-ccus blue hydrogen",
  "sec-10-quiz":
    "quick review questions quiz practice test unit operation process petrochemical crude oil nitration fossil biofuels synthetic green chemistry solvent supercritical co2 ccus power generation",
};

const UNIT_1_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "u1-q1",
    question:
      "Which of the following is NOT a unit operation in industrial chemistry?",
    options: [
      { id: "a", label: "a) Filtration" },
      { id: "b", label: "b) Distillation" },
      { id: "c", label: "c) Oxidation" },
      { id: "d", label: "d) Drying" },
    ],
    correctId: "c",
    explanation:
      "Oxidation is a unit process (chemical transformation), whereas filtration, distillation, and drying are physical unit operations.",
  },
  {
    id: "u1-q2",
    question:
      "Which raw material is primarily used in the petrochemical industry?",
    options: [
      { id: "a", label: "a) Iron ore" },
      { id: "b", label: "b) Crude oil" },
      { id: "c", label: "c) Limestone" },
      { id: "d", label: "d) Bauxite" },
    ],
    correctId: "b",
    explanation:
      "Crude oil (petroleum) is the primary feedstock refined into fuels and petrochemical intermediates.",
  },
  {
    id: "u1-q3",
    question: "Which of the following is an example of a unit process?",
    options: [
      { id: "a", label: "A) Filtration" },
      { id: "b", label: "B) Distillation" },
      { id: "c", label: "C) Nitration" },
      { id: "d", label: "D) Crystallization" },
    ],
    correctId: "c",
    explanation:
      "Nitration is a chemical transformation introducing a nitro group, while the others are physical unit operations.",
  },
  {
    id: "u1-q4",
    question:
      "Which type of fuel is formed from the remains of dead plants and animals over millions of years?",
    options: [
      { id: "a", label: "A) Biofuels" },
      { id: "b", label: "B) Fossil Fuels" },
      { id: "c", label: "C) Synthetic Fuels" },
    ],
    correctId: "b",
    explanation:
      "Fossil fuels (coal, petroleum, natural gas) form over millions of years from buried organic remains.",
  },
  {
    id: "u1-q5",
    question:
      "Which of the following fuels is produced from biological sources such as plants and animal waste?",
    options: [
      { id: "a", label: "A) Fossil Fuels" },
      { id: "b", label: "B) Biofuels" },
      { id: "c", label: "C) Synthetic Fuels" },
    ],
    correctId: "b",
    explanation:
      "Biofuels (biodiesel, bioethanol, biomethanol) are renewable fuels derived from biomass.",
  },
  {
    id: "u1-q6",
    question:
      "Which type of fuel is artificially made through chemical processes or conversion of natural resources?",
    options: [
      { id: "a", label: "A) Fossil Fuels" },
      { id: "b", label: "B) Biofuels" },
      { id: "c", label: "C) Synthetic Fuels" },
    ],
    correctId: "c",
    explanation:
      "Synthetic fuels (synfuels) are manufactured via chemical processes such as Fischer-Tropsch, MTG, or pyrolysis.",
  },
  {
    id: "u1-q7",
    question: "Which of the following is NOT a principle of green chemistry?",
    options: [
      { id: "a", label: "A) Prevention of waste" },
      { id: "b", label: "B) Use of renewable feedstocks" },
      { id: "c", label: "C) Maximize hazardous byproducts" },
      { id: "d", label: "D) Design safer chemicals" },
    ],
    correctId: "c",
    explanation:
      "Green chemistry aims to minimize or eliminate hazardous substances and waste, never maximize hazardous byproducts.",
  },
  {
    id: "u1-q8",
    question: "Which of the following is a green solvent?",
    options: [
      { id: "a", label: "A) Benzene" },
      { id: "b", label: "B) Toluene" },
      {
        id: "c",
        label: (
          <>
            C) Supercritical <Math tex="\text{CO}_2" />
          </>
        ),
      },
      { id: "d", label: "D) Chloroform" },
    ],
    correctId: "c",
    explanation:
      "Supercritical carbon dioxide is a benign, non-toxic alternative to hazardous organic solvents.",
  },
  {
    id: "u1-q9",
    question: "What does CCUS stand for?",
    options: [
      { id: "a", label: "a) Carbon Capture, Usage, and Storage" },
      { id: "b", label: "b) Carbon Capture, Utilization, and Storage" },
      { id: "c", label: "c) Carbon Control, Usage, and Safety" },
      { id: "d", label: "d) Carbon Conservation, Utilization, and Safety" },
    ],
    correctId: "b",
    explanation:
      "CCUS stands for Carbon Capture, Utilization, and Storage.",
  },
  {
    id: "u1-q10",
    question: "Which gas is primarily captured in CCUS technologies?",
    options: [
      { id: "a", label: "a) Oxygen" },
      { id: "b", label: "b) Nitrogen" },
      {
        id: "c",
        label: (
          <>
            c) Carbon Dioxide (<Math tex="\text{CO}_2" />)
          </>
        ),
      },
      { id: "d", label: "d) Methane" },
    ],
    correctId: "c",
    explanation:
      "CCUS targets carbon dioxide (CO₂) from large point sources and ambient air.",
  },
  {
    id: "u1-q11",
    question: (
      <>
        Which sector is the largest emitter of <Math tex="\text{CO}_2" />{" "}
        targeted by CCUS?
      </>
    ),
    options: [
      { id: "a", label: "a) Agriculture" },
      { id: "b", label: "b) Transportation" },
      { id: "c", label: "c) Power Generation" },
      { id: "d", label: "d) Residential" },
    ],
    correctId: "c",
    explanation:
      "Power generation is the largest stationary point-source emitter targeted by CCUS technologies.",
  },
];

interface Unit1ViewProps {
  searchQuery?: string;
}

export function Unit1View({ searchQuery = "" }: Unit1ViewProps) {
  const deferredQuery = React.useDeferredValue(searchQuery);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const visibleSectionIds = React.useMemo(() => {
    if (!normalizedQuery) {
      return new Set(UNIT_1_SECTIONS.map((s) => s.id));
    }
    const matching = new Set<string>();
    for (const sec of UNIT_1_SECTIONS) {
      const haystack = `${sec.title} ${sec.part ?? ""} ${
        SECTION_KEYWORDS[sec.id] ?? ""
      }`.toLowerCase();
      if (haystack.includes(normalizedQuery)) {
        matching.add(sec.id);
      }
    }
    return matching;
  }, [normalizedQuery]);

  const isSectionVisible = React.useCallback(
    (id: string) => visibleSectionIds.has(id),
    [visibleSectionIds]
  );

  const hasAnyMatches = visibleSectionIds.size > 0;

  return (
    <div className="flex flex-col gap-8">
      {!hasAnyMatches ? (
        <Alert>
          <AlertTitle>No matching topics</AlertTitle>
          <AlertDescription>
            <p>
              No Unit 1 sections matched &ldquo;{searchQuery}&rdquo;. Try a
              different keyword such as &ldquo;Haber-Bosch&rdquo;,
              &ldquo;biofuels&rdquo;, &ldquo;CCUS&rdquo;, or &ldquo;green
              chemistry&rdquo;.
            </p>
          </AlertDescription>
        </Alert>
      ) : null}

      <Part1IndustrialChemistry isSectionVisible={isSectionVisible} />
      <Part2FuelsEnergy isSectionVisible={isSectionVisible} />
      <Part3GreenChemistryCCUS isSectionVisible={isSectionVisible} />

      {isSectionVisible("sec-10-quiz") ? (
        <section id="sec-10-quiz" className="scroll-mt-20 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline">Part IV</Badge>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              Quick Review Questions
            </h2>
          </div>
          <QuickReviewQuiz
            title="Unit 1 Quick Review Quiz"
            questions={UNIT_1_QUIZ_QUESTIONS}
          />
        </section>
      ) : null}
    </div>
  );
}

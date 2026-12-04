import * as React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Math } from "@/components/study/MathBlock";
import {
  QuickReviewQuiz,
  type QuizQuestion,
} from "@/components/study/QuickReviewQuiz";
import type { TocSection } from "@/components/study/StudyShell";
import { Search } from "lucide-react";
import { BoilersDisinfection } from "./BoilersDisinfection";
import { SofteningMethods } from "./SofteningMethods";
import { WaterPropertiesHardness } from "./WaterPropertiesHardness";

export const UNIT_3_SECTIONS: TocSection[] = [
  {
    id: "water-structure",
    title: "1. Structure & Physical Properties of Water",
    part: "Fundamentals",
  },
  {
    id: "hard-soft-water",
    title: "2. Hard vs. Soft Water & Types of Hardness",
    part: "Fundamentals",
  },
  {
    id: "estimation-units",
    title: "3. Estimation & Units of Hardness",
    part: "Analysis",
  },
  {
    id: "softening-methods",
    title: "4. Water Softening Methods",
    part: "Treatment",
  },
  {
    id: "boiler-feed-water",
    title: "5. Boiler Feed Water & Boiler Troubles",
    part: "Industrial",
  },
  {
    id: "disinfection",
    title: "6. Disinfection (Removal of Microorganisms)",
    part: "Treatment",
  },
  {
    id: "quick-review",
    title: "7. Quick Review Questions",
    part: "Review",
  },
];

const SECTION_SEARCH_INDEX: Record<string, string> = {
  "water-structure":
    "structure physical properties water h2o polar hydrogen bonds molecular geometry 95.8 pm 104.45 isotopic forms protium deuterium tritium molar mass 18.0151 melting boiling point 0 100 maximum density 3.98 0.99701 vapour pressure 23.75 torr heat fusion vaporization formation entropy viscosity centipoise surface tension dynes",
  "hard-soft-water":
    "hard water soft water types hardness lather soap calcium ca2+ magnesium mg2+ mineral content residue spots taste drinking groundwater rainwater temporary carbonate bicarbonates ca(hco3)2 mg(hco3)2 boiling precipitation mg(oh)2 permanent non-carbonate chlorides sulphates nitrates washing soda",
  "estimation-units":
    "estimation units hardness soap titration edta principle ph 10 nh4cl nh4oh eriochrome black-t ebt wine-red metal-edta blue caco3 equivalents molecular weight 100 50 parts per million ppm mg/l degree french fr degree clark cl 70000 grain gallon meq/l milli-equivalents conversion",
  "softening-methods":
    "water softening methods lime-soda process cold hot ca(oh)2 na2co3 temperature reaction speed coagulants alum al2(so4)3 sodium aluminate filtration dissolved gases residual hardness 50-60 15-30 capacity equipment wood-fibre sand filter zeolite permutit boiling stone na2o al2o3 sio2 h2o na2ze natural natrolite synthetic porous gel regeneration nacl brine caze mgze turbidity mn2+ fe2+ mineral acids ion-exchange resin de-ionization demineralization cation amberlite ir-120 dowex-50 h+ anion amberlite-400 dowex-3 oh- naoh neutralization degasification high-pressure boilers",
  "boiler-feed-water":
    "boiler feed water troubles turbidity oil dissolved salts gases o2 co2 caustic embrittlement scale sludge formation soft loose slimy hard sticky adherent cacl2 mgcl2 mgso4 mgco3 caso4 mg(oh)2 caco3 casio3 explosions boiler corrosion fe(oh)2 fe2o3 carbonic acid h2co3 hcl fecl2 continuous cycle",
  disinfection:
    "disinfection removal microorganisms pathogens coagulation sedimentation filtration chlorination cl2 gas oxidizing enzyme hocl hcl ocl- ph-dependent bleaching powder ca(ocl)2 available chlorine ca(oh)2 ozonation o3 strongest oxidant electric arc venturi injector ozone contactor cell wall taste odor",
  "quick-review":
    "quick review questions quiz permanent hardness ions chlorides sulphates zeolite process",
};

const UNIT_3_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "u3-q1",
    question: "Which ions cause permanent hardness in water?",
    options: [
      {
        id: "A",
        label: (
          <span>
            A) <Math tex="\text{Ca}^{2+}" /> and <Math tex="\text{Mg}^{2+}" />{" "}
            (from bicarbonates)
          </span>
        ),
      },
      {
        id: "B",
        label: (
          <span>
            B) <Math tex="\text{Na}^+" /> and <Math tex="\text{K}^+" />
          </span>
        ),
      },
      {
        id: "C",
        label: (
          <span>
            C) <Math tex="\text{Ca}^{2+}" /> and <Math tex="\text{Mg}^{2+}" />{" "}
            (from chlorides and sulphates)
          </span>
        ),
      },
      {
        id: "D",
        label: (
          <span>
            D) <Math tex="\text{Fe}^{2+}" /> and <Math tex="\text{Al}^{3+}" />
          </span>
        ),
      },
    ],
    correctId: "C",
    explanation: (
      <span>
        Permanent (non-carbonate) hardness is caused by dissolved chlorides (
        <Math tex="\text{Cl}^-" />
        ), sulphates (<Math tex="\text{SO}_4^{2-}" />
        ), and nitrates (<Math tex="\text{NO}_3^-" />) of{" "}
        <Math tex="\text{Ca}^{2+}" /> and <Math tex="\text{Mg}^{2+}" />.
        Bicarbonates cause temporary hardness.
      </span>
    ),
  },
  {
    id: "u3-q2",
    question: "Which method uses zeolite for water softening?",
    options: [
      { id: "A", label: "A) Lime-Soda Process" },
      { id: "B", label: "B) Ion-Exchange Method" },
      { id: "C", label: "C) Zeolite Process" },
      { id: "D", label: "D) EDTA Method" },
    ],
    correctId: "C",
    explanation: (
      <span>
        The Zeolite (Permutit) Process uses hydrated sodium alumino-silicate (
        <Math tex="\text{Na}_2\text{Ze}" />) to exchange{" "}
        <Math tex="\text{Na}^+" /> ions for <Math tex="\text{Ca}^{2+}" /> and{" "}
        <Math tex="\text{Mg}^{2+}" /> ions in hard water.
      </span>
    ),
  },
];

function getMatchingSofteningTab(
  query: string
): "lime-soda" | "zeolite" | "ion-exchange" {
  const q = query.trim().toLowerCase();
  if (!q) return "lime-soda";
  if (q.includes("zeolite") || q.includes("permutit") || q.includes("brine")) {
    return "zeolite";
  }
  if (
    q.includes("ion") ||
    q.includes("resin") ||
    q.includes("amberlite") ||
    q.includes("dowex") ||
    q.includes("demineral") ||
    q.includes("degasif")
  ) {
    return "ion-exchange";
  }
  return "lime-soda";
}

interface Unit3ViewProps {
  searchQuery?: string;
}

export function Unit3View({ searchQuery = "" }: Unit3ViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleSections = React.useMemo(() => {
    if (!normalizedQuery) {
      return new Set(UNIT_3_SECTIONS.map((s) => s.id));
    }
    const matching = UNIT_3_SECTIONS.filter((sec) => {
      const titleMatch = sec.title.toLowerCase().includes(normalizedQuery);
      const partMatch = sec.part?.toLowerCase().includes(normalizedQuery);
      const contentMatch =
        SECTION_SEARCH_INDEX[sec.id]?.includes(normalizedQuery) ?? false;
      return titleMatch || partMatch || contentMatch;
    }).map((s) => s.id);
    return new Set(matching);
  }, [normalizedQuery]);

  const showWaterProperties =
    visibleSections.has("water-structure") ||
    visibleSections.has("hard-soft-water") ||
    visibleSections.has("estimation-units");
  const showSoftening = visibleSections.has("softening-methods");
  const showBoilersDisinfection =
    visibleSections.has("boiler-feed-water") ||
    visibleSections.has("disinfection");
  const showQuickReview = visibleSections.has("quick-review");

  const hasAnyMatch = visibleSections.size > 0;

  return (
    <div className="flex flex-col gap-6">
      {!hasAnyMatch ? (
        <Alert>
          <Search />
          <AlertTitle>No matching topics</AlertTitle>
          <AlertDescription>
            No sections in Unit 3 matched &ldquo;{searchQuery}&rdquo;. Try
            clearing the filter or searching for terms like &ldquo;EDTA&rdquo;,
            &ldquo;zeolite&rdquo;, &ldquo;scale&rdquo;, or
            &ldquo;ozonation&rdquo;.
          </AlertDescription>
        </Alert>
      ) : null}

      {showWaterProperties ? (
        <WaterPropertiesHardness visibleSections={visibleSections} />
      ) : null}

      {showSoftening ? (
        <SofteningMethods
          defaultTab={getMatchingSofteningTab(normalizedQuery)}
        />
      ) : null}

      {showBoilersDisinfection ? (
        <BoilersDisinfection visibleSections={visibleSections} />
      ) : null}

      {showQuickReview ? (
        <section id="quick-review" className="scroll-mt-20">
          <QuickReviewQuiz
            title="7. Quick Review Questions"
            questions={UNIT_3_QUIZ_QUESTIONS}
          />
        </section>
      ) : null}
    </div>
  );
}

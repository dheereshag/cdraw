import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Math } from "@/components/study/MathBlock";
import {
  QuickReviewQuiz,
  type QuizQuestion,
} from "@/components/study/QuickReviewQuiz";
import type { TocSection } from "@/components/study/StudyShell";
import { BoilersDisinfection } from "./BoilersDisinfection";
import { SofteningMethods } from "./SofteningMethods";
import { WaterPropertiesHardness } from "./WaterPropertiesHardness";

export const UNIT_3_SECTIONS: TocSection[] = [
  {
    id: "water-structure",
    title: "1. Structure & Physical Properties of Water",
  },
  {
    id: "hard-soft-water",
    title: "2. Hard vs. Soft Water & Types of Hardness",
  },
  {
    id: "estimation-units",
    title: "3. Estimation & Units of Hardness",
  },
  {
    id: "softening-methods",
    title: "4. Water Softening Methods",
  },
  {
    id: "boiler-feed-water",
    title: "5. Boiler Feed Water & Boiler Troubles",
  },
  {
    id: "disinfection",
    title: "6. Disinfection (Removal of Microorganisms)",
  },
  {
    id: "quick-review",
    title: "7. Quick Review Questions",
  },
];

const SECTION_SEARCH_INDEX: Record<string, string> = {
  "water-structure":
    "structure physical properties water h2o polar covalent hydrogen bonds solvent thermal unique molecular geometry 95.8 pm 104.45 isotopic forms protium deuterium tritium proton neutron molar mass 18.0151 melting boiling point 0 100 maximum density 3.98 0.99701 vapour pressure 23.75 torr heat fusion vaporization formation entropy viscosity centipoise surface tension dynes",
  "hard-soft-water":
    "hard water soft water types hardness lather soap calcium ca2+ magnesium mg2+ mineral content residue spots taste drinking groundwater rainwater treated temporary carbonate bicarbonates ca(hco3)2 mg(hco3)2 boiling precipitation mg(oh)2 permanent non-carbonate chlorides sulphates nitrates washing soda lime-soda zeolite ion-exchange",
  "estimation-units":
    "estimation units hardness soap titration edta principle ph 10 nh4cl nh4oh eriochrome black-t ebt wine-red metal-edta blue caco3 equivalents molecular weight 100 50 chemical equivalent parts per million ppm mg/l degree french fr degree clark cl 70000 grain gallon meq/l milli-equivalents conversion",
  "softening-methods":
    "water softening methods lime-soda process cold hot ca(oh)2 na2co3 temperature reaction speed coagulants alum al2(so4)3 sodium aluminate filtration dissolved gases residual hardness 50-60 15-30 capacity equipment mixing settling wood-fibre superheated steam conical sedimentation sand filter economical alkaline sludge disposal skilled supervision zeolite permutit boiling stone na2o al2o3 sio2 h2o na2ze natural natrolite synthetic porous gel regeneration nacl brine caze mgze turbidity clogs mn2+ fe2+ mineral acids ion-exchange resin de-ionization deionization demineralization cation styrene-divinylbenzene amberlite ir-120 dowex-50 h+ dilute acid anion amine-formaldehyde quaternary ammonium amberlite-400 dowex-3 oh- naoh neutralization degasification degasifier vacuum high-pressure boilers",
  "boiler-feed-water":
    "boiler feed water troubles turbidity oil dissolved salts gases o2 co2 caustic embrittlement evaporation scale sludge formation soft loose slimy hard sticky adherent cacl2 mgcl2 mgso4 mgco3 caso4 mg(oh)2 caco3 casio3 explosions boiler corrosion electrochemical ferrous ferric rust fe(oh)2 fe2o3 carbonic acid h2co3 hydrolysis hcl fecl2 continuous cycle",
  disinfection:
    "disinfection removal microorganisms pathogens coagulation sedimentation filtration chlorination cl2 gas oxidizing enzyme hypochlorous hocl hcl ocl- ph-dependent bleaching powder ca(ocl)2 available chlorine ca(oh)2 ozonation o3 strongest oxidant electric arc oxygen radicals venturi injector ozone contactor cell wall germicidal bacteria viruses taste odor organic inorganic",
  "quick-review":
    "quick review questions quiz permanent hardness ions bicarbonates chlorides sulphates zeolite process lime-soda ion-exchange edta",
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
  if (
    q.includes("zeolite") ||
    q.includes("permutit") ||
    q.includes("brine") ||
    q.includes("natrolite") ||
    q.includes("na2ze") ||
    q.includes("boiling stone")
  ) {
    return "zeolite";
  }
  if (
    q.includes("ion") ||
    q.includes("resin") ||
    q.includes("cation") ||
    q.includes("anion") ||
    q.includes("amberlite") ||
    q.includes("dowex") ||
    q.includes("demineral") ||
    q.includes("de-ion") ||
    q.includes("deion") ||
    q.includes("degasif") ||
    q.includes("naoh") ||
    q.includes("vacuum")
  ) {
    return "ion-exchange";
  }
  return "lime-soda";
}

export function getVisibleUnit3SectionIds(query: string): string[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return UNIT_3_SECTIONS.map((s) => s.id);
  }
  return UNIT_3_SECTIONS.filter((sec) => {
    const titleMatch = sec.title.toLowerCase().includes(normalizedQuery);
    const contentMatch =
      SECTION_SEARCH_INDEX[sec.id]?.includes(normalizedQuery) ?? false;
    return titleMatch || contentMatch;
  }).map((s) => s.id);
}

interface Unit3ViewProps {
  searchQuery?: string;
  onClearSearch?: () => void;
}

export function Unit3View({
  searchQuery = "",
  onClearSearch,
}: Unit3ViewProps) {
  const deferredQuery = React.useDeferredValue(searchQuery);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const visibleSections = React.useMemo(
    () => new Set(getVisibleUnit3SectionIds(deferredQuery)),
    [deferredQuery]
  );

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
          <HugeiconsIcon icon={Search01Icon} />
          <AlertTitle>No matching topics</AlertTitle>
          <AlertDescription className="gap-3">
            <p>
              No sections in Unit 3 matched &ldquo;{searchQuery}&rdquo;. Try
              clearing the filter or searching for terms like &ldquo;EDTA&rdquo;,
              &ldquo;zeolite&rdquo;, &ldquo;scale&rdquo;, or
              &ldquo;ozonation&rdquo;.
            </p>
            {onClearSearch ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClearSearch}
              >
                <HugeiconsIcon icon={Cancel01Icon} data-icon="inline-start" />
                Clear filter
              </Button>
            ) : null}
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
        <section
          id="quick-review"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20 flex flex-col gap-4"
        >
          <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
            7. Quick Review Questions
          </h2>
          <QuickReviewQuiz
            title="Unit 3 Quick Review"
            questions={UNIT_3_QUIZ_QUESTIONS}
            storageKey="chemnotes-quiz-unit3"
          />
        </section>
      ) : null}
    </div>
  );
}

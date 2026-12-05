import * as React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/study/DataTable";
import { FormulaBlock, Math } from "@/components/study/MathBlock";
import { InkHighlight } from "@/components/study/SketchCanvas";
import {
  BatchVsContinuousSketch,
  HaberBoschLoopSketch,
  UnitOpsVsProcessesSketch,
} from "./Unit1Sketches";

export interface Unit1PartProps {
  isSectionVisible?: (sectionId: string) => boolean;
}

const HISTORICAL_ERAS = [
  {
    era: "18th Century",
    detail:
      "Birth of chemical manufacturing during the Industrial Revolution (e.g., sulfuric acid via the lead chamber process).",
  },
  {
    era: "19th Century",
    detail:
      "Development of synthetic dyes, fertilizers, and explosives (e.g., Haber-Bosch process for ammonia).",
  },
  {
    era: "20th Century",
    detail: "Rise of petrochemicals, polymers, and pharmaceuticals.",
  },
  {
    era: "21st Century",
    detail:
      "Transition toward green and sustainable chemistry (biofuels, CCUS, green hydrogen).",
  },
];

const DISCIPLINES = [
  {
    name: "Chemical Engineering",
    description: (
      <>
        Reactor/distillation design, catalysis, process optimization (e.g.,
        Haber-Bosch, <Math tex="\text{H}_2\text{SO}_4" /> production).
      </>
    ),
  },
  {
    name: "Automobile Engineering",
    description: (
      <>
        Fuels, lubricants, batteries, hydrogen fuel cells, coatings, and
        emission control (e.g., <Math tex="\text{Pt}" />
        -based catalytic converters reducing <Math tex="\text{NO}_x" /> and{" "}
        <Math tex="\text{CO}" />
        ).
      </>
    ),
  },
  {
    name: "Mechanical Engineering",
    description:
      "Corrosion-resistant materials, coolants, lubricants, heat exchangers, boilers, and anti-corrosive turbine coatings.",
  },
  {
    name: "Civil Engineering",
    description:
      "Cement chemistry (pozzolanic reactions), concrete additives, geopolymers, asphalt, waterproofing polymers, and soil stabilization.",
  },
  {
    name: "Biotechnology & Biomedical",
    description:
      "Biocatalysts, industrial fermentation (bioethanol, insulin, antibiotics), vaccines, biopolymers, and biosensors.",
  },
  {
    name: "Food Technology",
    description:
      "Preservatives, emulsifiers, flavorings, packaging, and microbial fermentation (e.g., citric acid).",
  },
  {
    name: "Mechatronics & Robotics",
    description:
      "Smart materials, chemical sensors, actuators, and lithium-ion battery chemistry.",
  },
  {
    name: "Electrical & Electronics",
    description:
      "Semiconductors, PCBs, electroplating, etching, dielectric fluids, and silicon wafer production via Chemical Vapor Deposition (CVD).",
  },
];

const BATCH_VS_CONTINUOUS_ROWS: React.ReactNode[][] = [
  [
    <strong>Operation</strong>,
    "Uninterrupted, ongoing operation",
    "Distinct cycles with defined start/end points",
  ],
  [
    <strong>Material Flow</strong>,
    "Constant flow through the system",
    "Added and processed in discrete batches",
  ],
  [
    <strong>Control &amp; Efficiency</strong>,
    "Highly automated; higher efficiency",
    "More manual intervention; downtime lowers efficiency",
  ],
  [
    <strong>Flexibility</strong>,
    "Less flexible to product changes",
    "Highly flexible to product changes",
  ],
  [
    <strong>Examples</strong>,
    <>
      Oil refining, ammonia/
      <Math tex="\text{H}_2\text{SO}_4" /> production, soft drinks
    </>,
    "Pharmaceuticals, paint manufacturing, bread baking",
  ],
];

const UNIT_PROCESSES_ROWS: React.ReactNode[][] = [
  [
    <strong>Nitration</strong>,
    <>
      Introduces <Math tex="-\text{NO}_2" /> using{" "}
      <Math tex="\text{HNO}_3 + \text{H}_2\text{SO}_4" />
    </>,
    "Benzene → Nitrobenzene",
    "Dyes, explosives (TNT), drugs",
  ],
  [
    <strong>Sulfonation</strong>,
    <>
      Introduces <Math tex="-\text{SO}_3\text{H}" /> using conc.{" "}
      <Math tex="\text{H}_2\text{SO}_4" /> or oleum
    </>,
    "Benzene → Benzenesulfonic acid",
    "Detergents, dyes, sulfa drugs",
  ],
  [
    <strong>Halogenation</strong>,
    <>
      Substitutes <Math tex="\text{H}" /> with <Math tex="\text{Cl}" />,{" "}
      <Math tex="\text{Br}" />, etc.
    </>,
    <Math tex="\text{CH}_4 + \text{Cl}_2 \xrightarrow{\text{sunlight}} \text{CH}_3\text{Cl} + \text{HCl}" />,
    "Plastics (PVC), agrochemicals, solvents",
  ],
  [
    <strong>Hydrogenation</strong>,
    <>
      Adds <Math tex="\text{H}_2" /> to unsaturated compounds (
      <Math tex="\text{Ni}" />, <Math tex="\text{Pd}" /> catalyst)
    </>,
    "Vegetable oil → Ghee (vanaspati)",
    "Food industry, fuel processing, petrochemicals",
  ],
  [
    <strong>Oxidation</strong>,
    <>
      Adds <Math tex="\text{O}_2" /> or removes <Math tex="\text{H}_2" /> (
      <Math tex="\text{KMnO}_4" />, <Math tex="\text{CrO}_3" />,{" "}
      <Math tex="\text{O}_2" />)
    </>,
    "Ethanol → Acetaldehyde",
    "Organic synthesis, wastewater treatment",
  ],
  [
    <strong>Reduction</strong>,
    <>
      Adds <Math tex="\text{H}_2" /> or removes <Math tex="\text{O}_2" /> (e.g.,{" "}
      <Math tex="\text{Sn}/\text{HCl}" />)
    </>,
    "Nitrobenzene → Aniline",
    "Amines, dyes, pharmaceuticals",
  ],
  [
    <strong>Polymerization</strong>,
    "Links monomers into macromolecules (addition/condensation)",
    "Ethylene → Polyethylene",
    "Plastics, rubbers, synthetic fibers",
  ],
  [
    <strong>Hydrolysis</strong>,
    "Breaks chemical bonds using water",
    "Esters + Water → Acids + Alcohols",
    "Saponification, biomass breakdown",
  ],
];

export function Part1IndustrialChemistry({
  isSectionVisible = () => true,
}: Unit1PartProps) {
  const showSec1 = isSectionVisible("sec-1-fundamentals");
  const showSec2 = isSectionVisible("sec-2-terminologies");
  const showSec3 = isSectionVisible("sec-3-integration");
  const showSec4 = isSectionVisible("sec-4-processes");
  const showSec5 = isSectionVisible("sec-5-haber-bosch");

  if (!showSec1 && !showSec2 && !showSec3 && !showSec4 && !showSec5) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      {showSec1 ? (
        <section
          id="sec-1-fundamentals"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  1. Fundamentals of Industrial Chemistry
                </h2>
              </CardTitle>
              <CardDescription>
                Definition, historical evolution, and industrial scope
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <Alert>
                <AlertTitle>Definition</AlertTitle>
                <AlertDescription>
                  <p>
                    <InkHighlight type="underline">
                      <strong>Industrial Chemistry</strong>
                    </InkHighlight>{" "}
                    is the branch of
                    chemistry that applies physical and chemical principles to
                    transform natural raw materials and their derivatives into
                    useful commercial products on a large scale, while optimizing
                    safety, cost, and environmental sustainability.
                  </p>
                </AlertDescription>
              </Alert>

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  Historical Evolution
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {HISTORICAL_ERAS.map((item) => (
                    <div
                      key={item.era}
                      className="flex flex-col gap-1.5 rounded-lg border border-border/60 bg-muted/35 p-3.5"
                    >
                      <Badge variant="secondary" className="w-fit">
                        {item.era}
                      </Badge>
                      <p className="text-sm text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="flex flex-col gap-2">
                <h3 className="text-base font-semibold">
                  Scope &amp; Importance
                </h3>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-muted-foreground">
                  <li>
                    Bridges lab-scale chemistry with real-world manufacturing
                    via reaction engineering, scale-up, optimization, and plant
                    automation.
                  </li>
                  <li>
                    Supplies essential materials across agriculture
                    (fertilizers, pesticides), pharmaceuticals (drugs,
                    vaccines), construction (cement, paints, plastics), textiles
                    (dyes, detergents), and energy (fuels, lubricants).
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showSec2 ? (
        <section
          id="sec-2-terminologies"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  2. Key Terminologies &amp; Process Modes
                </h2>
              </CardTitle>
              <CardDescription>
                Core process vocabulary, yield calculation, and batch vs.
                continuous operation
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                  <span className="text-sm font-semibold">Feedstock</span>
                  <p className="text-sm text-muted-foreground">
                    The raw material (natural like crude oil/biomass, or
                    synthetic like recycled plastics) fed into a chemical
                    process.
                  </p>
                </div>

                <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                  <span className="text-sm font-semibold">Catalyst</span>
                  <p className="text-sm text-muted-foreground">
                    A substance that increases reaction rate without being
                    consumed.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <em>Types:</em> Homogeneous (same phase), Heterogeneous
                    (different phase), and Biocatalysts (enzymes).
                  </p>
                </div>

                <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                  <span className="text-sm font-semibold">Reactor</span>
                  <p className="text-sm text-muted-foreground">
                    An enclosed vessel where chemical reactions occur under
                    controlled temperature, pressure, and mixing (e.g., Batch
                    Reactor, Continuous Stirred-Tank Reactor).
                  </p>
                </div>

                <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                  <span className="text-sm font-semibold">By-product</span>
                  <p className="text-sm text-muted-foreground">
                    An unintended secondary product formed alongside the main
                    product (e.g., glycerol in soap saponification;
                    methane/ethane in petroleum cracking).
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-sm">
                  <strong>Yield:</strong> The percentage of actual product
                  obtained relative to the theoretical stoichiometric maximum:
                </p>
                <FormulaBlock
                  label="Percentage Yield"
                  tex="\text{Yield (\%)} = \left(\frac{\text{Actual Product Obtained}}{\text{Theoretical Maximum Product}}\right) \times 100"
                />
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  Batch Process vs. Continuous Process
                </h3>
                <DataTable
                  columns={[
                    { header: "Feature", className: "w-44" },
                    { header: "Continuous Process" },
                    { header: "Batch Process" },
                  ]}
                  rows={BATCH_VS_CONTINUOUS_ROWS}
                />
                <BatchVsContinuousSketch />
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showSec3 ? (
        <section
          id="sec-3-integration"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  3. Integration with Engineering Disciplines
                </h2>
              </CardTitle>
              <CardDescription>
                Cross-disciplinary applications of industrial chemistry across 8
                engineering fields
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {DISCIPLINES.map((disc) => (
                  <div
                    key={disc.name}
                    className="flex flex-col gap-1.5 rounded-lg border border-border/60 bg-muted/35 p-3.5"
                  >
                    <h3 className="text-base font-semibold">{disc.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {disc.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showSec4 ? (
        <section
          id="sec-4-processes"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  4. Basic Industrial Processes
                </h2>
              </CardTitle>
              <CardDescription>
                Industrial processes are divided into{" "}
                <InkHighlight type="underline">
                  <strong>Unit Operations</strong>
                </InkHighlight>{" "}
                (physical changes) and{" "}
                <InkHighlight type="box">
                  <strong>Unit Processes</strong>
                </InkHighlight>{" "}
                (chemical transformations).
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <UnitOpsVsProcessesSketch />
              <Tabs defaultValue="operations" className="flex flex-col gap-4">
                <TabsList className="flex w-full flex-wrap justify-start">
                  <TabsTrigger value="operations">
                    A. Unit Operations (Physical)
                  </TabsTrigger>
                  <TabsTrigger value="processes">
                    B. Unit Processes (Chemical)
                  </TabsTrigger>
                </TabsList>

                <TabsContent
                  value="operations"
                  className="flex flex-col gap-4"
                >
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-muted/35 p-4">
                      <Badge variant="secondary" className="w-fit">
                        1. Mechanical Operations
                      </Badge>
                      <ul className="flex list-disc flex-col gap-2 pl-4 text-sm text-muted-foreground">
                        <li>
                          <strong className="text-foreground">
                            Crushing &amp; Grinding:
                          </strong>{" "}
                          Size reduction of solids using jaw crushers and ball
                          mills.
                        </li>
                        <li>
                          <strong className="text-foreground">
                            Screening &amp; Sieving:
                          </strong>{" "}
                          Size separation using vibrating screens and mesh
                          sieves.
                        </li>
                        <li>
                          <strong className="text-foreground">
                            Filtration:
                          </strong>{" "}
                          Separating solids from liquids via porous media
                          (gravity, vacuum, pressure filtration).
                        </li>
                        <li>
                          <strong className="text-foreground">
                            Sedimentation &amp; Centrifugation:
                          </strong>{" "}
                          Density-based separation via gravity (sedimentation)
                          or centrifugal force (centrifugation).
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-muted/35 p-4">
                      <Badge variant="secondary" className="w-fit">
                        2. Heat Transfer Operations
                      </Badge>
                      <ul className="flex list-disc flex-col gap-2 pl-4 text-sm text-muted-foreground">
                        <li>
                          <strong className="text-foreground">
                            Evaporation:
                          </strong>{" "}
                          Concentrating solutions by removing solvent (sugar,
                          salt, dairy industries).
                        </li>
                        <li>
                          <strong className="text-foreground">
                            Distillation:
                          </strong>{" "}
                          Boiling-point separation (simple, fractional, steam,
                          vacuum; used in petroleum refining and alcohol
                          production).
                        </li>
                        <li>
                          <strong className="text-foreground">Drying:</strong>{" "}
                          Moisture removal using tray, rotary, or spray dryers.
                        </li>
                        <li>
                          <strong className="text-foreground">
                            Crystallization:
                          </strong>{" "}
                          Forming solid crystals from solutions
                          (pharmaceuticals, sugar).
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-muted/35 p-4">
                      <Badge variant="secondary" className="w-fit">
                        3. Mass Transfer Operations
                      </Badge>
                      <ul className="flex list-disc flex-col gap-2 pl-4 text-sm text-muted-foreground">
                        <li>
                          <strong className="text-foreground">
                            Absorption:
                          </strong>{" "}
                          Dissolving a gas in a liquid (e.g.,{" "}
                          <Math tex="\text{SO}_2" /> in water for pollution
                          control).
                        </li>
                        <li>
                          <strong className="text-foreground">
                            Adsorption:
                          </strong>{" "}
                          Molecules adhering to a solid surface (e.g., activated
                          carbon in water purification and gas masks).
                        </li>
                        <li>
                          <strong className="text-foreground">
                            Extraction:
                          </strong>{" "}
                          Transferring solutes between two immiscible liquids
                          (drug purification, metal extraction).
                        </li>
                        <li>
                          <strong className="text-foreground">Leaching:</strong>{" "}
                          Removing a soluble component from a solid using a
                          solvent (e.g., gold or uranium extraction).
                        </li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="processes" className="flex flex-col gap-3">
                  <DataTable
                    columns={[
                      { header: "Unit Process", className: "w-36" },
                      { header: "Description / Reagents" },
                      { header: "Example" },
                      { header: "Industrial Applications" },
                    ]}
                    rows={UNIT_PROCESSES_ROWS}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showSec5 ? (
        <section
          id="sec-5-haber-bosch"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  5. Industrial Case Study: Ammonia Production (Haber-Bosch
                  Process)
                </h2>
              </CardTitle>
              <CardDescription>
                Catalytic synthesis of ammonia from atmospheric nitrogen and
                natural gas hydrogen
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <FormulaBlock
                label="Main Synthesis Reaction"
                tex="\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g) \quad (\Delta H = -92.4\text{ kJ/mol})"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-muted/35 p-4">
                  <h3 className="text-base font-semibold">
                    Raw Materials &amp; Applications
                  </h3>
                  <ul className="flex list-disc flex-col gap-1.5 pl-4 text-sm text-muted-foreground">
                    <li>
                      <strong className="text-foreground">
                        Raw Materials:
                      </strong>{" "}
                      Nitrogen (from air separation) and Hydrogen (from natural
                      gas).
                    </li>
                    <li>
                      <strong className="text-foreground">Applications:</strong>{" "}
                      Fertilizers (urea), explosives (TNT), and refrigeration
                      (liquid <Math tex="\text{NH}_3" />
                      ).
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-muted/35 p-4">
                  <h3 className="text-base font-semibold">
                    Operating Conditions
                  </h3>
                  <ul className="flex list-disc flex-col gap-1.5 pl-4 text-sm text-muted-foreground">
                    <li>
                      <strong className="text-foreground">Temperature:</strong>{" "}
                      <Math tex="450\text{--}500^\circ\text{C}" />
                    </li>
                    <li>
                      <strong className="text-foreground">Pressure:</strong>{" "}
                      <Math tex="150\text{--}250\text{ atm}" />
                    </li>
                    <li>
                      <strong className="text-foreground">Catalyst:</strong>{" "}
                      Iron (<Math tex="\text{Fe}" />) with{" "}
                      <Math tex="\text{K}_2\text{O}/\text{Al}_2\text{O}_3" />{" "}
                      promoters.
                    </li>
                    <li>
                      <strong className="text-foreground">Equilibrium:</strong>{" "}
                      Reversible and exothermic; favored by high pressure and
                      low temperature.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-base font-semibold">Process Steps</h3>
                <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm text-muted-foreground">
                  <li>
                    <strong className="text-foreground">
                      Steam Reforming:
                    </strong>{" "}
                    <Math tex="\text{CH}_4 + \text{H}_2\text{O} \rightarrow \text{CO} + 3\text{H}_2" />
                  </li>
                  <li>
                    <strong className="text-foreground">
                      Water-Gas Shift:
                    </strong>{" "}
                    <Math tex="\text{CO} + \text{H}_2\text{O} \rightarrow \text{CO}_2 + \text{H}_2" />
                  </li>
                  <li>
                    <strong className="text-foreground">
                      Purification &amp; Compression
                    </strong>
                  </li>
                  <li>
                    <strong className="text-foreground">
                      Catalytic Synthesis
                    </strong>{" "}
                    in reactor, followed by condensation of{" "}
                    <Math tex="\text{NH}_3" /> and recycling of unreacted{" "}
                    <Math tex="\text{N}_2 + \text{H}_2" />.
                  </li>
                </ol>
              </div>

              <HaberBoschLoopSketch />
            </CardContent>
          </Card>
        </section>
      ) : null}
    </div>
  );
}

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  FlameIcon,
  ShieldCheckIcon,
} from "@hugeicons/core-free-icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
import { DataTable } from "@/components/study/DataTable";
import { FormulaBlock, Math } from "@/components/study/MathBlock";
import {
  BoilerCorrosionSketch,
  BoilerScaleVsOzonationSketch,
  ChlorinationDisinfectionSketch,
} from "./Unit3Sketches";

interface BoilersDisinfectionProps {
  visibleSections?: Set<string>;
}

const SCALE_VS_SLUDGE_ROWS = [
  ["Nature", "Soft, loose, slimy precipitates", "Hard, sticky, adherent deposits"],
  [
    "Removal",
    "Non-adherent; easily removed",
    "Firmly stuck; very difficult to remove",
  ],
  [
    "Forming Salts",
    <span key="sludge-salts">
      <Math tex="\text{CaCl}_2" />, <Math tex="\text{MgCl}_2" />,{" "}
      <Math tex="\text{MgSO}_4" />, <Math tex="\text{MgCO}_3" />
    </span>,
    <span key="scale-salts">
      <Math tex="\text{CaSO}_4" />, <Math tex="\text{Mg(OH)}_2" />,{" "}
      <Math tex="\text{CaCO}_3" />, <Math tex="\text{CaSiO}_3" />
    </span>,
  ],
  ["Location", "Colder portions of the boiler", "Heated portions of the boiler"],
  [
    "Hazard",
    "Decreases efficiency; less dangerous",
    <span key="scale-hazard">
      Decreases efficiency; risk of <strong>boiler explosions</strong>
    </span>,
  ],
];

export function BoilersDisinfection({
  visibleSections,
}: BoilersDisinfectionProps) {
  const isVisible = (id: string) =>
    !visibleSections || visibleSections.has(id);

  return (
    <div className="flex flex-col gap-6">
      {isVisible("boiler-feed-water") ? (
        <section
          id="boiler-feed-water"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Section 5</Badge>
                <HugeiconsIcon
                  icon={FlameIcon}
                  className="size-4 text-muted-foreground"
                />
              </div>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  Boiler Feed Water &amp; Boiler Troubles
                </h2>
              </CardTitle>
              <CardDescription>
                Requirements for industrial steam generation and the chemical
                consequences of untreated feed water.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <Alert variant="destructive">
                <HugeiconsIcon icon={Alert02Icon} />
                <AlertTitle>Essential Requirements</AlertTitle>
                <AlertDescription>
                  Boiler feed water must be free from turbidity, oil, dissolved
                  salts, hardness/scale-forming constituents, and dissolved
                  gases (<Math tex="\text{O}_2" />, <Math tex="\text{CO}_2" />
                  ). Using hard water leads to{" "}
                  <strong>scale &amp; sludge formation</strong>,{" "}
                  <strong>caustic embrittlement</strong>, and{" "}
                  <strong>boiler corrosion</strong>.
                </AlertDescription>
              </Alert>

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  A. Scale vs. Sludge Formation
                </h3>
                <p className="text-sm text-muted-foreground">
                  Continuous evaporation concentrates dissolved salts until they
                  precipitate on inner boiler walls:
                </p>
                <DataTable
                  columns={[
                    { header: "Feature" },
                    { header: "Sludge" },
                    { header: "Scale" },
                  ]}
                  rows={SCALE_VS_SLUDGE_ROWS}
                />
                <BoilerScaleVsOzonationSketch />
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">B. Boiler Corrosion</h3>
                <p className="text-sm text-muted-foreground">
                  Chemical or electrochemical decay of boiler metal caused by:
                </p>

                <Accordion
                  type="multiple"
                  defaultValue={["o2", "co2", "mgcl2"]}
                  className="rounded-lg border px-4"
                >
                  <AccordionItem value="o2">
                    <AccordionTrigger>
                      <span>
                        1. Dissolved Oxygen (<Math tex="\text{O}_2" />)
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-3">
                      <FormulaBlock
                        label="Ferrous Hydroxide Formation"
                        tex="2\text{Fe} + 2\text{H}_2\text{O} + \text{O}_2 \rightarrow 2\text{Fe(OH)}_2"
                      />
                      <FormulaBlock
                        label="Hydrated Ferric Oxide (Rust)"
                        tex="4\text{Fe(OH)}_2 + \text{O}_2 \rightarrow 2(\text{Fe}_2\text{O}_3\cdot 2\text{H}_2\text{O})"
                      />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="co2">
                    <AccordionTrigger>
                      <span>
                        2. Dissolved Carbon Dioxide (<Math tex="\text{CO}_2" />)
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-3">
                      <FormulaBlock
                        label="Carbonic Acid Formation"
                        tex="\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3 \quad (\text{corrosive carbonic acid})"
                      />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="mgcl2">
                    <AccordionTrigger>
                      <span>
                        3. Acids from Dissolved Salts (e.g.,{" "}
                        <Math tex="\text{MgCl}_2" />)
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-3">
                      <FormulaBlock
                        label="Hydrolysis of MgCl2"
                        tex="\text{MgCl}_2 + 2\text{H}_2\text{O} \rightarrow \text{Mg(OH)}_2 + 2\text{HCl}"
                      />
                      <FormulaBlock
                        label="Continuous HCl Corrosion Cycle"
                        tex="\text{Fe} + 2\text{HCl} \rightarrow \text{FeCl}_2 + \text{H}_2 \quad \text{and} \quad \text{FeCl}_2 + 2\text{H}_2\text{O} \rightarrow \text{Fe(OH)}_2 + 2\text{HCl}"
                      />
                      <p className="text-sm italic text-muted-foreground">
                        (Regenerated <Math tex="\text{HCl}" /> creates a
                        continuous corrosion cycle.)
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <BoilerCorrosionSketch />
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {isVisible("disinfection") ? (
        <section
          id="disinfection"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Section 6</Badge>
                <HugeiconsIcon
                  icon={ShieldCheckIcon}
                  className="size-4 text-muted-foreground"
                />
              </div>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  Disinfection (Removal of Microorganisms)
                </h2>
              </CardTitle>
              <CardDescription>
                Destroys disease-causing pathogens remaining after coagulation,
                sedimentation, and filtration.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 rounded-lg border bg-muted/20 p-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">1</Badge>
                  <h3 className="text-base font-semibold">Chlorination</h3>
                </div>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm">
                  <li>
                    Uses <Math tex="\text{Cl}_2" /> gas; cheap, effective at low
                    concentrations, and leaves a protective residual.
                  </li>
                  <li>
                    <strong>Mechanism:</strong> Strong oxidizing agent that
                    inactivates microbial metabolic enzymes:
                  </li>
                </ul>
                <FormulaBlock
                  label="Hypochlorous Acid Formation"
                  tex="\text{Cl}_2 + \text{H}_2\text{O} \rightarrow \text{HOCl} + \text{HCl}"
                />
                <FormulaBlock
                  label="pH-Dependent Dissociation Equilibrium"
                  tex="\text{HOCl} \rightleftharpoons \text{H}^+ + \text{OCl}^- \quad (\text{pH-dependent})"
                />
              </div>

              <div className="flex flex-col gap-3 rounded-lg border bg-muted/20 p-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">2</Badge>
                  <h3 className="text-base font-semibold">
                    Bleaching Powder (<Math tex="\text{Ca(OCl)}_2" />)
                  </h3>
                </div>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm">
                  <li>
                    Contains <Math tex="20\text{--}40\%" /> available chlorine.
                  </li>
                  <li>
                    <strong>Reaction:</strong> Generates disinfecting
                    hypochlorous acid (<Math tex="\text{HOCl}" />
                    ):
                  </li>
                </ul>
                <FormulaBlock
                  label="Bleaching Powder Hydrolysis"
                  tex="\text{Ca(OCl)}_2 + \text{H}_2\text{O} \rightarrow 2\text{HOCl} + \text{Ca(OH)}_2"
                />
              </div>

              <ChlorinationDisinfectionSketch />

              <div className="flex flex-col gap-3 rounded-lg border bg-muted/20 p-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">3</Badge>
                  <h3 className="text-base font-semibold">
                    Ozonation (<Math tex="\text{O}_3" />)
                  </h3>
                </div>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm">
                  <li>
                    Colorless, highly unstable, corrosive gas; the{" "}
                    <strong>strongest oxidant</strong> used in water
                    disinfection.
                  </li>
                  <li>
                    <strong>Production:</strong> Dry air or pure{" "}
                    <Math tex="\text{O}_2" /> is ruptured by a high-voltage
                    electric arc into free oxygen radicals, which combine with{" "}
                    <Math tex="\text{O}_2" /> to form <Math tex="\text{O}_3" />
                    , then injected into water via a{" "}
                    <strong>Venturi injector / ozone contactor</strong>.
                  </li>
                  <li>
                    <strong>Mechanism:</strong> Kills pathogens by oxidizing
                    cell wall components.
                  </li>
                  <li>
                    <strong>Advantages:</strong> Faster and stronger germicidal
                    action against bacteria/viruses than chlorine; adds no
                    residual chemicals; eliminates taste, odor, and
                    organic/inorganic impurities.
                  </li>
                </ul>
              </div>

              {!isVisible("boiler-feed-water") ? (
                <BoilerScaleVsOzonationSketch />
              ) : null}
            </CardContent>
          </Card>
        </section>
      ) : null}
    </div>
  );
}

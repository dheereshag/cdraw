import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  FilterIcon,
} from "@hugeicons/core-free-icons";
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
import {
  LimeSodaProcessSketch,
  SofteningColumnsSketch,
} from "./Unit3Sketches";

const LIME_SODA_COMPARISON_ROWS = [
  [
    "Temperature",
    <span key="ls-t-c">
      Room temperature (<Math tex="25\text{--}30^\circ\text{C}" />)
    </span>,
    <span key="ls-t-h">
      Elevated temperature (<Math tex="95\text{--}100^\circ\text{C}" />)
    </span>,
  ],
  ["Reaction Speed", "Slow", "Rapid"],
  [
    "Coagulants",
    <span key="ls-c-c">
      <strong>Required</strong> (alum, <Math tex="\text{Al}_2(\text{SO}_4)_3" />,
      sodium aluminate—also removes silica/oil) to entrap fine precipitates
    </span>,
    <span key="ls-c-h">
      <strong>Not required</strong> (precipitates settle rapidly)
    </span>,
  ],
  [
    "Filtration",
    "Difficult",
    "Easy (lower water viscosity at high temp)",
  ],
  [
    "Dissolved Gases",
    "Not removed",
    <span key="ls-dg-h">
      Driven out (e.g., <Math tex="\text{CO}_2" />)
    </span>,
  ],
  [
    "Residual Hardness",
    <Math key="ls-rh-c" tex="50\text{--}60\text{ ppm}" />,
    <Math key="ls-rh-h" tex="15\text{--}30\text{ ppm}" />,
  ],
  ["Softening Capacity", "Low", "High"],
];

interface SofteningMethodsProps {
  defaultTab?: "lime-soda" | "zeolite" | "ion-exchange";
}

export function SofteningMethods({
  defaultTab = "lime-soda",
}: SofteningMethodsProps) {
  const [activeTab, setActiveTab] = React.useState<string>(defaultTab);
  const prevDefaultTabRef = React.useRef(defaultTab);

  React.useEffect(() => {
    if (prevDefaultTabRef.current !== defaultTab) {
      prevDefaultTabRef.current = defaultTab;
      setActiveTab(defaultTab);
    }
  }, [defaultTab]);

  return (
    <section
      id="softening-methods"
      className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
    >
      <Card>
        <CardHeader className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Section 4</Badge>
            <HugeiconsIcon
              icon={FilterIcon}
              className="size-4 text-muted-foreground"
            />
          </div>
          <CardTitle>
            <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
              Water Softening Methods
            </h2>
          </CardTitle>
          <CardDescription>
            Industrial and domestic methods for removing{" "}
            <Math tex="\text{Ca}^{2+}" /> and <Math tex="\text{Mg}^{2+}" />{" "}
            hardness-causing ions from water.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="flex flex-col gap-4"
          >
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1 p-1 sm:w-fit">
              <TabsTrigger
                value="lime-soda"
                className="h-auto flex-initial px-2.5 py-1.5"
              >
                A. Lime-Soda Process
              </TabsTrigger>
              <TabsTrigger
                value="zeolite"
                className="h-auto flex-initial px-2.5 py-1.5"
              >
                B. Zeolite (Permutit) Process
              </TabsTrigger>
              <TabsTrigger
                value="ion-exchange"
                className="h-auto flex-initial px-2.5 py-1.5"
              >
                C. Ion-Exchange Resin Method
              </TabsTrigger>
            </TabsList>

            <TabsContent value="lime-soda" className="flex flex-col gap-5">
              <p className="text-sm leading-relaxed">
                Converts soluble <Math tex="\text{Ca}^{2+}" /> and{" "}
                <Math tex="\text{Mg}^{2+}" /> salts into insoluble precipitates
                of <Math tex="\text{CaCO}_3" /> and{" "}
                <Math tex="\text{Mg(OH)}_2" /> by adding calculated amounts of{" "}
                <strong>lime</strong> (<Math tex="\text{Ca(OH)}_2" />) and{" "}
                <strong>soda</strong> (<Math tex="\text{Na}_2\text{CO}_3" />),
                followed by filtration.
              </p>

              <DataTable
                columns={[
                  { header: "Feature" },
                  { header: "Cold Lime-Soda Process" },
                  { header: "Hot Lime-Soda Process" },
                ]}
                rows={LIME_SODA_COMPARISON_ROWS}
              />

              <div className="flex flex-col gap-2 rounded-lg border bg-muted/30 p-4">
                <h3 className="text-base font-semibold">Equipment</h3>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm">
                  <li>
                    <strong>Cold:</strong> Inner mixing chamber with rotating
                    stirrer paddles + outer settling chamber + wood-fibre filter.
                  </li>
                  <li>
                    <strong>Hot:</strong> Reaction tank (raw water + chemicals +
                    superheated steam) + conical sedimentation tank + sand
                    filter.
                  </li>
                </ul>
              </div>

              <LimeSodaProcessSketch />

              <div className="grid gap-4 md:grid-cols-2">
                <Alert>
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} />
                  <AlertTitle>Advantages</AlertTitle>
                  <AlertDescription>
                    Economical; alkaline treated water reduces corrosion and
                    pathogenic bacteria; removes minerals, iron, and manganese.
                  </AlertDescription>
                </Alert>

                <Alert variant="destructive">
                  <HugeiconsIcon icon={Alert02Icon} />
                  <AlertTitle>Disadvantages</AlertTitle>
                  <AlertDescription>
                    Requires skilled supervision; sludge disposal is a major
                    problem.
                  </AlertDescription>
                </Alert>
              </div>
            </TabsContent>

            <TabsContent value="zeolite" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <p className="text-sm leading-relaxed">
                  <strong>Zeolite</strong> (&ldquo;boiling stone&rdquo;) is
                  hydrated sodium alumino-silicate with formula{" "}
                  <Math tex="\text{Na}_2\text{O}\cdot\text{Al}_2\text{O}_3\cdot x\text{SiO}_2\cdot y\text{H}_2\text{O}" />{" "}
                  (<Math tex="x = 1\text{--}10" />,{" "}
                  <Math tex="y = 2\text{--}6" />
                  ), represented as <Math tex="\text{Na}_2\text{Ze}" />.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-4 text-sm">
                  <span className="font-semibold">Natural Zeolites</span>
                  <p className="text-muted-foreground">
                    Non-porous, amorphous, durable (e.g., natrolite,{" "}
                    <Math tex="\text{Na}_2\text{Al}_2\text{Si}_3\text{O}_{10}\cdot 2\text{H}_2\text{O}" />
                    ).
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-4 text-sm">
                  <span className="font-semibold">Synthetic Zeolites</span>
                  <p className="text-muted-foreground">
                    Porous gel structure (made by heating{" "}
                    <Math tex="\text{Na}_2\text{CO}_3" />,{" "}
                    <Math tex="\text{Al}_2\text{O}_3" />, and{" "}
                    <Math tex="\text{SiO}_2" />); higher exchange capacity.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">Softening Reactions</h3>
                <p className="text-sm text-muted-foreground">
                  Hard water percolates through the zeolite bed, exchanging{" "}
                  <Math tex="\text{Na}^+" /> for{" "}
                  <Math tex="\text{Ca}^{2+}/\text{Mg}^{2+}" />:
                </p>
                <FormulaBlock
                  label="Temporary Hardness Removal"
                  tex="\text{Na}_2\text{Ze} + \text{Ca(HCO}_3)_2 \rightarrow \text{CaZe} + 2\text{NaHCO}_3"
                />
                <FormulaBlock
                  label="Permanent Hardness Removal"
                  tex="\text{Na}_2\text{Ze} + \text{MgCl}_2 \text{ (or } \text{MgSO}_4) \rightarrow \text{MgZe} + 2\text{NaCl} \text{ (or } \text{Na}_2\text{SO}_4)"
                />
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">Regeneration</h3>
                <p className="text-sm text-muted-foreground">
                  Exhausted zeolite (<Math tex="\text{CaZe}/\text{MgZe}" />) is
                  reclaimed using concentrated{" "}
                  <strong className="text-foreground">
                    <Math tex="\text{NaCl}" /> (brine)
                  </strong>
                  :
                </p>
                <FormulaBlock
                  label="Brine Regeneration"
                  tex="\text{CaZe (or MgZe)} + 2\text{NaCl} \rightarrow \text{Na}_2\text{Ze} + \text{CaCl}_2 \text{ (or MgCl}_2)"
                />
              </div>

              <SofteningColumnsSketch />

              <div className="grid gap-4 md:grid-cols-2">
                <Alert>
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} />
                  <AlertTitle>Advantages</AlertTitle>
                  <AlertDescription>
                    Low residual hardness (<Math tex="\sim 10\text{ ppm}" />),
                    compact equipment, clean/rapid, no sludge formation,
                    auto-adjusts to varying hardness.
                  </AlertDescription>
                </Alert>

                <Alert variant="destructive">
                  <HugeiconsIcon icon={Alert02Icon} />
                  <AlertTitle>Limitations</AlertTitle>
                  <AlertDescription>
                    <ul className="flex list-disc flex-col gap-1 pl-4">
                      <li>Turbid water clogs zeolite pores.</li>
                      <li>
                        <Math tex="\text{Mn}^{2+}" /> and{" "}
                        <Math tex="\text{Fe}^{2+}" /> form zeolites that cannot
                        be easily regenerated.
                      </li>
                      <li>
                        Mineral acids destroy the zeolite bed (must be
                        neutralized beforehand).
                      </li>
                      <li>Hot water dissolves the zeolite.</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              </div>
            </TabsContent>

            <TabsContent value="ion-exchange" className="flex flex-col gap-5">
              <p className="text-sm leading-relaxed">
                Removes both cations and anions to produce{" "}
                <strong>demineralized water</strong> as pure as distilled water
                (De-ionization / Demineralization).
              </p>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">1</Badge>
                    <span className="font-semibold">Cation Exchange Resins</span>
                  </div>
                  <p className="text-muted-foreground">
                    Styrene-divinylbenzene copolymers with acidic functional
                    groups (<Math tex="-\text{SO}_3\text{H}" />,{" "}
                    <Math tex="-\text{COOH}" />, phenolic{" "}
                    <Math tex="-\text{OH}" />); e.g.,{" "}
                    <em>Amberlite IR-120</em>, <em>Dowex-50</em>. Exchange{" "}
                    <Math tex="\text{Ca}^{2+}/\text{Mg}^{2+}" /> for{" "}
                    <strong className="text-foreground">
                      <Math tex="\text{H}^+" />
                    </strong>{" "}
                    ions. Regenerated with{" "}
                    <strong className="text-foreground">dilute acid</strong>.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">2</Badge>
                    <span className="font-semibold">Anion Exchange Resins</span>
                  </div>
                  <p className="text-muted-foreground">
                    Styrene-divinylbenzene or amine-formaldehyde copolymers with
                    basic groups (amino, quaternary ammonium{" "}
                    <Math tex="-\text{NR}_3^+" />); e.g.,{" "}
                    <em>Amberlite-400</em>, <em>Dowex-3</em>. Exchange{" "}
                    <Math tex="\text{Cl}^-/\text{SO}_4^{2-}" /> for{" "}
                    <strong className="text-foreground">
                      <Math tex="\text{OH}^-" />
                    </strong>{" "}
                    ions. Regenerated with{" "}
                    <strong className="text-foreground">
                      dilute <Math tex="\text{NaOH}" />
                    </strong>
                    .
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">3</Badge>
                    <span className="font-semibold">
                      Neutralization &amp; Degasification
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    Released <Math tex="\text{H}^+" /> and{" "}
                    <Math tex="\text{OH}^-" /> combine to form{" "}
                    <Math tex="\text{H}_2\text{O}" />. Water then passes through
                    a heated, vacuum-connected{" "}
                    <strong className="text-foreground">degasifier</strong> to
                    remove dissolved <Math tex="\text{CO}_2" /> and{" "}
                    <Math tex="\text{O}_2" />.
                  </p>
                </div>
              </div>

              <SofteningColumnsSketch />

              <div className="grid gap-4 md:grid-cols-2">
                <Alert>
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} />
                  <AlertTitle>Advantages</AlertTitle>
                  <AlertDescription>
                    Can treat highly acidic or alkaline water; produces
                    ultra-low hardness (<Math tex="\sim 2\text{ ppm}" />), ideal
                    for <strong>high-pressure boilers</strong>.
                  </AlertDescription>
                </Alert>

                <Alert variant="destructive">
                  <HugeiconsIcon icon={Alert02Icon} />
                  <AlertTitle>Disadvantages</AlertTitle>
                  <AlertDescription>
                    Expensive chemicals and equipment; turbidity reduces
                    efficiency.
                  </AlertDescription>
                </Alert>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}

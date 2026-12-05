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
import { Math } from "@/components/study/MathBlock";
import type { Unit1PartProps } from "./Part1IndustrialChemistry";
import {
  BioCcusEnergySketch,
  SynfuelsPathwaysSketch,
} from "./Unit1Sketches";

const ENERGY_COMPARISON_ROWS: React.ReactNode[][] = [
  [
    <strong>Definition</strong>,
    "Naturally replenished and inexhaustible",
    "Finite; depletes with continuous use",
  ],
  [
    <strong>Examples</strong>,
    "Solar, wind, hydropower, biomass, geothermal",
    <>
      Coal, petroleum, natural gas, nuclear (<Math tex="\text{U}" />,{" "}
      <Math tex="\text{Th}" />)
    </>,
  ],
  [
    <strong>Availability</strong>,
    "Abundant, long-term",
    "Limited reserves; risk of exhaustion",
  ],
  [
    <strong>Pollution</strong>,
    "Clean; negligible greenhouse emissions",
    "Causes air pollution and climate change",
  ],
  [
    <strong>Cost</strong>,
    "High initial setup; cheaper long-term",
    "Cheaper initially; high extraction/pollution costs",
  ],
  [
    <strong>Industrial Use</strong>,
    <>
      Solar/wind farms, biogas, green <Math tex="\text{H}_2" />
    </>,
    "Thermal power plants, refineries, metallurgy",
  ],
  [
    <strong>Sustainability</strong>,
    "Sustainable; promotes green industry",
    "Unsustainable; leads to energy crisis",
  ],
];

export function Part2FuelsEnergy({
  isSectionVisible = () => true,
}: Unit1PartProps) {
  const showSec6 = isSectionVisible("sec-6-fuels");
  const showSec7 = isSectionVisible("sec-7-energy-sources");

  if (!showSec6 && !showSec7) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      {showSec6 ? (
        <section
          id="sec-6-fuels"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  6. Classification of Fuels
                </h2>
              </CardTitle>
              <CardDescription>
                <strong>Fuels</strong> are substances that release energy upon
                combustion or chemical reaction. Fuel selection depends on
                calorific value, availability, cost, and environmental impact.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">A. Fossil Fuels</Badge>
                  <span className="text-xs text-muted-foreground">
                    Non-Renewable — Formed from buried remains of ancient plants
                    and animals over millions of years
                  </span>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="flex flex-col gap-1.5 rounded-lg border border-border/60 bg-muted/35 p-4">
                    <h3 className="text-base font-semibold">Coal (Solid)</h3>
                    <p className="text-sm text-muted-foreground">
                      Composed of <Math tex="\text{C}" />,{" "}
                      <Math tex="\text{H}" />, <Math tex="\text{N}" />,{" "}
                      <Math tex="\text{O}" />, and <Math tex="\text{S}" />.
                      Major types: <em>Anthracite</em> (hardest, highest
                      carbon), <em>Bituminous</em> (moderate), <em>Lignite</em>{" "}
                      (low carbon, high <Math tex="\text{O}/\text{H}" />), and{" "}
                      <em>Peat</em>. Used in power plants, steel, and cement
                      industries.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 rounded-lg border border-border/60 bg-muted/35 p-4">
                    <h3 className="text-base font-semibold">
                      Petroleum / Crude Oil (Liquid)
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Flammable oily liquid (&ldquo;Black Gold&rdquo;) refined
                      into transport fuels and petrochemical feedstocks.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 rounded-lg border border-border/60 bg-muted/35 p-4">
                    <h3 className="text-base font-semibold">
                      Natural Gas (Gas)
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Colorless, odorless, clean-burning, and less polluting;
                      primarily{" "}
                      <strong>
                        methane (<Math tex="\text{CH}_4" />)
                      </strong>
                      . Used for domestic cooking, heating, and industrial
                      energy.
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">B. Biofuels</Badge>
                  <span className="text-xs text-muted-foreground">
                    Renewable — Biodegradable, inexhaustible fuels derived from
                    biomass (plants, animal fats, agricultural waste, sewage,
                    vegetable oils)
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-4">
                    <h3 className="text-base font-semibold">Biodiesel</h3>
                    <p className="text-sm text-muted-foreground">
                      Made from vegetable oils, animal fats, or recycled cooking
                      oil.
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-4">
                    <h3 className="text-base font-semibold">Bioethanol</h3>
                    <p className="text-sm text-muted-foreground">
                      Alcohol fermented from cellulose/sugar-rich plants
                      (sugarcane, sugar beet, corn).
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-4">
                    <h3 className="text-base font-semibold">Biomethanol</h3>
                    <p className="text-sm text-muted-foreground">
                      Produced from agricultural residues, forestry waste, and
                      organic waste.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Alert>
                    <AlertTitle>Advantages</AlertTitle>
                    <AlertDescription>
                      <p>
                        Cleaner environment, reduced global warming risk, no
                        hazardous <Math tex="\text{CO}" /> or{" "}
                        <Math tex="\text{SO}_x" /> emissions.
                      </p>
                    </AlertDescription>
                  </Alert>
                  <Alert variant="destructive">
                    <AlertTitle>Disadvantages</AlertTitle>
                    <AlertDescription>
                      <p>
                        High labor/storage space requirements, high water
                        consumption in dry climates, and competition for
                        agricultural land.
                      </p>
                    </AlertDescription>
                  </Alert>
                </div>
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">C. Synthetic Fuels (Synfuels)</Badge>
                  <span className="text-xs text-muted-foreground">
                    Man-made liquid, gaseous, or solid fuels synthesized from
                    non-crude-oil sources (coal, natural gas, biomass, waste)
                  </span>
                </div>

                <Tabs defaultValue="feedstock" className="flex flex-col gap-4">
                  <TabsList className="flex w-full flex-wrap justify-start">
                    <TabsTrigger value="feedstock">By Feedstock</TabsTrigger>
                    <TabsTrigger value="form">By Final Form</TabsTrigger>
                    <TabsTrigger value="method">
                      By Production Method
                    </TabsTrigger>
                    <TabsTrigger value="advanced">
                      Advanced Synfuels
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="feedstock">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Coal-to-Liquid (CTL)
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Coal gasification + Fischer-Tropsch (e.g., Sasol,
                          South Africa).
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Gas-to-Liquid (GTL)
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Natural gas → diesel/kerosene (e.g., Shell Pearl GTL,
                          Qatar).
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Biomass-to-Liquid (BTL)
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Agricultural/wood/algae waste → bioethanol, biodiesel,
                          SNG.
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Waste-to-Fuel
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Plastics/MSW → synthetic crude via pyrolysis.
                        </p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="form">
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">Liquid</span>
                        <p className="text-sm text-muted-foreground">
                          Synthetic gasoline, diesel, jet fuel, methanol,
                          ethanol.
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">Gaseous</span>
                        <p className="text-sm text-muted-foreground">
                          Synthetic Natural Gas (SNG), hydrogen (
                          <Math tex="\text{H}_2" />
                          ), syngas (<Math tex="\text{CO} + \text{H}_2" />
                          ).
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">Solid</span>
                        <p className="text-sm text-muted-foreground">
                          Biomass/waste briquettes and pellets.
                        </p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="method">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Fischer-Tropsch (FT) Process
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Converts syngas (
                          <Math tex="\text{CO} + \text{H}_2" />) into liquid
                          hydrocarbons (diesel, kerosene, lubricants, wax).
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Methanol-to-Gasoline (MTG)
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Converts methanol into high-octane gasoline.
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">Pyrolysis</span>
                        <p className="text-sm text-muted-foreground">
                          Thermal decomposition of biomass/plastics into bio-oil
                          or synthetic crude.
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Fermentation
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Biochemical conversion of sugars/starch into ethanol
                          or biogas.
                        </p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="advanced">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Bio-synfuels
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Non-food biomass (algal biodiesel, cellulosic
                          ethanol).
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Electro-fuels (E-fuels)
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Renewable electricity + captured{" "}
                          <Math tex="\text{CO}_2" /> + water → synthetic
                          methanol/kerosene.
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Hydrogen-based Fuels
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Green <Math tex="\text{H}_2" /> used directly in fuel
                          cells or converted to ammonia/methanol.
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5">
                        <span className="text-sm font-semibold">
                          Carbon-Neutral Fuels
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Paired with CCUS to balance <Math tex="\text{CO}_2" />{" "}
                          emissions.
                        </p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
                <SynfuelsPathwaysSketch />
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showSec7 ? (
        <section
          id="sec-7-energy-sources"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  7. Energy Sources: Renewable vs. Non-Renewable
                </h2>
              </CardTitle>
              <CardDescription>
                <strong>Energy</strong> is the capacity to do work and serves as
                the foundation of all engineering systems.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <DataTable
                columns={[
                  { header: "Aspect", className: "w-36" },
                  { header: "Renewable Sources" },
                  { header: "Non-Renewable Sources" },
                ]}
                rows={ENERGY_COMPARISON_ROWS}
              />
              <BioCcusEnergySketch />
            </CardContent>
          </Card>
        </section>
      ) : null}
    </div>
  );
}

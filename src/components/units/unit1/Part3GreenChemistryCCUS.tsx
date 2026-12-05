import * as React from "react";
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
import { InkHighlight } from "@/components/study/SketchCanvas";
import type { Unit1PartProps } from "./Part1IndustrialChemistry";
import {
  CcusValueChainSketch,
  GreenChemistryWheelSketch,
} from "./Unit1Sketches";

const GREEN_PRINCIPLES: {
  num: number;
  title: string;
  description: React.ReactNode;
}[] = [
  {
    num: 1,
    title: "Prevention",
    description: "Prevent waste rather than treating or cleaning it up afterward.",
  },
  {
    num: 2,
    title: "Atom Economy",
    description:
      "Maximize the incorporation of all starting materials into the final product.",
  },
  {
    num: 3,
    title: "Less Hazardous Chemical Synthesis",
    description:
      "Use and generate substances with minimal toxicity to humans and the environment.",
  },
  {
    num: 4,
    title: "Designing Safer Chemicals",
    description: "Design effective products with minimal toxicity.",
  },
  {
    num: 5,
    title: "Safer Solvents & Auxiliaries",
    description: (
      <>
        Minimize auxiliary substances and use greener solvents (e.g.,
        supercritical <Math tex="\text{CO}_2" />
        ).
      </>
    ),
  },
  {
    num: 6,
    title: "Design for Energy Efficiency",
    description:
      "Minimize energy requirements to reduce greenhouse emissions.",
  },
  {
    num: 7,
    title: "Use of Renewable Feedstocks",
    description: "Prefer renewable raw materials over finite resources.",
  },
  {
    num: 8,
    title: "Reduce Derivatives",
    description:
      "Avoid unnecessary blocking/protecting groups to reduce steps and waste.",
  },
  {
    num: 9,
    title: "Catalysis",
    description:
      "Use selective catalytic reagents instead of stoichiometric reagents.",
  },
  {
    num: 10,
    title: "Design for Degradation",
    description:
      "Ensure products break down into harmless substances after use.",
  },
  {
    num: 11,
    title: "Real-Time Analysis",
    description:
      "Monitor processes in real time to prevent pollution and waste.",
  },
  {
    num: 12,
    title: "Inherently Safer Chemistry",
    description:
      "Design processes to minimize the potential for chemical accidents.",
  },
];

const CAPTURE_TECH_ROWS: React.ReactNode[][] = [
  [
    <strong>Chemical Absorption</strong>,
    <>
      <Math tex="\text{CO}_2" /> absorbed by amines (e.g., MEA) in scrubbers
    </>,
    "Power plants",
  ],
  [
    <strong>Physical Adsorption</strong>,
    <>
      <Math tex="\text{CO}_2" /> adsorbed onto porous solids (zeolites, MOFs)
    </>,
    "Direct Air Capture (DAC)",
  ],
  [
    <strong>Membrane Separation</strong>,
    <>
      Polymeric or ceramic membranes selectively filter{" "}
      <Math tex="\text{CO}_2" />
    </>,
    "Natural gas processing",
  ],
  [
    <strong>Cryogenic Distillation</strong>,
    <>
      Cooling and liquefying <Math tex="\text{CO}_2" /> for separation
    </>,
    "High-purity gas streams",
  ],
  [
    <strong>Biological Fixation</strong>,
    <>
      <Math tex="\text{CO}_2" /> absorbed by algae or microbes
    </>,
    "Bio-CCUS",
  ],
];

const UTILIZATION_PATHWAYS: {
  title: string;
  description: React.ReactNode;
}[] = [
  {
    title: "Enhanced Oil Recovery (EOR)",
    description: (
      <>
        Injecting <Math tex="\text{CO}_2" /> to extract additional crude oil
        while storing <Math tex="\text{CO}_2" /> underground.
      </>
    ),
  },
  {
    title: "Urea & Fertilizers",
    description: (
      <>
        Using <Math tex="\text{CO}_2" /> as a feedstock in urea synthesis.
      </>
    ),
  },
  {
    title: "Mineralization & Building Materials",
    description: (
      <>
        Reacting <Math tex="\text{CO}_2" /> with minerals to form carbonates and{" "}
        <Math tex="\text{CO}_2" />
        -cured concrete blocks.
      </>
    ),
  },
  {
    title: "Synthetic Fuels",
    description: (
      <>
        Converting <Math tex="\text{CO}_2 + \text{H}_2" /> into hydrocarbons
        via Fischer-Tropsch.
      </>
    ),
  },
  {
    title: "Algae Cultivation",
    description: (
      <>
        Using <Math tex="\text{CO}_2" /> to grow algae for biofuels and food.
      </>
    ),
  },
];

const CCUS_INNOVATIONS: {
  title: React.ReactNode;
  description: React.ReactNode;
}[] = [
  {
    title: "Direct Air Capture (DAC)",
    description: (
      <>
        Capturing <Math tex="\text{CO}_2" /> directly from ambient air (e.g.,
        Climeworks, Carbon Engineering).
      </>
    ),
  },
  {
    title: "Solid Sorbents & MOFs",
    description: (
      <>
        High-surface-area Metal-Organic Frameworks for efficient{" "}
        <Math tex="\text{CO}_2" /> capture.
      </>
    ),
  },
  {
    title: (
      <>
        Electrochemical <Math tex="\text{CO}_2" /> Conversion
      </>
    ),
    description: (
      <>
        Converting <Math tex="\text{CO}_2" /> into methanol, formic acid, or
        ethanol.
      </>
    ),
  },
  {
    title: "Carbon-Negative Building Materials",
    description: (
      <>
        Concrete that absorbs more <Math tex="\text{CO}_2" /> during curing
        than it emits.
      </>
    ),
  },
  {
    title: "Bio-CCUS",
    description: (
      <>
        Using algae, cyanobacteria, or engineered organisms to fix{" "}
        <Math tex="\text{CO}_2" /> into biomass.
      </>
    ),
  },
];

export function Part3GreenChemistryCCUS({
  isSectionVisible = () => true,
}: Unit1PartProps) {
  const showSec8 = isSectionVisible("sec-8-green-chemistry");
  const showSec9 = isSectionVisible("sec-9-ccus");

  if (!showSec8 && !showSec9) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      {showSec8 ? (
        <section
          id="sec-8-green-chemistry"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  8. Environmental &amp; Green Chemistry
                </h2>
              </CardTitle>
              <CardDescription>
                <InkHighlight type="underline">
                  <strong>Green Chemistry</strong>
                </InkHighlight>{" "}
                (sustainable or environmentally benign chemistry) focuses on
                designing chemical products and
                processes that reduce or eliminate the use and generation of
                hazardous substances, waste, and excessive energy consumption.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  The 12 Principles of Green Chemistry
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {GREEN_PRINCIPLES.map((principle) => (
                    <div
                      key={principle.num}
                      className="flex flex-col gap-1.5 rounded-lg border border-border/60 bg-muted/35 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{principle.num}</Badge>
                        <span className="text-sm font-semibold">
                          {principle.title}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {principle.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <GreenChemistryWheelSketch />

              <Separator />

              <div className="flex flex-col gap-2">
                <h3 className="text-base font-semibold">
                  Significance, Applications &amp; Challenges
                </h3>
                <Accordion
                  type="multiple"
                  defaultValue={["significance", "applications", "challenges"]}
                  className="w-full"
                >
                  <AccordionItem value="significance">
                    <AccordionTrigger>Significance</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Environmental preservation, improved public/worker health,
                      resource conservation, sustainable development, and
                      long-term economic savings.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="applications">
                    <AccordionTrigger>Applications</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Sustainable pharmaceutical synthesis, eco-friendly
                      agrochemicals, renewable energy components (solar cells,
                      batteries), biodegradable plastics/packaging, low-water
                      eco-friendly textile dyeing, waste upcycling, catalysis,
                      and green solvents.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="challenges">
                    <AccordionTrigger>Challenges</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      High initial investment cost, lack of education/awareness,
                      regulatory/policy barriers, incompatibility with existing
                      infrastructure, scaling up sustainable technologies, and
                      resistance to mindset shift.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showSec9 ? (
        <section
          id="sec-9-ccus"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  9. Carbon Capture, Utilization, and Storage (CCUS)
                </h2>
              </CardTitle>
              <CardDescription>
                <strong>CCUS</strong> is a suite of technologies that captures{" "}
                <Math tex="\text{CO}_2" /> from large point sources (power
                plants, cement, steel, chemical industries) and either utilizes
                it in industrial processes or stores it permanently underground
                (e.g., saline aquifers, depleted oil fields) to support{" "}
                <InkHighlight type="underline">
                  <strong>Net Zero Emissions by 2050</strong>
                </InkHighlight>
                .
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">CCUS Value Chain</h3>
                <FormulaBlock
                  label="End-to-End Flow"
                  tex="\text{Capture} \rightarrow \text{Compression \& Transport} \rightarrow \text{Utilization or Geological Storage}"
                />
                <p className="text-xs text-muted-foreground">
                  <em>
                    (Capture methods include post-combustion, pre-combustion,
                    and oxy-fuel combustion.)
                  </em>
                </p>
                <CcusValueChainSketch />
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  Carbon Capture Technologies
                </h3>
                <DataTable
                  columns={[
                    { header: "Technology", className: "w-44" },
                    { header: "Mechanism" },
                    { header: "Example / Application" },
                  ]}
                  rows={CAPTURE_TECH_ROWS}
                />
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  Carbon Utilization Pathways
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {UTILIZATION_PATHWAYS.map((pathway) => (
                    <div
                      key={pathway.title}
                      className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5"
                    >
                      <span className="text-sm font-semibold">
                        {pathway.title}
                      </span>
                      <p className="text-sm text-muted-foreground">
                        {pathway.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  Recent Innovations in CCUS
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {CCUS_INNOVATIONS.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/35 p-3.5"
                    >
                      <span className="text-sm font-semibold">
                        {item.title}
                      </span>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Alert>
                  <AlertTitle>Advantages</AlertTitle>
                  <AlertDescription>
                    <p>
                      Cuts hard-to-abate industrial emissions, supports the
                      hydrogen economy (blue hydrogen), extends asset life during
                      energy transition, and creates new{" "}
                      <Math tex="\text{CO}_2" />
                      -derived markets.
                    </p>
                  </AlertDescription>
                </Alert>
                <Alert variant="destructive">
                  <AlertTitle>Challenges</AlertTitle>
                  <AlertDescription>
                    <p>
                      High energy-intensive costs, extensive infrastructure needs
                      (pipelines, compressors, storage sites), long-term safety
                      monitoring, and public acceptance.
                    </p>
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}
    </div>
  );
}

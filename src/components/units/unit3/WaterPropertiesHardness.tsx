import { HugeiconsIcon } from "@hugeicons/react";
import {
  DropletsIcon,
  FlaskConicalIcon,
  InformationCircleIcon,
  ScaleIcon,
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
import { DataTable } from "@/components/study/DataTable";
import { FormulaBlock, Math } from "@/components/study/MathBlock";
import { EdtaTitrationSketch, WaterGeometrySketch } from "./Unit3Sketches";

interface WaterPropertiesHardnessProps {
  visibleSections?: Set<string>;
}

const PHYSICAL_PROPERTIES_ROWS = [
  ["Molar Mass", <Math key="mm" tex="18.0151\text{ g/mol}" />],
  [
    "Melting Point / Boiling Point",
    <span key="mpbp" className="inline-flex flex-wrap items-center gap-1">
      <Math tex="0.00^\circ\text{C}" /> / <Math tex="100.00^\circ\text{C}" />
    </span>,
  ],
  [
    <span key="maxd-l">
      Maximum Density (at <Math tex="3.98^\circ\text{C}" />)
    </span>,
    <Math key="maxd-v" tex="1.0000\text{ g/cm}^3" />,
  ],
  [
    <span key="d25-l">
      Density (at <Math tex="25^\circ\text{C}" />)
    </span>,
    <Math key="d25-v" tex="0.99701\text{ g/cm}^3" />,
  ],
  [
    <span key="vp-l">
      Vapour Pressure (at <Math tex="25^\circ\text{C}" />)
    </span>,
    <Math key="vp-v" tex="23.75\text{ torr}" />,
  ],
  [
    <span key="hfus-l">
      Heat of Fusion (<Math tex="0^\circ\text{C}" />)
    </span>,
    <Math key="hfus-v" tex="6.010\text{ kJ/mol}" />,
  ],
  [
    <span key="hvap-l">
      Heat of Vaporization (<Math tex="100^\circ\text{C}" />)
    </span>,
    <Math key="hvap-v" tex="40.65\text{ kJ/mol}" />,
  ],
  [
    <span key="hform-l">
      Heat of Formation (<Math tex="25^\circ\text{C}" />)
    </span>,
    <Math key="hform-v" tex="-285.85\text{ kJ/mol}" />,
  ],
  [
    <span key="ent-l">
      Entropy of Vaporization (<Math tex="25^\circ\text{C}" />)
    </span>,
    <Math key="ent-v" tex="118.8\text{ J/(}^\circ\text{C}\cdot\text{mol)}" />,
  ],
  ["Viscosity", <Math key="visc" tex="0.8903\text{ centipoise}" />],
  [
    <span key="st-l">
      Surface Tension (<Math tex="25^\circ\text{C}" />)
    </span>,
    <Math key="st-v" tex="71.97\text{ dynes/cm}" />,
  ],
];

const HARD_VS_SOFT_ROWS = [
  [
    "Mineral Content",
    <span key="hw-mc">
      Rich in <Math tex="\text{Ca}^{2+}" /> and <Math tex="\text{Mg}^{2+}" />
    </span>,
    <span key="sw-mc">
      Very few minerals; mainly <Math tex="\text{Na}^+" /> ions
    </span>,
  ],
  [
    "Soap Action",
    "Soap is ineffective; no foam/lather",
    "Soap is effective; forms bubbly lather",
  ],
  ["Residue", "Leaves spots on dried dishes", "Leaves no spots"],
  [
    "Taste / Drinking",
    "Adds flavor; sometimes preferred",
    "Salty taste; sometimes not preferred",
  ],
  ["Example", "Groundwater", "Rainwater / Treated water"],
];

const HARDNESS_UNITS_ROWS = [
  [
    "Parts per million",
    <Math key="ppm-s" tex="\text{ppm}" />,
    <span key="ppm-d">
      Parts per <Math tex="10^6" /> parts of water
    </span>,
  ],
  [
    "Milligrams per litre",
    <Math key="mgl-s" tex="\text{mg/L}" />,
    <span key="mgl-d">
      Milligrams per litre (<Math tex="10^6\text{ mg}" />) of water
    </span>,
  ],
  [
    "Degree French",
    <Math key="fr-s" tex="^\circ\text{Fr}" />,
    <span key="fr-d">
      Parts per <Math tex="10^5" /> parts of water
    </span>,
  ],
  [
    "Degree Clark",
    <Math key="cl-s" tex="^\circ\text{Cl}" />,
    <span key="cl-d">
      Parts per <Math tex="70,000" /> parts of water (
      <Math tex="1\text{ grain/gallon}" />)
    </span>,
  ],
  [
    "Milli-equivalents per litre",
    <Math key="meq-s" tex="\text{meq/L}" />,
    <span key="meq-d">
      Milli-equivalents per litre of water (
      <Math tex="1\text{ meq/L} = 50\text{ ppm}" />)
    </span>,
  ],
];

export function WaterPropertiesHardness({
  visibleSections,
}: WaterPropertiesHardnessProps) {
  const isVisible = (id: string) =>
    !visibleSections || visibleSections.has(id);

  return (
    <div className="flex flex-col gap-6">
      {isVisible("water-structure") ? (
        <section
          id="water-structure"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Section 1</Badge>
                <HugeiconsIcon
                  icon={DropletsIcon}
                  className="size-4 text-muted-foreground"
                />
              </div>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  Structure &amp; Physical Properties of Water
                </h2>
              </CardTitle>
              <CardDescription>
                Water (<Math tex="\text{H}_2\text{O}" />) is a polar molecule
                composed of two hydrogen atoms covalently bonded to one oxygen
                atom, capable of forming extensive{" "}
                <strong className="font-semibold text-foreground">
                  hydrogen bonds
                </strong>{" "}
                that give it unique solvent and thermal properties.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Molecular Geometry
                  </span>
                  <p className="text-sm leading-relaxed">
                    <Math tex="\text{O--H}" /> bond length{" "}
                    <Math tex="= 95.8\text{ pm}" />;{" "}
                    <Math tex="\text{H--O--H}" /> bond angle{" "}
                    <Math tex="= 104.45^\circ" />.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Isotopic Forms
                  </span>
                  <p className="text-sm leading-relaxed">
                    Most hydrogen is protium (1 proton); small amounts of{" "}
                    <strong>deuterium</strong> (1 neutron) and{" "}
                    <strong>tritium</strong> (2 neutrons) also occur naturally.
                  </p>
                </div>
              </div>

              <WaterGeometrySketch />

              <div className="flex flex-col gap-2">
                <h3 className="text-base font-semibold">
                  Physical Properties of Water
                </h3>
                <DataTable
                  columns={[
                    { header: "Physical Property" },
                    { header: "Value" },
                  ]}
                  rows={PHYSICAL_PROPERTIES_ROWS}
                />
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {isVisible("hard-soft-water") ? (
        <section
          id="hard-soft-water"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Section 2</Badge>
                <HugeiconsIcon
                  icon={ScaleIcon}
                  className="size-4 text-muted-foreground"
                />
              </div>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  Hard Water vs. Soft Water &amp; Types of Hardness
                </h2>
              </CardTitle>
              <CardDescription>
                <strong className="font-semibold text-foreground">
                  Hardness
                </strong>{" "}
                is the property of water that prevents it from forming lather
                with soap due to dissolved calcium (<Math tex="\text{Ca}^{2+}" />
                ) and magnesium (<Math tex="\text{Mg}^{2+}" />) salts.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <DataTable
                columns={[
                  { header: "Feature" },
                  { header: "Hard Water" },
                  { header: "Soft Water" },
                ]}
                rows={HARD_VS_SOFT_ROWS}
              />

              <Separator />

              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold">Types of Hardness</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/35 p-4 text-sm">
                    <Badge variant="outline" className="w-fit">
                      1. Temporary (Carbonate) Hardness
                    </Badge>
                    <p>
                      <strong className="font-semibold">Cause:</strong>{" "}
                      Dissolved <strong>bicarbonates</strong> of calcium and
                      magnesium—<Math tex="\text{Ca(HCO}_3)_2" /> and{" "}
                      <Math tex="\text{Mg(HCO}_3)_2" />.
                    </p>
                    <p>
                      <strong className="font-semibold">Removal:</strong>{" "}
                      Inexpensive; easily removed by <strong>boiling</strong>,
                      which precipitates insoluble salts that are filtered off:
                    </p>
                    <FormulaBlock
                      label="Boiling Precipitation"
                      tex="\text{Mg(HCO}_3)_2 \xrightarrow{\Delta} \text{Mg(OH)}_2 \downarrow"
                    />
                  </div>

                  <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/35 p-4 text-sm">
                    <Badge variant="outline" className="w-fit">
                      2. Permanent (Non-Carbonate) Hardness
                    </Badge>
                    <p>
                      <strong className="font-semibold">Cause:</strong>{" "}
                      Dissolved <strong>chlorides</strong> (
                      <Math tex="\text{Cl}^-" />
                      ), <strong>sulphates</strong> (
                      <Math tex="\text{SO}_4^{2-}" />
                      ), and <strong>nitrates</strong> (
                      <Math tex="\text{NO}_3^-" />) of{" "}
                      <Math tex="\text{Ca}^{2+}" /> and{" "}
                      <Math tex="\text{Mg}^{2+}" />.
                    </p>
                    <p>
                      <strong className="font-semibold">Removal:</strong>{" "}
                      Cannot be removed by boiling; requires more expensive
                      chemical treatments (e.g., washing soda, lime-soda,
                      zeolite, or ion-exchange).
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {isVisible("estimation-units") ? (
        <section
          id="estimation-units"
          className="study-section scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <Card>
            <CardHeader className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Section 3</Badge>
                <HugeiconsIcon
                  icon={FlaskConicalIcon}
                  className="size-4 text-muted-foreground"
                />
              </div>
              <CardTitle>
                <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                  Estimation &amp; Units of Hardness
                </h2>
              </CardTitle>
              <CardDescription>
                Quantitative estimation via titration and universal expression
                in <Math tex="\text{CaCO}_3" /> equivalents.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  A. Estimation Methods
                </h3>
                <p className="text-sm text-muted-foreground">
                  Hardness is estimated via the{" "}
                  <strong className="text-foreground">
                    Soap Titration Method
                  </strong>{" "}
                  or the{" "}
                  <strong className="text-foreground">
                    EDTA Titration Method
                  </strong>
                  .
                </p>
                <div className="flex flex-col gap-2 rounded-lg border bg-muted/30 p-4">
                  <span className="text-sm font-semibold">
                    EDTA Titration Principle
                  </span>
                  <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-sm">
                    <li>
                      Hard water is buffered to <Math tex="\text{pH} \approx 10" />{" "}
                      using <Math tex="\text{NH}_4\text{Cl} + \text{NH}_4\text{OH}" />
                      .
                    </li>
                    <li>
                      <strong>Eriochrome Black-T (EBT)</strong> indicator is
                      added, forming an unstable <strong>wine-red</strong>{" "}
                      complex with <Math tex="\text{Ca}^{2+}" /> and{" "}
                      <Math tex="\text{Mg}^{2+}" />.
                    </li>
                    <li>
                      Titrating with <strong>EDTA</strong> displaces the
                      indicator to form stable <strong>Metal–EDTA</strong>{" "}
                      complexes.
                    </li>
                    <li>
                      At the endpoint, free EBT indicator turns the solution{" "}
                      <strong>blue</strong>.
                    </li>
                  </ol>
                </div>
                <EdtaTitrationSketch />
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">
                  B. <Math tex="\text{CaCO}_3" /> Equivalents
                </h3>
                <Alert>
                  <HugeiconsIcon icon={InformationCircleIcon} />
                  <AlertTitle>
                    Why <Math tex="\text{CaCO}_3" /> Equivalents?
                  </AlertTitle>
                  <AlertDescription>
                    Hardness is universally expressed in terms of{" "}
                    <strong>
                      <Math tex="\text{CaCO}_3" /> equivalents
                    </strong>{" "}
                    because <Math tex="\text{CaCO}_3" /> has a convenient
                    molecular weight of <Math tex="100\text{ g/mol}" />{" "}
                    (equivalent weight <Math tex="= 50" />) and is the most
                    insoluble salt precipitated in water treatment.
                  </AlertDescription>
                </Alert>
                <FormulaBlock
                  label="CaCO3 Equivalent Formula"
                  tex="\text{CaCO}_3\text{ Equivalent} = \frac{\text{Mass of hardness-causing substance} \times 50}{\text{Chemical equivalent of substance}} = \frac{\text{Mass of substance} \times 100}{\text{Molecular weight of substance}}"
                />
              </div>

              <Separator />

              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold">
                  C. Units &amp; Conversions
                </h3>
                <DataTable
                  columns={[
                    { header: "Unit" },
                    { header: "Symbol" },
                    {
                      header: "Definition (CaCO3 equivalent hardness)",
                    },
                  ]}
                  rows={HARDNESS_UNITS_ROWS}
                />
                <FormulaBlock
                  label="Unit Conversion Relations"
                  tex="1\text{ ppm} = 1\text{ mg/L} = 0.1^\circ\text{Fr} = 0.07^\circ\text{Cl} = 0.02\text{ meq/L}"
                />
                <FormulaBlock
                  label="Cross-Unit Conversions"
                  tex="1^\circ\text{Cl} = 14.3\text{ ppm} = 1.433^\circ\text{Fr} \quad | \quad 1^\circ\text{Fr} = 10\text{ ppm} = 0.7^\circ\text{Cl} \quad | \quad 1\text{ meq/L} = 50\text{ ppm}"
                />
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}
    </div>
  );
}

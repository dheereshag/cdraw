import * as React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  NanoelectronicsSketch,
  NanomaterialDimensionsSketch,
  NanomedicineDeliverySketch,
  NanosensorTransductionSketch,
} from "./Unit2Sketches";

interface Part1NanotechnologyProps {
  searchQuery?: string;
}

function matchesQuery(query: string, text: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return text.toLowerCase().includes(q);
}

const CORE_PRINCIPLES = [
  {
    number: "1",
    title: "High Surface Area-to-Volume Ratio",
    description:
      "A greater proportion of atoms reside on the surface, enhancing chemical reactivity, adsorption capacity, and mechanical strength.",
  },
  {
    number: "2",
    title: "Quantum Effects",
    description:
      "At the nanoscale, electron tunneling, quantum confinement, and discrete energy levels dominate, altering electrical, optical, and magnetic behaviors.",
  },
  {
    number: "3",
    title: "Size-Dependent Properties",
    description:
      "Fundamental properties (melting point, solubility, conductivity, color) vary directly with particle size.",
  },
  {
    number: "4",
    title: "Self-Assembly & Molecular Precision",
    description:
      "Techniques like nanofabrication and self-assembly enable atomic-level structural control.",
  },
];

const METAL_OXIDE_NPS = [
  {
    formula: "\\text{TiO}_2",
    name: "Titanium Dioxide",
    uses: "Photocatalysis, solar cells, coatings.",
  },
  {
    formula: "\\text{ZnO}",
    name: "Zinc Oxide",
    uses: "Semiconductor properties; gas sensors, sunscreens, photocatalysis.",
  },
  {
    formula: "\\text{Fe}_2\\text{O}_3,\\ \\text{Fe}_3\\text{O}_4",
    name: "Iron Oxides",
    uses: "Biomedicine (drug delivery, diagnostics) and magnetism.",
  },
  {
    formula: "\\text{CuO},\\ \\text{Cu}_2\\text{O}",
    name: "Copper Oxides",
    uses: "Catalysis, gas sensing, energy storage.",
  },
  {
    formula: "\\text{Ag}_2\\text{O}",
    name: "Silver Oxide",
    uses: "Antimicrobial applications, sensors, electronics.",
  },
  {
    formula: "\\text{Al}_2\\text{O}_3",
    name: "Aluminum Oxide",
    uses: "Catalysis, coatings, biomedicine.",
  },
  {
    formula: "\\text{CeO}_2",
    name: "Cerium Oxide",
    uses: "Catalysis, gas sensing, biomedicine.",
  },
];

const NANO_PROPERTIES = [
  {
    title: "Mechanical",
    content: (
      <>
        Higher tensile strength, hardness, flexibility, adhesion, and elastic
        modulus due to fewer defects and grain boundaries (e.g., CNTs are{" "}
        <Math tex="\sim 100\times" /> stronger than steel yet lighter). Inorganic
        NPs generally have higher mechanical strength than organic NPs.
      </>
    ),
  },
  {
    title: "Electrical / Electronic",
    content: (
      <>
        Conductivity varies with electron confinement, size, and composition
        (e.g., CNTs and graphene conduct electricity better than copper). Adding
        barium titanate (BT) improves conductivity and dielectric constant via
        its perovskite structure and piezoelectric properties.
      </>
    ),
  },
  {
    title: "Optical",
    content: (
      <>
        Unique light absorption, scattering, and emission (analyzed via basic
        light principles and the Beer-Lambert law). Quantum dots fluoresce in
        size-dependent colors; gold NPs appear red or purple due to{" "}
        <strong>surface plasmon resonance</strong>.
      </>
    ),
  },
  {
    title: "Thermal",
    content: (
      <>
        Can act as superior thermal conductors (e.g., graphene for electronics
        cooling) or thermal insulators. NPs transfer heat better than fluids due
        to direct surface heat transfer; adding <Math tex="\text{SiO}_2" /> to
        polycarbonate increases thermal performance.
      </>
    ),
  },
  {
    title: "Magnetic",
    content: (
      <>
        Exhibit <strong>superparamagnetism</strong>—magnetic only in an external
        field with no retained magnetism afterward (ideal for MRI and targeted
        drug delivery).
      </>
    ),
  },
  {
    title: "Chemical & Surface",
    content: (
      <>
        Dominated by surface atoms, yielding high surface energy, reactivity,
        catalytic behavior, and adsorption capacity.
      </>
    ),
  },
];

export const PART1_SECTION_KEYWORDS = {
  fundamentals:
    "nanotechnology 1 fundamentals nanoscale 1-100 1–100 nm scale reference 10^-9 0.000000001 surface area volume ratio adsorption reactivity mechanical strength quantum effects tunneling confinement discrete energy levels size-dependent melting point solubility conductivity color self-assembly molecular precision nanofabrication",
  classification:
    "nanotechnology 2 classification nanomaterials dimensions 0d 1d 2d 3d point-like needle wire plate sheet bulk graphene nanosheets nanofilms nanolayers mxenes h-bn tmds mofs dendrimers colloids fullerenes buckyballs c60 carbon nanotubes swcnts mwcnts nanodiamonds pure metal au ag pt cu metal oxide monps titanium dioxide tio2 zinc oxide zno iron oxides fe2o3 fe3o4 copper oxides cuo cu2o silver oxide ag2o aluminum oxide al2o3 cerium oxide ceo2 metal-doped metal-organic frameworks composites organic polymeric nanospheres nanocapsules polymeric micelles quantum dots",
  properties:
    "nanotechnology 3 properties nano-scale mechanical tensile strength hardness flexibility adhesion elastic modulus cnts electrical electronic barium titanate bt perovskite piezoelectric optical light absorption scattering emission beer-lambert surface plasmon resonance quantum dots thermal conductors insulators graphene sio2 polycarbonate magnetic superparamagnetism mri chemical surface energy catalytic adsorption",
  applications:
    "nanotechnology 4 major applications recent innovations nanoelectronics moore law 7 nm 20-billion-transistor ballistic transport molecular electronics cnt-fets single-electron transistors sets coulomb blockade quantum dot qled nanowire zno inp si memristors nanomedicine targeted drug delivery liposomes dendrimers polymeric gold silica diagnostics imaging mri covid-19 point-of-care cancer therapy epr enhanced permeability retention active targeting doxil nanofibers silver wound dressings nanosensors chemical biological biosensors physical co2 nox glucose wearables energy solar hydrogen fuel cells batteries environment water purification air filtration nanocatalysts remediation zero-valent iron consumer textiles uv sunscreens food packaging industrial scratch-resistant self-cleaning coatings nano-lubricants concrete",
} as const;

export function hasPart1Match(searchQuery: string): boolean {
  return (
    matchesQuery(searchQuery, PART1_SECTION_KEYWORDS.fundamentals) ||
    matchesQuery(searchQuery, PART1_SECTION_KEYWORDS.classification) ||
    matchesQuery(searchQuery, PART1_SECTION_KEYWORDS.properties) ||
    matchesQuery(searchQuery, PART1_SECTION_KEYWORDS.applications)
  );
}

export const Part1Nanotechnology = React.memo(function Part1Nanotechnology({
  searchQuery = "",
}: Part1NanotechnologyProps) {
  const showFundamentals = matchesQuery(
    searchQuery,
    PART1_SECTION_KEYWORDS.fundamentals
  );

  const showClassification = matchesQuery(
    searchQuery,
    PART1_SECTION_KEYWORDS.classification
  );

  const showProperties = matchesQuery(
    searchQuery,
    PART1_SECTION_KEYWORDS.properties
  );

  const showApplications = matchesQuery(
    searchQuery,
    PART1_SECTION_KEYWORDS.applications
  );

  if (
    !showFundamentals &&
    !showClassification &&
    !showProperties &&
    !showApplications
  ) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      {showFundamentals ? (
        <section
          id="nano-fundamentals"
          className="study-section flex flex-col gap-4 scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 1</Badge>
            <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
              Fundamentals of Nanotechnology
            </h2>
          </div>

          <Card>
            <CardContent className="flex flex-col gap-4 pt-6">
              <p className="leading-relaxed">
                <strong>Nanotechnology</strong> is the branch of science and
                engineering focused on designing, producing, and applying
                structures, devices, and systems by manipulating atoms and
                molecules at the <strong>nanoscale</strong>—typically{" "}
                <Math tex="1\text{--}100\text{ nm}" />.
              </p>

              <FormulaBlock
                label="Scale Reference"
                tex="1\text{ nm} = 10^{-9}\text{ m} = 0.000000001\text{ m}"
              />

              <Alert>
                <AlertTitle>Nano-scale Materials</AlertTitle>
                <AlertDescription>
                  <p>
                    Substances with at least one dimension in the{" "}
                    <Math tex="1\text{--}100\text{ nm}" /> range, exhibiting
                    physical, chemical, and biological properties that differ
                    significantly from their bulk counterparts.
                  </p>
                </AlertDescription>
              </Alert>

              <Separator />

              <div className="flex flex-col gap-3">
                <h3 className="text-base font-semibold">Core Principles</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {CORE_PRINCIPLES.map((principle) => (
                    <div
                      key={principle.number}
                      className="flex flex-col gap-2 rounded-lg border border-border/60 bg-muted/35 p-4"
                    >
                      <div className="flex items-center gap-2 text-base font-semibold leading-snug">
                        <Badge variant="outline">{principle.number}</Badge>
                        <span>{principle.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {principle.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showClassification ? (
        <section
          id="nano-classification"
          className="study-section flex flex-col gap-4 scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 2</Badge>
            <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
              Classification of Nanomaterials
            </h2>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                A. Based on Dimensions
              </CardTitle>
              <CardDescription>
                Categorized by how many dimensions fall within the{" "}
                <Math tex="1\text{--}100\text{ nm}" /> nanoscale range.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={[
                  { header: "Type", className: "w-16" },
                  { header: "Dimensions in Nanoscale (1–100 nm)" },
                  { header: "Characteristics" },
                  { header: "Examples" },
                ]}
                rows={[
                  [
                    <strong key="0d">0D</strong>,
                    <span key="0d-d">
                      All 3 dimensions (<Math tex="x, y, z" />)
                    </span>,
                    "Point-like; amorphous or crystalline; metallic or ceramic.",
                    "Nanoparticles, Quantum Dots (QDs), Fullerenes, Carbon nano-onions, Nanodiamonds, Carbonized polymer dots",
                  ],
                  [
                    <strong key="1d">1D</strong>,
                    <span key="1d-d">
                      2 dimensions (1 dimension <Math tex="> 100\text{ nm}" />)
                    </span>,
                    "Needle- or wire-shaped; standalone or embedded in a matrix.",
                    "Nanotubes, Nanowires, Nanorods, Nanofibers, Nanohorns",
                  ],
                  [
                    <strong key="2d">2D</strong>,
                    <span key="2d-d">
                      1 dimension (2 dimensions <Math tex="> 100\text{ nm}" />)
                    </span>,
                    "Plate- or sheet-like; deposited on substrates or integrated into matrices.",
                    <span key="2d-ex">
                      Graphene, Nanosheets, Nanofilms, Nanolayers, Thin-film
                      multilayers, MXenes, <Math tex="\text{h-BN}" />, TMDs
                    </span>,
                  ],
                  [
                    <strong key="3d">3D</strong>,
                    <span key="3d-d">
                      0 dimensions (All 3 dimensions{" "}
                      <Math tex="> 100\text{ nm}" />)
                    </span>,
                    "Bulk materials composed of nanoscale building blocks forming interfaces.",
                    "Nanostructured bulk materials, Nanoparticle dispersions, Nanowire/nanotube bundles, Multi-nanolayers, Colloids, 3D MOFs, Dendrimers",
                  ],
                ]}
              />
            </CardContent>
          </Card>

          <NanomaterialDimensionsSketch />

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                B. Based on Material Composition
              </CardTitle>
              <CardDescription>
                Grouped by chemical composition: carbon-based, metal-based,
                organic/polymeric, and semiconductor quantum dots.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/35 p-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-semibold">
                      Carbon-Based Nanomaterials
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Allotropes prized for high strength, thermal/chemical
                      stability, and unique electronic properties.
                    </p>
                  </div>
                  <ul className="flex flex-col gap-2 text-sm">
                    <li>
                      <em>Fullerenes (0D):</em> Spherical structures (e.g.,
                      buckyballs, <Math tex="\text{C}_{60}" />); used in drug
                      delivery and imaging.
                    </li>
                    <li>
                      <em>Carbon Nanotubes / CNTs (1D):</em> Cylindrical
                      single-walled (SWCNTs) and multi-walled (MWCNTs); high
                      strength and conductivity; used in electronics,
                      composites, and energy storage.
                    </li>
                    <li>
                      <em>Graphene (2D):</em> Single layer of carbon atoms in
                      a hexagonal lattice; exceptional electrical and
                      mechanical properties; used in electronics, solar cells,
                      and batteries.
                    </li>
                    <li>
                      <em>Nanodiamonds (0D/3D):</em> Used in catalysis, drug
                      delivery, and biomedical imaging.
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/35 p-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-semibold">
                      Organic &amp; Polymeric Nanoparticles
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Natural or synthetic polymer NPs used in drug delivery and
                      packaging.
                    </p>
                  </div>
                  <ul className="flex flex-col gap-2 text-sm">
                    <li>
                      <em>Nanospheres:</em> Matrix systems with uniform drug
                      distribution.
                    </li>
                    <li>
                      <em>Nanocapsules:</em> Reservoir systems with a drug
                      core surrounded by a polymer membrane.
                    </li>
                    <li>
                      <em>Polymeric Micelles:</em> Self-assembled structures
                      with a hydrophobic core and hydrophilic corona for
                      hydrophobic drugs.
                    </li>
                    <li>
                      <em>Dendrimers:</em> Branched, tree-like polymer
                      structures.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/35 p-4">
                <h3 className="text-base font-semibold">
                  Metal-Based Nanomaterials
                </h3>
                <div className="flex flex-col gap-3 text-sm">
                  <ul className="flex flex-col gap-2">
                    <li>
                      <em>Pure Metal NPs:</em> Single metal elements such as{" "}
                      <Math tex="\text{Au}" />, <Math tex="\text{Ag}" />,{" "}
                      <Math tex="\text{Pt}" />, and <Math tex="\text{Cu}" />.
                    </li>
                    <li>
                      <em>Metal-Doped Nanomaterials:</em> Foreign elements
                      incorporated into metal/metal oxide NPs to enhance
                      properties.
                    </li>
                    <li>
                      <em>Metal-Organic Frameworks (MOFs):</em> Porous
                      crystalline materials with metal ion cores.
                    </li>
                    <li>
                      <em>Metal-Based Composites:</em> Hybrid materials
                      combining metal NPs with polymers or other matrices.
                    </li>
                  </ul>

                  <Accordion type="single" collapsible defaultValue="monps">
                    <AccordionItem value="monps" className="border-t pt-1">
                      <AccordionTrigger className="py-2 text-sm font-semibold">
                        Metal Oxide NPs (MONPs) — High Surface Area &amp;
                        Reactivity (7 Key Oxides)
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="grid gap-2 pt-2 sm:grid-cols-2">
                          {METAL_OXIDE_NPS.map((oxide) => (
                            <div
                              key={oxide.name}
                              className="flex flex-col gap-1 rounded-md border bg-card p-3"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold">
                                  <Math tex={oxide.formula} />
                                </span>
                                <Badge variant="outline">{oxide.name}</Badge>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {oxide.uses}
                              </p>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>

              <Alert>
                <AlertTitle>Quantum Dots (QDs)</AlertTitle>
                <AlertDescription>
                  Semiconductor nanocrystals exhibiting pronounced quantum
                  confinement effects.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showProperties ? (
        <section
          id="nano-properties"
          className="study-section flex flex-col gap-4 scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 3</Badge>
            <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
              Properties of Nano-scale Materials
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {NANO_PROPERTIES.map((prop) => (
              <Card key={prop.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{prop.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {prop.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {showApplications ? (
        <section
          id="nano-applications"
          className="study-section flex flex-col gap-4 scroll-mt-[var(--header-offset,7rem)] sm:scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 4</Badge>
            <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
              Major Applications &amp; Recent Innovations in Nanotechnology
            </h2>
          </div>

          <Tabs defaultValue="nanoelectronics" className="w-full">
            <TabsList className="flex min-h-9 w-full flex-wrap justify-start group-data-[orientation=horizontal]/tabs:h-auto">
              <TabsTrigger value="nanoelectronics">
                A. Nanoelectronics
              </TabsTrigger>
              <TabsTrigger value="nanomedicine">B. Nanomedicine</TabsTrigger>
              <TabsTrigger value="nanosensors">C. Nanosensors</TabsTrigger>
              <TabsTrigger value="other">
                D. Energy, Environment &amp; Industry
              </TabsTrigger>
            </TabsList>

            <TabsContent value="nanoelectronics" className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Nanoelectronics</CardTitle>
                  <CardDescription>
                    Deals with nanoscale components (<Math tex="< 100\text{ nm}" />)
                    to overcome traditional silicon scaling limits (Moore&apos;s
                    Law) and build smaller, faster, energy-efficient devices
                    (e.g., <Math tex="7\text{ nm}" /> transistors enabling{" "}
                    <Math tex="20" />-billion-transistor chips).
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <Alert>
                    <AlertTitle>Key Principle – Ballistic Transport</AlertTitle>
                    <AlertDescription>
                      Electrons travel through nanoscale materials without
                      scattering, increasing speed and reducing resistance.
                    </AlertDescription>
                  </Alert>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-semibold">
                      Device Types &amp; Components
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                      <li>
                        <strong className="text-foreground">
                          Molecular Electronics:
                        </strong>{" "}
                        Individual molecules acting as wires, switches, or
                        diodes.
                      </li>
                      <li>
                        <strong className="text-foreground">CNT-FETs:</strong>{" "}
                        Carbon nanotubes replacing silicon for high mobility,
                        flexibility, and low power.
                      </li>
                      <li>
                        <strong className="text-foreground">
                          Single-Electron Transistors (SETs):
                        </strong>{" "}
                        Control current one electron at a time via the{" "}
                        <strong>Coulomb blockade effect</strong>; ideal for
                        ultra-low-power circuits and quantum computing.
                      </li>
                      <li>
                        <strong className="text-foreground">
                          Quantum Dot Devices:
                        </strong>{" "}
                        Used in transistors, QLED displays, and solar cells.
                      </li>
                      <li>
                        <strong className="text-foreground">
                          Nanowire-Based Transistors:
                        </strong>{" "}
                        Use <Math tex="\text{ZnO}" />, <Math tex="\text{InP}" />,
                        or <Math tex="\text{Si}" /> nanowires for ultra-thin
                        FETs with fast switching.
                      </li>
                      <li>
                        <strong className="text-foreground">
                          Other Nano-Variants:
                        </strong>{" "}
                        Molecular/tunnel diodes, CNT/graphene interconnects,
                        nanoscale dielectric capacitors, and non-volatile memory
                        (nanocrystal flash, memristors).
                      </li>
                    </ul>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Advantages</p>
                      <p className="text-sm text-muted-foreground">
                        Miniaturization, higher speed (reduced capacitance),
                        lower power consumption, higher chip density, and
                        flexible/wearable electronics.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Challenges</p>
                      <p className="text-sm text-muted-foreground">
                        Atomic-level fabrication difficulty, unpredictable
                        quantum effects, localized heat dissipation, CMOS
                        integration compatibility, and mass-production
                        reliability.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <NanoelectronicsSketch />
            </TabsContent>

            <TabsContent value="nanomedicine" className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Nanomedicine</CardTitle>
                  <CardDescription>
                    Applies nanoparticles (<Math tex="1\text{--}100\text{ nm}" />)
                    at the molecular level for targeted, personalized
                    healthcare.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-semibold">
                      Targeted Drug Delivery
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Drugs are encapsulated in or attached to nanocarriers to
                      target specific cells and minimize side effects:
                    </p>
                    <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                      <li>
                        <strong className="text-foreground">Liposomes:</strong>{" "}
                        Biocompatible; carry both hydrophilic and hydrophobic
                        drugs.
                      </li>
                      <li>
                        <strong className="text-foreground">Dendrimers:</strong>{" "}
                        Branched polymers with high drug-loading capacity.
                      </li>
                      <li>
                        <strong className="text-foreground">
                          Polymeric NPs:
                        </strong>{" "}
                        Biodegradable with customizable drug release.
                      </li>
                      <li>
                        <strong className="text-foreground">Gold NPs:</strong>{" "}
                        Surface-modifiable for combined imaging and delivery.
                      </li>
                      <li>
                        <strong className="text-foreground">Silica NPs:</strong>{" "}
                        Porous, high surface area for multi-drug loading.
                      </li>
                    </ul>
                  </div>

                  <Separator />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">
                        Diagnostics &amp; Imaging
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Quantum dots (fluorescent labeling), magnetic NPs (MRI
                        contrast), and gold NPs (colorimetric assays like
                        COVID-19 tests and tumor detection) for early,
                        point-of-care diagnosis.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">
                        Other Medical Uses
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Nanofibers for tissue engineering; silver NPs as
                        antibacterial agents in wound dressings.
                      </p>
                    </div>
                  </div>

                  <Alert>
                    <AlertTitle>Cancer Therapy</AlertTitle>
                    <AlertDescription className="flex flex-col gap-1">
                      <span>
                        <strong>Passive Targeting:</strong> Exploits the{" "}
                        <strong>
                          EPR (Enhanced Permeability and Retention)
                        </strong>{" "}
                        effect in tumors.
                      </span>
                      <span>
                        <strong>Active Targeting:</strong> Surface ligands bind
                        to overexpressed receptors on cancer cells.
                      </span>
                      <span>
                        <strong>Example:</strong> <strong>Doxil</strong>{" "}
                        (liposomal doxorubicin).
                      </span>
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
              <NanomedicineDeliverySketch />
            </TabsContent>

            <TabsContent value="nanosensors" className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Nanosensors</CardTitle>
                  <CardDescription>
                    Miniaturized devices using nanomaterials to detect physical,
                    chemical, or biological signals with high sensitivity and
                    specificity.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <DataTable
                    columns={[
                      { header: "Sensor Type" },
                      { header: "Detects" },
                      { header: "Examples" },
                    ]}
                    rows={[
                      [
                        <strong key="chem">Chemical</strong>,
                        "Gases, pollutants, pH",
                        <span key="chem-ex">
                          <Math tex="\text{CO}_2" /> sensors,{" "}
                          <Math tex="\text{NO}_x" /> detectors
                        </span>,
                      ],
                      [
                        <strong key="bio">Biological (Biosensors)</strong>,
                        "Biomolecules (glucose, DNA, antigens)",
                        "Glucose sensors, COVID-19 tests",
                      ],
                      [
                        <strong key="phys">Physical</strong>,
                        "Pressure, temperature, strain",
                        "Wearable health-monitoring sensors",
                      ],
                    ]}
                  />

                  <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                    <p className="mb-1 font-semibold">Common Materials</p>
                    <p className="text-muted-foreground">
                      CNTs (high conductivity for gas sensing), graphene (high
                      surface area/flexibility), gold NPs (optical biosensing),
                      and <Math tex="\text{ZnO}/\text{TiO}_2" /> (pollutant
                      detection).
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Advantages</p>
                      <p className="text-sm text-muted-foreground">
                        Ultra-high sensitivity, rapid/real-time detection,
                        compact/portable, and IoT/AI integration.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Challenges</p>
                      <p className="text-sm text-muted-foreground">
                        Selectivity in complex environments,
                        calibration/stability, <em>in vivo</em>{" "}
                        biocompatibility, and cost-effective mass production.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <NanosensorTransductionSketch />
            </TabsContent>

            <TabsContent value="other">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Energy, Environment, Consumer &amp; Industrial Applications
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border bg-muted/30 p-3">
                    <p className="mb-1 text-sm font-semibold">Energy</p>
                    <p className="text-sm text-muted-foreground">
                      Higher-efficiency solar cells, hydrogen fuel cells, and
                      nano-batteries.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-muted/30 p-3">
                    <p className="mb-1 text-sm font-semibold">Environment</p>
                    <p className="text-sm text-muted-foreground">
                      Water purification (nanofilters,{" "}
                      <Math tex="\text{TiO}_2" />, CNTs), air filtration
                      (nanocatalysts), and soil/water remediation (zero-valent
                      iron NPs).
                    </p>
                  </div>
                  <div className="rounded-lg border bg-muted/30 p-3">
                    <p className="mb-1 text-sm font-semibold">
                      Consumer Products
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Stain/water-repellent textiles, transparent UV sunscreens (
                      <Math tex="\text{ZnO}" />, <Math tex="\text{TiO}_2" />),
                      and antimicrobial food packaging.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-muted/30 p-3">
                    <p className="mb-1 text-sm font-semibold">
                      Industrial &amp; Mechanical
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Scratch-resistant/self-cleaning coatings,
                      friction-reducing nano-lubricants, and stronger, more
                      durable concrete.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      ) : null}
    </div>
  );
});

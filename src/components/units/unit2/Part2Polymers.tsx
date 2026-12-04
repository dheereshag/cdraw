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
  CrystallinityAndPhaSketch,
  PolymerArchitecturesSketch,
  ThermoplasticVsThermosetSketch,
} from "./Unit2Sketches";

interface Part2PolymersProps {
  searchQuery?: string;
}

function matchesQuery(query: string, text: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return text.toLowerCase().includes(q);
}

export const PART2_SECTION_KEYWORDS = {
  fundamentals:
    "part ii polymeric materials 5 fundamentals polymers monomer polymerization ethene c2h4 polythene 100,000 100000 historical milestones natural dna rna proteins polysaccharides rubber thomas hancock charles goodyear vulcanization pvc 1838 polystyrene 1839 bakelite 1909 rayon 1911 herman staudinger 1919 functionality f=1 f=2 f>=3 monofunctional bifunctional polyfunctional linear cross-linked network",
  classification:
    "part ii polymeric materials 6 classification polymers origin source structure mode formation addition condensation thermal response molecular forces elastomers fibers tacticity isotactic syndiotactic atactic crystallinity polarity homo-chain hetero-chain linear cyclic branched network cross-linked thermoplastics thermosetting van der waals covalent recyclable moldable polyethylene polypropylene teflon ptfe polyurethanes di-isocyanate polyol bakelite phenolic resins phenol formaldehyde novolac resol curing",
  properties:
    "part ii polymeric materials 7 key polymer properties molecular weight degree of polymerization dp xn mn mw m0 56,000 56000 28 2000 worked example flow viscosity commercial range crystallinity amorphous tacticity branching hdpe ldpe intermolecular forces hydrogen bonding nylon cooling rate x-ray diffraction xrd density differential scanning calorimetry dsc melting enthalpy opaque transparent pmma polycarbonate pet polystyrene",
  generalApps:
    "part ii polymeric materials 8 general applications polymers packaging bags bottles automotive interiors bumpers medical sutures prosthetics textiles fabrics carpets electronics wire coatings insulating construction agriculture pipes panels films",
  biodegradable:
    "part ii polymeric materials 9 biodegradable polymers recent innovations non-toxic co2 h2o biomass natural starch cellulose chitosan synthetic pla pga pcl pbs microbial pha phb polylactic acid c3h4o2 corn starch sugarcane cassava polycondensation ring-opening 3d printing mulch films polyhydroxyalkanoates carbon-excess nitrogen phosphorus cupriavidus necator alcaligenes eutrophus bacillus megaterium fermentation cell harvesting extraction purification phv phbv pho phhx water-insoluble microbeads",
} as const;

export function hasPart2Match(searchQuery: string): boolean {
  return (
    matchesQuery(searchQuery, PART2_SECTION_KEYWORDS.fundamentals) ||
    matchesQuery(searchQuery, PART2_SECTION_KEYWORDS.classification) ||
    matchesQuery(searchQuery, PART2_SECTION_KEYWORDS.properties) ||
    matchesQuery(searchQuery, PART2_SECTION_KEYWORDS.generalApps) ||
    matchesQuery(searchQuery, PART2_SECTION_KEYWORDS.biodegradable)
  );
}

export function Part2Polymers({ searchQuery = "" }: Part2PolymersProps) {
  const showFundamentals = matchesQuery(
    searchQuery,
    PART2_SECTION_KEYWORDS.fundamentals
  );

  const showClassification = matchesQuery(
    searchQuery,
    PART2_SECTION_KEYWORDS.classification
  );

  const showProperties = matchesQuery(
    searchQuery,
    PART2_SECTION_KEYWORDS.properties
  );

  const showGeneralApps = matchesQuery(
    searchQuery,
    PART2_SECTION_KEYWORDS.generalApps
  );

  const showBiodegradable = matchesQuery(
    searchQuery,
    PART2_SECTION_KEYWORDS.biodegradable
  );

  if (
    !showFundamentals &&
    !showClassification &&
    !showProperties &&
    !showGeneralApps &&
    !showBiodegradable
  ) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <Badge variant="outline" className="w-fit">
          Part II
        </Badge>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          Polymeric Materials &amp; Biodegradable Polymers
        </h2>
      </div>

      {showFundamentals ? (
        <section
          id="polymer-fundamentals"
          className="flex flex-col gap-4 scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 5</Badge>
            <h3 className="text-lg font-semibold sm:text-xl">
              Fundamentals of Polymers
            </h3>
          </div>

          <Card>
            <CardContent className="flex flex-col gap-4 pt-6">
              <ul className="flex flex-col gap-2 leading-relaxed">
                <li>
                  <strong>Polymer</strong> (
                  <em>Greek: poly = many, meros = part</em>):
                  High-molecular-weight macromolecules built by chemically
                  linking a large number of small repeating units called{" "}
                  <strong>monomers</strong> (typically a few thousand to{" "}
                  <Math tex="100{,}000" /> units).
                </li>
                <li>
                  <strong>Polymerization:</strong> The chemical reaction by
                  which monomers combine (with or without releasing byproducts
                  like water) to form a polymer (e.g., ethene{" "}
                  <Math tex="\text{C}_2\text{H}_4 \rightarrow" /> polythene).
                </li>
              </ul>

              <Separator />

              <div className="flex flex-col gap-2">
                <h4 className="font-semibold">Historical Milestones</h4>
                <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <li>
                    <em className="font-medium text-foreground">
                      Natural polymers
                    </em>{" "}
                    (DNA, RNA, proteins, polysaccharides) have always existed.
                  </li>
                  <li>
                    <em className="font-medium text-foreground">
                      Rubber modification:
                    </em>{" "}
                    Thomas Hancock (blending additives) and Charles Goodyear
                    (vulcanization with sulfur).
                  </li>
                  <li>
                    <em className="font-medium text-foreground">
                      Early synthetics:
                    </em>{" "}
                    PVC (<Math tex="1838" />, accidental), Polystyrene (
                    <Math tex="1839" />), Bakelite (<Math tex="1909" />), and
                    Rayon (<Math tex="1911" />).
                  </li>
                  <li>
                    <em className="font-medium text-foreground">
                      Modern theory:
                    </em>{" "}
                    Herman Staudinger (<Math tex="1919" />) established that
                    polymers are long, covalently bonded macromolecules.
                  </li>
                </ul>
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h4 className="font-semibold">
                    Functionality of Monomers (<Math tex="f" />)
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    The number of bonds a monomer&apos;s repeating unit can form
                    with other monomers:
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <Card className="bg-muted/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Badge variant="outline">
                          <Math tex="f = 1" />
                        </Badge>
                        <span>Monofunctional</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Causes chain termination; cannot form polymers.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Badge variant="outline">
                          <Math tex="f = 2" />
                        </Badge>
                        <span>Bifunctional</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Forms <strong>linear polymers</strong> (thermoplastics).
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Badge variant="outline">
                          <Math tex="f \ge 3" />
                        </Badge>
                        <span>Polyfunctional</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Creates branching points, leading to{" "}
                        <strong>cross-linked / network polymers</strong>{" "}
                        (thermosets).
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>

          <PolymerArchitecturesSketch />
        </section>
      ) : null}

      {showClassification ? (
        <section
          id="polymer-classification"
          className="flex flex-col gap-4 scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 6</Badge>
            <h3 className="text-lg font-semibold sm:text-xl">
              Classification of Polymers
            </h3>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                8-Basis Classification Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={[
                  { header: "Basis of Classification" },
                  { header: "Types" },
                ]}
                rows={[
                  [
                    <strong key="origin">Origin / Source</strong>,
                    "Natural, Semi-synthetic, Synthetic",
                  ],
                  [
                    <strong key="struct">Structure</strong>,
                    "Linear, Branched, Cyclic, Cross-linked / Network",
                  ],
                  [
                    <strong key="mode">Mode of Formation</strong>,
                    "Addition, Condensation",
                  ],
                  [
                    <strong key="thermal">Thermal Response</strong>,
                    "Thermoplastic, Thermosetting",
                  ],
                  [
                    <strong key="forces">Molecular Forces</strong>,
                    "Thermoplastics, Thermosets, Elastomers, Fibers",
                  ],
                  [
                    <strong key="tacticity">Tacticity</strong>,
                    "Isotactic, Syndiotactic, Atactic",
                  ],
                  [
                    <strong key="cryst">Crystallinity</strong>,
                    "Crystalline, Semi-crystalline, Non-crystalline (Amorphous)",
                  ],
                  [
                    <strong key="polarity">Polarity / Chain</strong>,
                    "Polar vs. Non-polar; Homo-chain vs. Hetero-chain",
                  ],
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Key Structural Types</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border bg-muted/30 p-3">
                <p className="mb-1 text-sm font-semibold">Linear</p>
                <p className="text-sm text-muted-foreground">
                  Single continuous chain with two ends.
                </p>
              </div>
              <div className="rounded-lg border bg-muted/30 p-3">
                <p className="mb-1 text-sm font-semibold">Cyclic</p>
                <p className="text-sm text-muted-foreground">
                  Closed ring with no chain ends; properties differ completely
                  from linear analogs.
                </p>
              </div>
              <div className="rounded-lg border bg-muted/30 p-3">
                <p className="mb-1 text-sm font-semibold">Branched</p>
                <p className="text-sm text-muted-foreground">
                  Side chains attached to a main chain at branch points.
                </p>
              </div>
              <div className="rounded-lg border bg-muted/30 p-3">
                <p className="mb-1 text-sm font-semibold">
                  Network / Cross-linked
                </p>
                <p className="text-sm text-muted-foreground">
                  3D structure where chains are interconnected by covalent
                  junction points (no distinct main chain).
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Thermoplastics</CardTitle>
                <CardDescription>
                  Held together by weak <strong>van der Waals forces</strong>.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
                <p>
                  Hard at room temperature, soften/melt when heated (chains slip
                  past each other), and solidify on cooling—making them moldable
                  and recyclable.
                </p>
                <p>
                  <strong className="text-foreground">Examples:</strong>{" "}
                  Polyethylene, polypropylene, polystyrene, Teflon (PTFE), PVC.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Thermosetting Polymers
                </CardTitle>
                <CardDescription>
                  Held together by strong <strong>covalent cross-links</strong>{" "}
                  (space-network structure).
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
                <p>
                  Irreversibly harden upon heating, cannot be softened/recycled
                  without breaking covalent bonds, and are stronger, more rigid,
                  and more brittle than thermoplastics.
                </p>
                <p>
                  <strong className="text-foreground">Examples:</strong>{" "}
                  Bakelite (phenolic resins), polyurethanes (formed from
                  di-isocyanate + polyol).
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">Case Study</Badge>
                <CardTitle className="text-base">
                  Phenolic Resins (Bakelite)
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-semibold">Synthesis</h4>
                <p className="text-sm text-muted-foreground">
                  Exothermic condensation polymerization of{" "}
                  <strong>phenol + formaldehyde</strong>:
                </p>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <li>
                    Acid catalyst (<Math tex="\text{P}:\text{F} > 1" />){" "}
                    <Math tex="\rightarrow" /> <strong>Novolac</strong> (linear
                    polymer).
                  </li>
                  <li>
                    Base catalyst (<Math tex="\text{P}:\text{F} < 1" />){" "}
                    <Math tex="\rightarrow" /> <strong>Resol</strong>.
                  </li>
                  <li>
                    Curing with formaldehyde cross-links the chains into{" "}
                    <strong>Bakelite</strong> (3D space-network polymer).
                  </li>
                </ul>
              </div>

              <Separator />

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border bg-muted/30 p-3">
                  <p className="mb-1 text-sm font-semibold">
                    Properties (Low DP)
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Soft, excellent adhesives (used as bonding glue for
                    laminated wood).
                  </p>
                </div>
                <div className="rounded-lg border bg-muted/30 p-3">
                  <p className="mb-1 text-sm font-semibold">
                    Properties (High DP)
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Hard, rigid, scratch-resistant, infusible, heat-resistant,
                    chemically resistant (to non-oxidizing acids, salts, organic
                    solvents), and excellent electrical insulators.
                  </p>
                </div>
              </div>

              <Alert>
                <AlertTitle>Uses</AlertTitle>
                <AlertDescription>
                  Electrical switches/plugs, molded radio/TV parts, combs,
                  fountain pen barrels, decorative laminates, and impregnating
                  wood/paper/fabrics.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <ThermoplasticVsThermosetSketch />
        </section>
      ) : null}

      {showProperties ? (
        <section
          id="polymer-properties"
          className="flex flex-col gap-4 scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 7</Badge>
            <h3 className="text-lg font-semibold sm:text-xl">
              Key Polymer Properties
            </h3>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                A. Molecular Weight &amp; Degree of Polymerization (DP)
              </CardTitle>
              <CardDescription>
                <strong>
                  Degree of Polymerization (<Math tex="DP" /> or{" "}
                  <Math tex="X_n" />)
                </strong>
                : The number of repeating monomer units in a polymer chain.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <FormulaBlock
                label="Degree of Polymerization"
                tex="DP = \frac{M}{M_0}"
              />

              <p className="text-sm text-muted-foreground leading-relaxed">
                where <Math tex="M" /> is the average molecular weight of the
                polymer (<Math tex="M_n" /> for number-average,{" "}
                <Math tex="M_w" /> for weight-average) and{" "}
                <Math tex="M_0" /> is the molecular weight of the monomer unit.
              </p>

              <Alert>
                <AlertTitle>Worked Example</AlertTitle>
                <AlertDescription>
                  <p>
                    If <Math tex="M_n = 56{,}000" /> and <Math tex="M_0 = 28" />
                    , then{" "}
                    <Math tex="DP_n = \frac{56{,}000}{28} = 2000" />.
                  </p>
                </AlertDescription>
              </Alert>

              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-semibold">Significance of DP</h4>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <li>
                    As DP increases, mechanical properties (tensile strength,
                    ductility, hardness) rise sharply and eventually level off.
                  </li>
                  <li>
                    Melt <strong>flow viscosity</strong> rises rapidly with
                    increasing DP, defining an optimal{" "}
                    <strong>commercial range</strong> that balances strength
                    with processability.
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                B. Crystallinity in Polymers
              </CardTitle>
              <CardDescription>
                The degree of structural order—how regularly polymer chains pack
                together. Polymers contain <strong>crystalline regions</strong>{" "}
                (ordered, dense) and <strong>amorphous regions</strong>{" "}
                (random, less dense).
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-semibold">
                  Factors Affecting Crystallinity
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                    <p className="mb-1 font-semibold">
                      1. Chain Regularity (Tacticity)
                    </p>
                    <p className="text-muted-foreground">
                      Isotactic and syndiotactic polymers are more crystalline;
                      atactic polymers are mostly amorphous.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                    <p className="mb-1 font-semibold">2. Chain Branching</p>
                    <p className="text-muted-foreground">
                      Linear polymers (e.g., HDPE) are highly crystalline;
                      branched polymers (e.g., LDPE) have low crystallinity.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                    <p className="mb-1 font-semibold">
                      3. Intermolecular Forces
                    </p>
                    <p className="text-muted-foreground">
                      Strong hydrogen bonding or dipole-dipole interactions
                      increase crystallinity (e.g., Nylon via{" "}
                      <Math tex="-\text{NH}" /> and <Math tex="-\text{CO}" />{" "}
                      groups).
                    </p>
                  </div>
                  <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                    <p className="mb-1 font-semibold">4. Cooling Rate</p>
                    <p className="text-muted-foreground">
                      Slow cooling favors crystallinity; rapid cooling produces
                      amorphous structures.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-semibold">
                  Measurement Techniques
                </h4>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <li>
                    <strong className="text-foreground">
                      X-ray Diffraction (XRD):
                    </strong>{" "}
                    Sharp peaks = crystalline; broad peaks = amorphous.
                  </li>
                  <li>
                    <strong className="text-foreground">
                      Density Measurements:
                    </strong>{" "}
                    Higher density = higher crystallinity.
                  </li>
                  <li>
                    <strong className="text-foreground">
                      Differential Scanning Calorimetry (DSC):
                    </strong>{" "}
                    Measures melting enthalpy.
                  </li>
                </ul>
              </div>

              <Separator />

              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-semibold">
                  Crystalline vs. Amorphous Polymers
                </h4>
                <DataTable
                  columns={[
                    { header: "Property" },
                    { header: "Crystalline Polymers" },
                    { header: "Amorphous Polymers" },
                  ]}
                  rows={[
                    [
                      <strong key="sd">Strength &amp; Density</strong>,
                      "Higher",
                      "Lower",
                    ],
                    [
                      <strong key="oc">Optical Clarity</strong>,
                      "Opaque",
                      "Transparent",
                    ],
                    [<strong key="sol">Solubility</strong>, "Lower", "Higher"],
                    [
                      <strong key="cr">Chemical Resistance</strong>,
                      "Higher",
                      "Lower",
                    ],
                    [
                      <strong key="ex">Examples</strong>,
                      "HDPE, Nylon, PET",
                      "Polystyrene, PMMA, Polycarbonate",
                    ],
                  ]}
                />
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {showGeneralApps ? (
        <section
          id="polymer-applications"
          className="flex flex-col gap-4 scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 8</Badge>
            <h3 className="text-lg font-semibold sm:text-xl">
              General Applications of Polymers
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Packaging</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Bags, bottles (flexibility, moisture resistance).
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Automotive</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Interiors, bumpers (lightweight, durable).
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Medical</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Sutures, prosthetics (biocompatibility).
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Textiles</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Fabrics, carpets (strength, elasticity).
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Electronics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Wire coatings, insulating components.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Construction &amp; Agriculture
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Pipes, structural panels, agricultural films.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      ) : null}

      {showBiodegradable ? (
        <section
          id="biodegradable-polymers"
          className="flex flex-col gap-4 scroll-mt-20"
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Section 9</Badge>
            <h3 className="text-lg font-semibold sm:text-xl">
              Biodegradable Polymers (Recent Innovations)
            </h3>
          </div>

          <Card>
            <CardContent className="flex flex-col gap-4 pt-6">
              <p className="leading-relaxed">
                Polymers that decompose naturally via microorganisms, heat,
                moisture, and enzymes into non-toxic byproducts (
                <Math tex="\text{CO}_2" />, <Math tex="\text{H}_2\text{O}" />,
                biomass).
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                  <p className="mb-1 font-semibold">Natural Biopolymers</p>
                  <p className="text-muted-foreground">
                    Starch, cellulose, chitosan.
                  </p>
                </div>
                <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                  <p className="mb-1 font-semibold">Synthetic Biodegradable</p>
                  <p className="text-muted-foreground">PLA, PGA, PCL, PBS.</p>
                </div>
                <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                  <p className="mb-1 font-semibold">Microbial Biopolymers</p>
                  <p className="text-muted-foreground">PHA, PHB.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="pla" className="w-full">
            <TabsList className="flex min-h-9 w-full flex-wrap justify-start group-data-[orientation=horizontal]/tabs:h-auto">
              <TabsTrigger value="pla">A. Polylactic Acid (PLA)</TabsTrigger>
              <TabsTrigger value="phas">
                B. Polyhydroxyalkanoates (PHAs)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pla">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Polylactic Acid (PLA)
                  </CardTitle>
                  <CardDescription>
                    A thermoplastic aliphatic polyester with formula{" "}
                    <Math tex="(\text{C}_3\text{H}_4\text{O}_2)_n" />, derived
                    from renewable resources (corn starch, sugarcane, cassava)
                    via sugar fermentation to lactic acid followed by
                    polycondensation or ring-opening polymerization.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Properties</p>
                      <p className="text-sm text-muted-foreground">
                        Biodegradable in industrial compost, mechanical strength
                        comparable to PET/PS, transparent, easily moldable, and
                        ideal for 3D printing.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Applications</p>
                      <p className="text-sm text-muted-foreground">
                        Packaging (bottles, trays, films), medical (sutures,
                        implants, drug carriers), textiles, 3D printing
                        filaments, and agricultural mulch films.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Advantages</p>
                      <p className="text-sm text-muted-foreground">
                        Renewable, biocompatible, low greenhouse gas emissions
                        during production.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Limitations</p>
                      <p className="text-sm text-muted-foreground">
                        Brittle (low impact resistance), requires
                        high-temperature/humidity industrial composting,
                        degrades slowly in marine/landfill environments, and
                        competes with food crops.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="phas">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Polyhydroxyalkanoates (PHAs)
                  </CardTitle>
                  <CardDescription>
                    A family of microbially synthesized biodegradable polyesters
                    produced as intracellular granules by bacteria under{" "}
                    <strong>carbon-excess</strong> and{" "}
                    <strong>nitrogen/phosphorus-limited</strong> conditions.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex flex-col gap-3">
                    <h4 className="text-sm font-semibold">
                      Production Process
                    </h4>
                    <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                      <li>
                        <strong className="text-foreground">
                          Microorganisms:
                        </strong>{" "}
                        <em>Cupriavidus necator</em>,{" "}
                        <em>Alcaligenes eutrophus</em>,{" "}
                        <em>Bacillus megaterium</em>.
                      </li>
                      <li>
                        <strong className="text-foreground">Feedstocks:</strong>{" "}
                        Glucose, sucrose, glycerol, or agro-industrial
                        waste/waste oils.
                      </li>
                    </ul>
                    <FormulaBlock
                      label="PHA Production Workflow"
                      tex="\text{Fermentation} \rightarrow \text{Cell Harvesting} \rightarrow \text{Polymer Extraction} \rightarrow \text{Purification}"
                    />
                  </div>

                  <Accordion type="single" collapsible defaultValue="pha-types">
                    <AccordionItem value="pha-types" className="border-t pt-1">
                      <AccordionTrigger className="py-2 text-sm font-semibold">
                        Types of PHAs (PHB, PHV, PHBV, PHO, PHHx)
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="grid gap-2 pt-2 sm:grid-cols-2">
                          <div className="rounded-md border bg-muted/30 p-3 text-sm">
                            <p className="font-semibold">
                              PHB (3-hydroxybutyrate)
                            </p>
                            <p className="text-xs text-muted-foreground">
                              High crystallinity, brittle.
                            </p>
                          </div>
                          <div className="rounded-md border bg-muted/30 p-3 text-sm">
                            <p className="font-semibold">
                              PHV (3-hydroxyvalerate)
                            </p>
                            <p className="text-xs text-muted-foreground">
                              More flexible than PHB.
                            </p>
                          </div>
                          <div className="rounded-md border bg-muted/30 p-3 text-sm">
                            <p className="font-semibold">
                              PHBV (PHB + PHV copolymer)
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Balanced strength and flexibility.
                            </p>
                          </div>
                          <div className="rounded-md border bg-muted/30 p-3 text-sm">
                            <p className="font-semibold">
                              PHO, PHHx (Longer-chain PHAs)
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Rubbery, elastomeric.
                            </p>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Properties</p>
                      <p className="text-sm text-muted-foreground">
                        Completely biodegradable (soil, water, marine, compost),
                        thermoplastic, biocompatible, and water-insoluble.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Applications</p>
                      <p className="text-sm text-muted-foreground">
                        Medical (sutures, implants, tissue scaffolds),
                        packaging, agricultural mulch films, textiles, and
                        cosmetic microbeads.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Advantages</p>
                      <p className="text-sm text-muted-foreground">
                        Degrades completely in natural environments (reduces
                        microplastic pollution), non-toxic, can use waste
                        feedstocks.
                      </p>
                    </div>
                    <div className="rounded-lg border bg-muted/30 p-3">
                      <p className="mb-1 text-sm font-semibold">Limitations</p>
                      <p className="text-sm text-muted-foreground">
                        High production cost, lower thermal/mechanical strength
                        than some conventional plastics, and requires optimized
                        fermentation/purification.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <CrystallinityAndPhaSketch />
        </section>
      ) : null}
    </div>
  );
}

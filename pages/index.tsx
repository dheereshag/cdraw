import { Link } from "@void/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Atom01Icon,
  DropletIcon,
  Factory01Icon,
} from "@hugeicons/core-free-icons";
import { StudyShell } from "@/components/study/StudyShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const UNITS = [
  {
    id: "unit1",
    href: "/unit1",
    badge: "Unit 1",
    title: "Industrial Chemistry, Fuels & Green Technologies",
    description:
      "Process modes, unit operations & processes, Haber-Bosch ammonia synthesis, fossil/bio/synthetic fuels, 12 Principles of Green Chemistry, and CCUS.",
    icon: Factory01Icon,
    topics: [
      "9 Core Sections + 4 Parts",
      "4 Comparison & Process Tables",
      "12 Green Chemistry Principles",
      "11 Quick Review Questions",
    ],
  },
  {
    id: "unit2",
    href: "/unit2",
    badge: "Unit 2",
    title: "Nanotechnology & Polymeric Materials",
    description:
      "0D–3D nanomaterials, carbon & metal-oxide nanostructures, nanoelectronics, nanomedicine, nanosensors, polymer classification, Bakelite, DP, crystallinity, PLA & PHAs.",
    icon: Atom01Icon,
    topics: [
      "9 Core Sections + 3 Parts",
      "Dimension, Sensor & Polymer Tables",
      "DP Worked Example & Bakelite Study",
      "6 Quick Review Questions",
    ],
  },
  {
    id: "unit3",
    href: "/unit3",
    badge: "Unit 3",
    title: "Water Hardness and Treatment",
    description:
      "Structure & properties of water, temporary vs. permanent hardness, EDTA titration, CaCO3 equivalents, Lime-Soda, Zeolite, Ion-Exchange, boiler troubles & disinfection.",
    icon: DropletIcon,
    topics: [
      "7 Core Sections",
      "Properties, Hardness & Softening Tables",
      "All Softening & Corrosion Equations",
      "2 Quick Review Questions",
    ],
  },
] as const;

export default function HomePage() {
  return (
    <StudyShell
      activeUnit="overview"
      unitTitle="Interactive Chemistry Study Portal"
      unitSubtitle="Complete, unabridged study notes for Units 1, 2, and 3 rendered with shadcn/ui, Rough.js sketches, and KaTeX."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {UNITS.map((unit) => {
          return (
            <Card key={unit.id} className="flex flex-col justify-between">
              <CardHeader className="flex flex-col gap-3">
                <div className="flex w-full items-center justify-between gap-4">
                  <Badge variant="outline" className="border-primary/40 bg-accent text-accent-foreground">
                    {unit.badge}
                  </Badge>
                  <HugeiconsIcon icon={unit.icon} className="size-5 shrink-0 text-primary" />
                </div>
                <CardTitle className="leading-snug">{unit.title}</CardTitle>
                <CardDescription>{unit.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  {unit.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-primary" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={unit.href}>
                    Open {unit.badge}
                    <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </StudyShell>
  );
}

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
            <Card
              key={unit.id}
              className="group flex flex-col justify-between transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md active:scale-[0.99] active:duration-100 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              <CardHeader className="flex flex-col gap-3">
                <div className="flex w-full items-center justify-between gap-4">
                  <Badge
                    variant="outline"
                    className="border-primary/35 bg-accent/80 font-semibold tracking-wide text-accent-foreground"
                  >
                    {unit.badge}
                  </Badge>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                    <HugeiconsIcon icon={unit.icon} className="size-5" />
                  </span>
                </div>
                <CardTitle className="font-serif text-xl font-semibold leading-snug tracking-tight">
                  <h2>{unit.title}</h2>
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-foreground/80">
                  {unit.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2 text-sm text-foreground/75">
                  {unit.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="leading-snug">{topic}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={unit.href}>
                    Open {unit.badge}
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      data-icon="inline-end"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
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

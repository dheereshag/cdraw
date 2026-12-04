import * as React from "react";
import { StudyShell } from "@/components/study/StudyShell";
import { UNIT_3_SECTIONS, Unit3View } from "@/components/units/unit3/Unit3View";

export default function Unit3Page() {
  const [searchQuery, setSearchQuery] = React.useState("");

  return (
    <StudyShell
      activeUnit="unit3"
      unitTitle="Water Hardness and Treatment"
      unitSubtitle="Structure & properties of water, hardness estimation & units, Lime-Soda, Zeolite, Ion-Exchange softening, boiler troubles, and disinfection."
      sections={UNIT_3_SECTIONS}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <Unit3View searchQuery={searchQuery} />
    </StudyShell>
  );
}

import * as React from "react";
import { StudyShell } from "@/components/study/StudyShell";
import { UNIT_2_SECTIONS, Unit2View } from "@/components/units/unit2/Unit2View";

export default function Unit2Page() {
  const [searchQuery, setSearchQuery] = React.useState("");

  return (
    <StudyShell
      activeUnit="unit2"
      unitTitle="Nanotechnology & Polymeric Materials"
      unitSubtitle="Nanomaterial classification, properties, nanoelectronics, nanomedicine, nanosensors, polymer fundamentals, Bakelite, DP, crystallinity, and biodegradable polymers."
      sections={UNIT_2_SECTIONS}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <Unit2View searchQuery={searchQuery} />
    </StudyShell>
  );
}

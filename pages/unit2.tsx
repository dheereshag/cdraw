import * as React from "react";
import { StudyShell } from "@/components/study/StudyShell";
import {
  getVisibleUnit2SectionIds,
  UNIT_2_SECTIONS,
  Unit2View,
} from "@/components/units/unit2/Unit2View";

export default function Unit2Page() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const deferredQuery = React.useDeferredValue(searchQuery);
  const visibleSectionIds = React.useMemo(
    () => getVisibleUnit2SectionIds(deferredQuery),
    [deferredQuery]
  );

  return (
    <StudyShell
      activeUnit="unit2"
      unitTitle="Nanotechnology & Polymeric Materials"
      unitSubtitle="Nanomaterial classification, properties, nanoelectronics, nanomedicine, nanosensors, polymer fundamentals, Bakelite, DP, crystallinity, and biodegradable polymers."
      sections={UNIT_2_SECTIONS}
      visibleSectionIds={visibleSectionIds}
      prevUnit={{
        label: "Unit 1: Industrial Chemistry",
        href: "/unit1",
      }}
      nextUnit={{
        label: "Unit 3: Water Hardness & Treatment",
        href: "/unit3",
      }}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <Unit2View
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery("")}
      />
    </StudyShell>
  );
}

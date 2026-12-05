import * as React from "react";
import { StudyShell } from "@/components/study/StudyShell";
import {
  getVisibleUnit1SectionIds,
  UNIT_1_SECTIONS,
  Unit1View,
} from "@/components/units/unit1/Unit1View";

export default function Unit1Page() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const deferredQuery = React.useDeferredValue(searchQuery);
  const visibleSectionIds = React.useMemo(
    () => getVisibleUnit1SectionIds(deferredQuery),
    [deferredQuery]
  );

  return (
    <StudyShell
      activeUnit="unit1"
      unitTitle="Industrial Chemistry, Fuels & Green Technologies"
      unitSubtitle="Industrial processes, Haber-Bosch ammonia synthesis, fuels & energy sources, 12 Principles of Green Chemistry, and CCUS."
      sections={UNIT_1_SECTIONS}
      visibleSectionIds={visibleSectionIds}
      nextUnit={{
        label: "Unit 2: Nanotechnology & Polymers",
        href: "/unit2",
      }}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <Unit1View
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery("")}
      />
    </StudyShell>
  );
}

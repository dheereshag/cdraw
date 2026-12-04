import { defineHandler } from "void";
import { html } from "void/html";
import { OgImageResponse } from "void/image";

const OG_ENTRIES: Record<
  string,
  { label: string; title: string; subtitle: string }
> = {
  home: {
    label: "ChemNotes",
    title: "Interactive Chemistry Study Portal",
    subtitle:
      "Complete study notes, hand-drawn diagrams, KaTeX formulas, and review quizzes for Units 1, 2, and 3.",
  },
  unit1: {
    label: "ChemNotes · Unit 1",
    title: "Industrial Chemistry, Fuels & Green Technologies",
    subtitle:
      "Unit operations & processes, Haber-Bosch synthesis, fossil/bio/synfuels, 12 Green Principles, and CCUS.",
  },
  unit2: {
    label: "ChemNotes · Unit 2",
    title: "Nanotechnology & Polymeric Materials",
    subtitle:
      "0D–3D nanomaterials, nanoelectronics, nanomedicine, nanosensors, Bakelite, DP, crystallinity, PLA & PHAs.",
  },
  unit3: {
    label: "ChemNotes · Unit 3",
    title: "Water Hardness and Treatment",
    subtitle:
      "Water properties, EDTA titration, CaCO3 equivalents, Lime-Soda, Zeolite, Ion-Exchange, boilers & disinfection.",
  },
};

export const GET = defineHandler((c) => {
  const slug = c.req.param("slug") ?? "home";
  const entry = OG_ENTRIES[slug];
  if (!entry) {
    return c.notFound();
  }

  return new OgImageResponse(
    html`<div
      style="display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 64px 72px; background: #FAF7F2; color: #1F1B18; border-top: 14px solid #C93B2B;"
    >
      <div style="display: flex; align-items: center; gap: 16px;">
        <div
          style="display: flex; padding: 8px 20px; border-radius: 999px; background: #F7E8E5; color: #C93B2B; border: 2px solid #C93B2B; font-size: 26px; font-weight: 700;"
        >
          ${entry.label}
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 22px;">
        <div style="font-size: 60px; font-weight: 700; line-height: 1.15; color: #1F1B18;">
          ${entry.title}
        </div>
        <div style="font-size: 30px; line-height: 1.4; color: #685F57;">
          ${entry.subtitle}
        </div>
      </div>

      <div
        style="display: flex; align-items: center; justify-content: space-between; border-top: 2px solid #E5DDD0; padding-top: 24px; font-size: 24px; color: #685F57;"
      >
        <span>Hand-drawn Rough.js Sketches · KaTeX Formulas · Review Quizzes</span>
        <span style="color: #C93B2B; font-weight: 700;">ChemNotes</span>
      </div>
    </div>`
  );
});

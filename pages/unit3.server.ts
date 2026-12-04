import { defineHead } from "void";

const TITLE = "Unit 3: Water Hardness and Treatment | ChemNotes";
const DESCRIPTION =
  "Water properties, EDTA titration, CaCO3 equivalents, Lime-Soda, Zeolite, Ion-Exchange softening, boiler troubles, and disinfection with hand-drawn diagrams.";

export const head = defineHead((c) => ({
  title: TITLE,
  meta: [
    { name: "description", content: DESCRIPTION },
    { property: "og:type", content: "article" },
    { property: "og:site_name", content: "ChemNotes" },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:url", content: c.req.url },
    { property: "og:image", content: "/og/unit3" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: TITLE },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: TITLE },
    { name: "twitter:description", content: DESCRIPTION },
    { name: "twitter:image", content: "/og/unit3" },
  ],
}));

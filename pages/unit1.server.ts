import { defineHead } from "void";

const TITLE = "Unit 1: Industrial Chemistry, Fuels & Green Technologies | ChemNotes";
const DESCRIPTION =
  "Industrial processes, Haber-Bosch ammonia synthesis, fossil/bio/synthetic fuels, 12 Principles of Green Chemistry, and CCUS with hand-drawn diagrams.";

export const head = defineHead((c) => ({
  title: TITLE,
  meta: [
    { name: "description", content: DESCRIPTION },
    { property: "og:type", content: "article" },
    { property: "og:site_name", content: "ChemNotes" },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:url", content: c.req.url },
    { property: "og:image", content: "/og/unit1" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: TITLE },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: TITLE },
    { name: "twitter:description", content: DESCRIPTION },
    { name: "twitter:image", content: "/og/unit1" },
  ],
}));

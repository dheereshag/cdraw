import { defineHead } from "void";

const TITLE = "ChemNotes — Interactive Chemistry Study Portal";
const DESCRIPTION =
  "Complete Engineering Chemistry study notes with hand-drawn Rough.js diagrams, KaTeX formulas, and interactive review quizzes for Units 1, 2, and 3.";

export const head = defineHead((c) => ({
  title: TITLE,
  meta: [
    { name: "description", content: DESCRIPTION },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "ChemNotes" },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:url", content: c.req.url },
    { property: "og:image", content: "/og/home" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: TITLE },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: TITLE },
    { name: "twitter:description", content: DESCRIPTION },
    { name: "twitter:image", content: "/og/home" },
  ],
}));

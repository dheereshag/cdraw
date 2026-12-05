import type { Drawable, Options } from "roughjs/bin/core";
import {
  SKETCH_COLORS,
  SketchFigure,
  type BrushPathItem,
  type SketchDrawContext,
} from "@/components/study/SketchCanvas";
import { createBrushPath } from "@/components/study/SumiBrush";

function drawDashedLine(
  ctx: SketchDrawContext,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  dashLen = 6,
  gapLen = 5,
  options?: Options
): Drawable[] {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 1) return [];
  const ux = dx / dist;
  const uy = dy / dist;
  const result: Drawable[] = [];
  let pos = 0;
  while (pos < dist) {
    const end = Math.min(pos + dashLen, dist);
    result.push(
      ctx.gen.line(
        x1 + ux * pos,
        y1 + uy * pos,
        x1 + ux * end,
        y1 + uy * end,
        ctx.defaults(options)
      )
    );
    pos += dashLen + gapLen;
  }
  return result;
}

function drawArrow(
  ctx: SketchDrawContext,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  options?: Options,
  headSize = 7
): Drawable[] {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const spread = Math.PI / 6;
  const bx1 = x2 - headSize * Math.cos(angle - spread);
  const by1 = y2 - headSize * Math.sin(angle - spread);
  const bx2 = x2 - headSize * Math.cos(angle + spread);
  const by2 = y2 - headSize * Math.sin(angle + spread);
  return [
    ctx.gen.line(x1, y1, x2, y2, ctx.defaults(options)),
    ctx.gen.line(x2, y2, bx1, by1, ctx.defaults(options)),
    ctx.gen.line(x2, y2, bx2, by2, ctx.defaults(options)),
  ];
}

// ---------------------------------------------------------------------------
// 1. WaterGeometrySketch
// ---------------------------------------------------------------------------
// Primary H2O: O1 at (180, 100), H2 at +15 deg (267, 123), H1 at +119.45 deg (136, 178)
// Neighboring H2O: O2 at (415, 162), H3 at (472, 106), H4 at (456, 226)
const O1 = { x: 180, y: 100, r: 23 };
const H1 = { x: 136, y: 178, r: 15 };
const H2 = { x: 267, y: 123, r: 15 };
const O2 = { x: 415, y: 162, r: 21 };
const H3 = { x: 472, y: 106, r: 14 };
const H4 = { x: 456, y: 222, r: 14 };

function bondEndpoints(
  a: { x: number; y: number; r: number },
  b: { x: number; y: number; r: number }
): [number, number, number, number] {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy);
  const ux = dx / d;
  const uy = dy / d;
  return [a.x + ux * a.r, a.y + uy * a.r, b.x - ux * b.r, b.y - uy * b.r];
}

function drawWaterGeometry(ctx: SketchDrawContext): Drawable[] {
  const [o1h1x1, o1h1y1, o1h1x2, o1h1y2] = bondEndpoints(O1, H1);
  const [o1h2x1, o1h2y1, o1h2x2, o1h2y2] = bondEndpoints(O1, H2);
  const [hbX1, hbY1, hbX2, hbY2] = bondEndpoints(H2, O2);
  const [o2h3x1, o2h3y1, o2h3x2, o2h3y2] = bondEndpoints(O2, H3);
  const [o2h4x1, o2h4y1, o2h4x2, o2h4y2] = bondEndpoints(O2, H4);

  return [
    // Primary H2O covalent bonds
    ctx.gen.line(o1h1x1, o1h1y1, o1h1x2, o1h1y2, ctx.defaults({ strokeWidth: 2.2 })),
    ctx.gen.line(o1h2x1, o1h2y1, o1h2x2, o1h2y2, ctx.defaults({ strokeWidth: 2.2 })),

    // 104.45 deg bond angle arc
    ctx.gen.arc(
      O1.x,
      O1.y,
      68,
      68,
      (15 * Math.PI) / 180,
      (119.45 * Math.PI) / 180,
      false,
      ctx.vermillion({ fill: undefined, strokeWidth: 1.6 })
    ),

    // Primary H2O atoms
    ctx.gen.circle(O1.x, O1.y, O1.r * 2, ctx.vermillion()),
    ctx.gen.circle(
      H1.x,
      H1.y,
      H1.r * 2,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })
    ),
    ctx.gen.circle(
      H2.x,
      H2.y,
      H2.r * 2,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })
    ),

    // Dashed hydrogen bond H2 ··· O2
    ...drawDashedLine(ctx, hbX1 + 3, hbY1 + 1, hbX2 - 3, hbY2 - 1, 6, 5, {
      stroke: SKETCH_COLORS.vermillion,
      strokeWidth: 1.8,
    }),

    // Neighboring H2O covalent bonds
    ctx.gen.line(
      o2h3x1,
      o2h3y1,
      o2h3x2,
      o2h3y2,
      ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.8 })
    ),
    ctx.gen.line(
      o2h4x1,
      o2h4y1,
      o2h4x2,
      o2h4y2,
      ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.8 })
    ),

    // Neighboring H2O atoms
    ctx.gen.circle(
      O2.x,
      O2.y,
      O2.r * 2,
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 7 })
    ),
    ctx.gen.circle(
      H3.x,
      H3.y,
      H3.r * 2,
      ctx.defaults({
        stroke: SKETCH_COLORS.sumiMuted,
        fill: SKETCH_COLORS.paper,
        fillStyle: "solid",
      })
    ),
    ctx.gen.circle(
      H4.x,
      H4.y,
      H4.r * 2,
      ctx.defaults({
        stroke: SKETCH_COLORS.sumiMuted,
        fill: SKETCH_COLORS.paper,
        fillStyle: "solid",
      })
    ),
  ];
}

export function WaterGeometrySketch() {
  return (
    <SketchFigure
      title="Bent H₂O Geometry & Hydrogen Bonding"
      caption="Polar covalent O–H bonds (95.8 pm, 104.45°), partial charges (δ− / δ+), and intermolecular hydrogen bond."
      width={640}
      height={255}
      seed={11}
      draw={drawWaterGeometry}
      labels={
        <g fontFamily="var(--font-sans)" fontSize={12}>
          {/* Atom symbols */}
          <text
            x={O1.x}
            y={O1.y + 5}
            textAnchor="middle"
            fontWeight={700}
            fontSize={15}
            fill={SKETCH_COLORS.sumi}
          >
            O
          </text>
          <text
            x={H1.x}
            y={H1.y + 4}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            H
          </text>
          <text
            x={H2.x}
            y={H2.y + 4}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            H
          </text>
          <text
            x={O2.x}
            y={O2.y + 5}
            textAnchor="middle"
            fontWeight={700}
            fontSize={14}
            fill={SKETCH_COLORS.sumi}
          >
            O
          </text>
          <text
            x={H3.x}
            y={H3.y + 4}
            textAnchor="middle"
            fontWeight={600}
            fill={SKETCH_COLORS.sumiMuted}
          >
            H
          </text>
          <text
            x={H4.x}
            y={H4.y + 4}
            textAnchor="middle"
            fontWeight={600}
            fill={SKETCH_COLORS.sumiMuted}
          >
            H
          </text>

          {/* Partial charges */}
          <text
            x={O1.x - 28}
            y={O1.y - 26}
            textAnchor="middle"
            fontWeight={700}
            fontSize={13}
            fill={SKETCH_COLORS.vermillion}
          >
            δ−
          </text>
          <text
            x={H1.x - 24}
            y={H1.y + 18}
            textAnchor="middle"
            fontWeight={700}
            fontSize={13}
            fill={SKETCH_COLORS.vermillion}
          >
            δ+
          </text>
          <text
            x={H2.x - 2}
            y={H2.y - 22}
            textAnchor="middle"
            fontWeight={700}
            fontSize={13}
            fill={SKETCH_COLORS.vermillion}
          >
            δ+
          </text>
          <text
            x={O2.x - 14}
            y={O2.y - 26}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.vermillion}
          >
            δ−
          </text>

          {/* Angle & bond length */}
          <text
            x={198}
            y={152}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.vermillion}
          >
            104.45°
          </text>
          <text
            x={124}
            y={128}
            textAnchor="end"
            fontSize={11}
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            95.8 pm
          </text>

          {/* H-bond & molecule labels */}
          <text
            x={340}
            y={124}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill={SKETCH_COLORS.vermillion}
          >
            Hydrogen Bond
          </text>
          <text
            x={340}
            y={162}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.sumiMuted}
          >
            (H ··· O)
          </text>
          <text
            x={180}
            y={38}
            textAnchor="middle"
            fontSize={12}
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            Primary H₂O (Polar)
          </text>
          <text
            x={445}
            y={56}
            textAnchor="middle"
            fontSize={12}
            fontWeight={600}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Neighboring H₂O
          </text>
        </g>
      }
    />
  );
}

// ---------------------------------------------------------------------------
// 2. EdtaTitrationSketch
// ---------------------------------------------------------------------------
function drawConicalFlask(
  ctx: SketchDrawContext,
  cx: number,
  topY: number,
  liquidOptions: Options
): Drawable[] {
  const neckW = 24;
  const neckH = 26;
  const bodyH = 66;
  const baseW = 104;

  const neckLeft = cx - neckW / 2;
  const neckRight = cx + neckW / 2;
  const shoulderY = topY + neckH;
  const baseY = shoulderY + bodyH;
  const baseLeft = cx - baseW / 2;
  const baseRight = cx + baseW / 2;

  // Liquid level at ~55% of body height
  const liqY = shoulderY + 30;
  const liqRatio = (liqY - shoulderY) / bodyH;
  const liqHalfW = (neckW / 2) + liqRatio * ((baseW - neckW) / 2);

  return [
    // Liquid polygon inside flask
    ctx.gen.polygon(
      [
        [cx - liqHalfW + 3, liqY],
        [cx + liqHalfW - 3, liqY],
        [baseRight - 4, baseY - 2],
        [baseLeft + 4, baseY - 2],
      ],
      liquidOptions
    ),
    // Flask rim
    ctx.gen.line(neckLeft - 4, topY, neckRight + 4, topY, ctx.defaults({ strokeWidth: 2 })),
    // Flask outline
    ctx.gen.linearPath(
      [
        [neckLeft, topY],
        [neckLeft, shoulderY],
        [baseLeft, baseY],
        [baseRight, baseY],
        [neckRight, shoulderY],
        [neckRight, topY],
      ],
      ctx.defaults({ strokeWidth: 1.8 })
    ),
  ];
}

const EDTA_BLUE = `color-mix(in srgb, rgb(58 123 184) 75%, ${SKETCH_COLORS.sumi})`;
const EDTA_BLUE_SOFT = `color-mix(in srgb, rgb(58 123 184) 28%, ${SKETCH_COLORS.paper})`;

function drawEdtaTitration(ctx: SketchDrawContext): Drawable[] {
  return [
    // Left: Burette above conical flask (cx = 175)
    ctx.gen.rectangle(167, 22, 16, 76, ctx.defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid" })),
    // Stopcock
    ctx.gen.line(160, 90, 190, 90, ctx.defaults({ strokeWidth: 2.2 })),
    ctx.gen.circle(175, 90, 8, ctx.vermillion()),
    // Burette tip
    ctx.gen.linearPath(
      [
        [171, 98],
        [175, 114],
        [179, 98],
      ],
      ctx.defaults()
    ),
    // Falling drop
    ctx.gen.circle(175, 122, 5, ctx.vermillion()),

    // Left Flask: Wine-red [M-EBT] complex
    ...drawConicalFlask(
      ctx,
      175,
      132,
      ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "hachure", hachureGap: 5 })
    ),

    // Center titration arrow
    ...drawArrow(ctx, 256, 175, 346, 175, { strokeWidth: 2.2 }, 9),

    // Right Flask: Blue endpoint (Free EBT + Metal-EDTA)
    ...drawConicalFlask(
      ctx,
      435,
      132,
      ctx.defaults({
        stroke: EDTA_BLUE,
        fill: EDTA_BLUE_SOFT,
        fillStyle: "hachure",
        hachureGap: 5,
      })
    ),
  ];
}

export function EdtaTitrationSketch() {
  return (
    <SketchFigure
      title="EDTA Complexometric Titration (pH 10, EBT Indicator)"
      caption="Hard water buffered with NH₄Cl/NH₄OH forms a wine-red Metal–EBT complex; EDTA displaces EBT to reach a blue endpoint."
      width={640}
      height={275}
      seed={23}
      draw={drawEdtaTitration}
      labels={
        <g fontFamily="var(--font-sans)" fontSize={11}>
          {/* Burette label */}
          <text
            x={194}
            y={46}
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            EDTA Titrant
          </text>
          <text x={194} y={62} fill={SKETCH_COLORS.sumiMuted}>
            (in Burette)
          </text>

          {/* Left flask annotations */}
          <text
            x={12}
            y={142}
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            Hard Water
          </text>
          <text x={12} y={156} fill={SKETCH_COLORS.sumiMuted}>
            (Ca²⁺ / Mg²⁺)
          </text>
          <text
            x={12}
            y={176}
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            + NH₄Cl / NH₄OH
          </text>
          <text x={12} y={190} fill={SKETCH_COLORS.sumiMuted}>
            Buffer (pH 10)
          </text>
          <text
            x={12}
            y={210}
            fontWeight={600}
            fill={SKETCH_COLORS.vermillion}
          >
            + EBT Indicator
          </text>

          <text
            x={175}
            y={244}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.vermillion}
          >
            Wine-Red [Metal–EBT]
          </text>

          {/* Center arrow labels */}
          <text
            x={301}
            y={162}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            EDTA Titration
          </text>
          <text
            x={301}
            y={194}
            textAnchor="middle"
            fontSize={11}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Displaces EBT
          </text>

          {/* Right flask annotations */}
          <text
            x={435}
            y={114}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={EDTA_BLUE}
          >
            Endpoint Reached
          </text>
          <text
            x={502}
            y={168}
            fontWeight={600}
            fill={EDTA_BLUE}
          >
            Free EBT (Blue)
          </text>
          <text
            x={502}
            y={186}
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            + [Metal–EDTA]
          </text>
          <text x={502} y={200} fill={SKETCH_COLORS.sumiMuted}>
            (Stable complex)
          </text>

          <text
            x={435}
            y={244}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={EDTA_BLUE}
          >
            Blue Solution
          </text>

          {/* Bottom summary equation */}
          <text
            x={320}
            y={266}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill={SKETCH_COLORS.sumiMuted}
          >
            [M–EBT] (Wine-Red) + EDTA  →  [M–EDTA] (Colorless) + EBT (Blue)
          </text>
        </g>
      }
    />
  );
}

// ---------------------------------------------------------------------------
// 3. SofteningColumnsSketch
// ---------------------------------------------------------------------------
function drawSofteningColumns(ctx: SketchDrawContext): Drawable[] {
  return [
    // Vertical panel divider
    ...drawDashedLine(ctx, 244, 16, 244, 276, 6, 5, {
      stroke: SKETCH_COLORS.sumiMuted,
      strokeWidth: 1.2,
    }),

    // --- LEFT PANEL: Zeolite (Permutit) Bed ---
    // Hard water inlet arrow
    ...drawArrow(ctx, 124, 42, 124, 72, { strokeWidth: 1.8 }),
    // Zeolite tank
    ctx.gen.rectangle(76, 74, 96, 138, ctx.defaults({ strokeWidth: 1.8 })),
    // Zeolite bed shaded region
    ctx.gen.rectangle(
      80,
      98,
      88,
      82,
      ctx.vermillion({ fillStyle: "dots", hachureGap: 7 })
    ),
    // Gravel support layer
    ctx.gen.rectangle(
      80,
      184,
      88,
      24,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "hachure", hachureGap: 5 })
    ),
    // NaCl Brine regeneration inlet from left
    ...drawArrow(
      ctx,
      24,
      126,
      76,
      126,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 },
      6
    ),
    // Soft water outlet arrow
    ...drawArrow(ctx, 124, 212, 124, 248, { strokeWidth: 1.8 }),

    // --- RIGHT PANEL: Ion-Exchange Twin Columns ---
    // Raw water inlet into Cation column
    ...drawArrow(ctx, 336, 42, 336, 72, { strokeWidth: 1.8 }),
    // Cation (H+) column
    ctx.gen.rectangle(300, 74, 72, 124, ctx.defaults({ strokeWidth: 1.8 })),
    ctx.gen.rectangle(
      304,
      92,
      64,
      90,
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 7 })
    ),
    // Acid regen arrow into Cation column
    ...drawArrow(
      ctx,
      270,
      118,
      300,
      118,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 },
      5
    ),

    // Connecting pipe: bottom of Cation -> top of Anion
    ctx.gen.linearPath(
      [
        [336, 198],
        [336, 222],
        [388, 222],
        [388, 56],
        [438, 56],
      ],
      ctx.defaults({ strokeWidth: 1.6 })
    ),
    ...drawArrow(ctx, 438, 56, 438, 72, { strokeWidth: 1.6 }, 6),

    // Anion (OH-) column
    ctx.gen.rectangle(402, 74, 72, 124, ctx.defaults({ strokeWidth: 1.8 })),
    ctx.gen.rectangle(
      406,
      92,
      64,
      90,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "cross-hatch", hachureGap: 7 })
    ),
    // NaOH regen arrow into Anion column (above Anion->Degasifier pipe)
    ...drawArrow(
      ctx,
      516,
      110,
      474,
      110,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 },
      5
    ),

    // Connecting pipe: bottom of Anion -> Vacuum Degasifier (enters lower side at y=158)
    ctx.gen.linearPath(
      [
        [438, 198],
        [438, 222],
        [518, 222],
        [518, 158],
      ],
      ctx.defaults({ strokeWidth: 1.6 })
    ),
    ...drawArrow(ctx, 518, 158, 536, 158, { strokeWidth: 1.6 }, 6),

    // Vacuum Degasifier tank
    ctx.gen.rectangle(538, 88, 82, 110, ctx.defaults({ strokeWidth: 1.8 })),
    // Vacuum vent up
    ...drawArrow(
      ctx,
      579,
      88,
      579,
      54,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 },
      6
    ),
    // Demineralized water outlet down
    ...drawArrow(ctx, 579, 198, 579, 248, { strokeWidth: 1.8 }),
  ];
}

export function SofteningColumnsSketch() {
  return (
    <SketchFigure
      title="Zeolite (Permutit) Bed vs. Ion-Exchange Twin Columns"
      caption="Left: Na₂Ze exchanges Na⁺ for Ca²⁺/Mg²⁺ (regenerated with NaCl brine). Right: Cation (H⁺) + Anion (OH⁻) resins + Vacuum Degasifier yield demineralized H₂O."
      width={640}
      height={290}
      seed={37}
      draw={drawSofteningColumns}
      labels={
        <g fontFamily="var(--font-sans)" fontSize={11}>
          {/* Left Panel Labels */}
          <text
            x={122}
            y={22}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            A. Zeolite (Permutit) Process
          </text>
          <text
            x={124}
            y={38}
            textAnchor="middle"
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            Hard Water (Ca²⁺, Mg²⁺)
          </text>
          <text
            x={124}
            y={136}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            Na₂Ze Bed
          </text>
          <text
            x={124}
            y={154}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.vermillion}
          >
            Na⁺ ⇄ Ca²⁺/Mg²⁺
          </text>
          <text
            x={124}
            y={200}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Gravel Support
          </text>
          <text
            x={10}
            y={104}
            fontWeight={700}
            fontSize={10}
            fill={SKETCH_COLORS.vermillion}
          >
            NaCl Brine
          </text>
          <text
            x={10}
            y={117}
            fontSize={10}
            fill={SKETCH_COLORS.vermillion}
          >
            (Regen)
          </text>
          <text
            x={124}
            y={264}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Soft Water (~10 ppm)
          </text>

          {/* Right Panel Labels */}
          <text
            x={448}
            y={22}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            B. Ion-Exchange (Demineralization)
          </text>
          <text
            x={336}
            y={38}
            textAnchor="middle"
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            Raw Water
          </text>

          {/* Cation */}
          <text
            x={336}
            y={128}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Cation
          </text>
          <text
            x={336}
            y={144}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9.5}
            fill={SKETCH_COLORS.vermillion}
          >
            (H⁺ Resin)
          </text>
          <text
            x={296}
            y={106}
            textAnchor="end"
            fontSize={9.5}
            fontWeight={600}
            fill={SKETCH_COLORS.vermillion}
          >
            Dil. Acid
          </text>

          {/* Anion */}
          <text
            x={438}
            y={128}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Anion
          </text>
          <text
            x={438}
            y={144}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9.5}
            fill={SKETCH_COLORS.sumi}
          >
            (OH⁻ Resin)
          </text>
          <text
            x={480}
            y={98}
            fontSize={9.5}
            fontWeight={600}
            fill={SKETCH_COLORS.vermillion}
          >
            Dil. NaOH
          </text>

          {/* Degasifier */}
          <text
            x={579}
            y={46}
            textAnchor="middle"
            fontSize={10}
            fontWeight={700}
            fill={SKETCH_COLORS.vermillion}
          >
            CO₂, O₂ ↑ (Vacuum)
          </text>
          <text
            x={579}
            y={138}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Vacuum
          </text>
          <text
            x={579}
            y={153}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Degasifier
          </text>
          <text
            x={579}
            y={264}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Demineralized H₂O
          </text>
          <text
            x={579}
            y={278}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.sumiMuted}
          >
            (~2 ppm)
          </text>
        </g>
      }
    />
  );
}

// ---------------------------------------------------------------------------
// 4. BoilerScaleVsOzonationSketch
// ---------------------------------------------------------------------------
function drawBoilerScaleVsOzonation(ctx: SketchDrawContext): Drawable[] {
  return [
    // Vertical panel divider
    ...drawDashedLine(ctx, 298, 16, 298, 258, 6, 5, {
      stroke: SKETCH_COLORS.sumiMuted,
      strokeWidth: 1.2,
    }),

    // --- LEFT PANEL: Boiler Wall Cross-Section ---
    // Boiler outer & inner shell (U-section)
    ctx.gen.rectangle(
      32,
      64,
      244,
      140,
      ctx.defaults({ strokeWidth: 2, fill: SKETCH_COLORS.cream, fillStyle: "hachure", hachureGap: 8 })
    ),
    ctx.gen.rectangle(
      44,
      72,
      220,
      120,
      ctx.defaults({ strokeWidth: 1.8, fill: SKETCH_COLORS.paper, fillStyle: "solid" })
    ),
    // Water surface line
    ctx.gen.curve(
      [
        [46, 98],
        [90, 94],
        [150, 100],
        [210, 95],
        [262, 98],
      ],
      ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.4 })
    ),

    // Colder zone (left): loose sludge particles
    ctx.gen.circle(70, 180, 9, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(84, 183, 8, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(98, 179, 9, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(112, 184, 7, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(78, 171, 7, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),

    // Heated zone (right): hard adherent Scale crust on inner bottom & right wall
    ctx.gen.polygon(
      [
        [162, 191],
        [176, 174],
        [198, 178],
        [222, 171],
        [248, 176],
        [254, 146],
        [263, 146],
        [263, 191],
      ],
      ctx.vermillion({ fillStyle: "cross-hatch", hachureGap: 4, strokeWidth: 1.8 })
    ),

    // Heat source arrows under right (heated) portion
    ...drawArrow(ctx, 184, 232, 184, 208, { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 }, 6),
    ...drawArrow(ctx, 214, 232, 214, 208, { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 }, 6),
    ...drawArrow(ctx, 244, 232, 244, 208, { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 }, 6),

    // --- RIGHT PANEL: Ozonation Venturi Contactor ---
    // 1. Dry air / O2 box
    ctx.gen.rectangle(
      316,
      62,
      78,
      40,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid", strokeWidth: 1.6 })
    ),
    ...drawArrow(ctx, 394, 82, 422, 82, { strokeWidth: 1.8 }, 6),

    // 2. Electric Arc Ozonizer box
    ctx.gen.rectangle(
      424,
      58,
      96,
      48,
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 9, strokeWidth: 1.8 })
    ),
    // Electric arc lightning bolt inside
    ctx.gen.linearPath(
      [
        [468, 64],
        [460, 80],
        [474, 80],
        [466, 98],
      ],
      ctx.vermillion({ strokeWidth: 2.2 })
    ),

    // O3 gas line down to Venturi throat
    ...drawArrow(
      ctx,
      472,
      106,
      472,
      166,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 },
      6
    ),

    // 3. Raw water inlet + Venturi nozzle
    ...drawArrow(ctx, 316, 184, 356, 184, { strokeWidth: 1.8 }, 6),
    // Venturi top & bottom converging-diverging walls
    ctx.gen.linearPath(
      [
        [358, 162],
        [454, 162],
        [472, 172],
        [490, 162],
        [522, 162],
      ],
      ctx.defaults({ strokeWidth: 1.8 })
    ),
    ctx.gen.linearPath(
      [
        [358, 206],
        [454, 206],
        [472, 196],
        [490, 206],
        [522, 206],
      ],
      ctx.defaults({ strokeWidth: 1.8 })
    ),

    // 4. Water Contactor chamber
    ctx.gen.rectangle(
      524,
      142,
      88,
      84,
      ctx.defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", strokeWidth: 1.8 })
    ),
    // O3 micro-bubbles inside contactor
    ctx.gen.circle(546, 192, 7, ctx.vermillion()),
    ctx.gen.circle(564, 176, 8, ctx.vermillion()),
    ctx.gen.circle(582, 188, 6, ctx.vermillion()),
    ctx.gen.circle(558, 158, 7, ctx.vermillion()),
    ctx.gen.circle(586, 162, 7, ctx.vermillion()),

    // Disinfected water outlet
    ...drawArrow(ctx, 612, 184, 634, 184, { strokeWidth: 1.8 }, 5),
  ];
}

export function BoilerScaleVsOzonationSketch() {
  return (
    <SketchFigure
      title="Boiler Sludge vs. Scale & Ozonation Venturi Contactor"
      caption="Left: Loose sludge in colder boiler zones vs. hard adherent scale in heated zones (overheating & explosion risk). Right: High-voltage arc converts O₂ → O₃ for Venturi water disinfection."
      width={640}
      height={275}
      seed={53}
      draw={drawBoilerScaleVsOzonation}
      labels={
        <g fontFamily="var(--font-sans)" fontSize={11}>
          {/* Left Panel Labels */}
          <text
            x={154}
            y={22}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            A. Boiler Wall Cross-Section
          </text>
          <text
            x={92}
            y={122}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Colder Zone
          </text>
          <text
            x={92}
            y={137}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Loose Sludge
          </text>
          <text
            x={92}
            y={150}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.sumiMuted}
          >
            (Easy to remove)
          </text>

          <text
            x={210}
            y={122}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.vermillion}
          >
            Heated Zone
          </text>
          <text
            x={210}
            y={137}
            textAnchor="middle"
            fontSize={10}
            fontWeight={600}
            fill={SKETCH_COLORS.vermillion}
          >
            Hard Scale
          </text>
          <text
            x={210}
            y={150}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.vermillion}
          >
            (Explosion Risk!)
          </text>

          <text
            x={214}
            y={248}
            textAnchor="middle"
            fontWeight={700}
            fontSize={10}
            fill={SKETCH_COLORS.vermillion}
          >
            Heat Source (Overheating)
          </text>

          {/* Right Panel Labels */}
          <text
            x={468}
            y={22}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            B. Ozonation Venturi Contactor
          </text>
          <text
            x={355}
            y={79}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Dry Air
          </text>
          <text
            x={355}
            y={94}
            textAnchor="middle"
            fontWeight={600}
            fill={SKETCH_COLORS.sumiMuted}
          >
            / O₂
          </text>

          <text
            x={472}
            y={50}
            textAnchor="middle"
            fontWeight={700}
            fontSize={10.5}
            fill={SKETCH_COLORS.vermillion}
          >
            Electric Arc (O₂ → O₃)
          </text>
          <text
            x={462}
            y={138}
            textAnchor="end"
            fontWeight={700}
            fill={SKETCH_COLORS.vermillion}
          >
            O₃ Gas
          </text>

          <text
            x={334}
            y={173}
            textAnchor="middle"
            fontSize={10}
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            Water
          </text>
          <text
            x={426}
            y={188}
            textAnchor="middle"
            fontSize={10}
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            Venturi Throat
          </text>

          <text
            x={568}
            y={134}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Water Contactor
          </text>
          <text
            x={568}
            y={244}
            textAnchor="middle"
            fontSize={10}
            fontWeight={600}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Disinfected Water →
          </text>
        </g>
      }
    />
  );
}

// ---------------------------------------------------------------------------
// 5. LimeSodaProcessSketch (Hybrid roughjs + perfect-freehand)
// ---------------------------------------------------------------------------
const LIME_SODA_BRUSH_PATHS: BrushPathItem[] = [
  // Cold tank swirling flow path (sumi)
  {
    d: createBrushPath(
      [
        [111, 88, 0.3],
        [111, 148, 0.7],
        [148, 174, 0.6],
        [164, 130, 0.55],
        [208, 112, 0.3],
      ],
      { size: 4 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.35,
  },
  // Cold alum flocculation swirl (vermillion)
  {
    d: createBrushPath(
      [
        [84, 126, 0.25],
        [111, 134, 0.8],
        [138, 124, 0.25],
      ],
      { size: 4.5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.75,
  },
  // Hot superheated steam plume (vermillion) — routed below "Reaction Tank" label
  {
    d: createBrushPath(
      [
        [348, 124, 0.25],
        [364, 144, 0.75],
        [390, 152, 0.6],
        [418, 142, 0.2],
      ],
      { size: 5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.7,
  },
  // Hot conical sedimentation flow (sumi) — routed below "Conical Settler" label
  {
    d: createBrushPath(
      [
        [434, 110, 0.3],
        [458, 124, 0.75],
        [482, 142, 0.6],
        [491, 168, 0.4],
      ],
      { size: 4 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.35,
  },
];

function drawLimeSodaProcess(ctx: SketchDrawContext): Drawable[] {
  return [
    // Vertical panel divider
    ...drawDashedLine(ctx, 316, 16, 316, 282, 6, 5, {
      stroke: SKETCH_COLORS.sumiMuted,
      strokeWidth: 1.2,
    }),

    // --- LEFT PANEL: Cold Lime-Soda (25-30 C) ---
    ...drawArrow(ctx, 111, 46, 111, 76, { strokeWidth: 1.8 }, 6),
    // Outer settling chamber
    ctx.gen.rectangle(42, 78, 138, 138, ctx.defaults({ strokeWidth: 1.8 })),
    // Inner mixing chamber
    ctx.gen.rectangle(
      68,
      78,
      86,
      96,
      ctx.defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", strokeWidth: 1.6 })
    ),
    // Rotating stirrer shaft + paddles
    ctx.gen.line(111, 66, 111, 148, ctx.defaults({ strokeWidth: 2 })),
    ctx.gen.line(91, 118, 131, 118, ctx.vermillion({ strokeWidth: 2 })),
    ctx.gen.line(91, 140, 131, 140, ctx.vermillion({ strokeWidth: 2 })),
    // Settling sludge particles
    ctx.gen.circle(64, 203, 7, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(90, 206, 6, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(132, 205, 7, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(156, 202, 6, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    // Pipe to wood-fibre filter
    ...drawArrow(ctx, 180, 112, 214, 112, { strokeWidth: 1.8 }, 6),
    // Wood-fibre filter
    ctx.gen.rectangle(
      214,
      86,
      72,
      92,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "hachure", hachureGap: 6, strokeWidth: 1.8 })
    ),
    // Softened water outlet
    ...drawArrow(ctx, 250, 178, 250, 224, { strokeWidth: 1.8 }, 6),

    // --- RIGHT PANEL: Hot Lime-Soda (95-100 C) ---
    ...drawArrow(ctx, 387, 46, 387, 72, { strokeWidth: 1.8 }, 6),
    // Reaction tank
    ctx.gen.rectangle(344, 72, 86, 98, ctx.defaults({ strokeWidth: 1.8 })),
    // Superheated steam inlet
    ...drawArrow(
      ctx,
      322,
      120,
      344,
      120,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 2 },
      5
    ),
    // Pipe to conical sedimentation tank
    ...drawArrow(ctx, 430, 110, 454, 110, { strokeWidth: 1.8 }, 6),
    // Conical sedimentation tank
    ctx.gen.rectangle(454, 78, 74, 46, ctx.defaults({ strokeWidth: 1.8 })),
    ctx.gen.linearPath(
      [
        [454, 124],
        [491, 186],
        [528, 124],
      ],
      ctx.defaults({ strokeWidth: 1.8 })
    ),
    // Sludge drain at cone apex
    ...drawArrow(ctx, 491, 186, 491, 212, { stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.5 }, 5),
    // Pipe to sand filter
    ...drawArrow(ctx, 528, 102, 550, 102, { strokeWidth: 1.8 }, 6),
    // Sand filter
    ctx.gen.rectangle(
      550,
      82,
      72,
      92,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "dots", hachureGap: 6, strokeWidth: 1.8 })
    ),
    // Softened water outlet
    ...drawArrow(ctx, 586, 174, 586, 224, { strokeWidth: 1.8 }, 6),
  ];
}

export function LimeSodaProcessSketch() {
  return (
    <SketchFigure
      title="Cold vs. Hot Lime-Soda Softening Process"
      caption="Cold (25–30 °C) requires stirrer + alum coagulant + wood-fibre filter (50–60 ppm residual). Hot (95–100 °C) uses superheated steam + conical sedimentation + sand filter (15–30 ppm residual)."
      width={640}
      height={295}
      seed={61}
      draw={drawLimeSodaProcess}
      brushPaths={LIME_SODA_BRUSH_PATHS}
      labels={
        <g fontFamily="var(--font-sans)" fontSize={10.5}>
          {/* Left Panel */}
          <text
            x={158}
            y={22}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            A. Cold Lime-Soda (25–30 °C)
          </text>
          <text
            x={111}
            y={40}
            textAnchor="middle"
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            Raw Water + Lime + Soda + Alum
          </text>
          <text
            x={90}
            y={104}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9.5}
            fill={SKETCH_COLORS.sumi}
          >
            Stirrer
          </text>
          <text
            x={111}
            y={162}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight={600}
            fill={SKETCH_COLORS.vermillion}
          >
            Alum Coagulant
          </text>
          <text
            x={111}
            y={192}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Settling Sludge
          </text>
          <text
            x={250}
            y={128}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Wood-Fibre
          </text>
          <text
            x={250}
            y={142}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Filter
          </text>
          <text
            x={250}
            y={242}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11}
            fill={SKETCH_COLORS.vermillion}
          >
            50–60 ppm
          </text>
          <text
            x={158}
            y={264}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Slow reaction • Coagulant required
          </text>

          {/* Right Panel */}
          <text
            x={478}
            y={22}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            B. Hot Lime-Soda (95–100 °C)
          </text>
          <text
            x={387}
            y={40}
            textAnchor="middle"
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            Raw Water + Lime + Soda
          </text>
          <text
            x={387}
            y={104}
            textAnchor="middle"
            fontWeight={700}
            fontSize={10}
            fill={SKETCH_COLORS.sumi}
          >
            Reaction
          </text>
          <text
            x={387}
            y={118}
            textAnchor="middle"
            fontWeight={700}
            fontSize={10}
            fill={SKETCH_COLORS.sumi}
          >
            Tank
          </text>
          <text
            x={338}
            y={190}
            textAnchor="start"
            fontSize={9.5}
            fontWeight={700}
            fill={SKETCH_COLORS.vermillion}
          >
            Superheated Steam →
          </text>
          <text
            x={491}
            y={104}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9.5}
            fill={SKETCH_COLORS.sumi}
          >
            Conical
          </text>
          <text
            x={491}
            y={116}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9.5}
            fill={SKETCH_COLORS.sumi}
          >
            Settler
          </text>
          <text
            x={491}
            y={224}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Sludge
          </text>
          <text
            x={586}
            y={124}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Sand
          </text>
          <text
            x={586}
            y={138}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.sumi}
          >
            Filter
          </text>
          <text
            x={586}
            y={242}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11}
            fill={SKETCH_COLORS.vermillion}
          >
            15–30 ppm
          </text>
          <text
            x={478}
            y={264}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Rapid reaction • No coagulant needed
          </text>
        </g>
      }
    />
  );
}

// ---------------------------------------------------------------------------
// 6. BoilerCorrosionSketch (Hybrid roughjs + perfect-freehand)
// ---------------------------------------------------------------------------
const BOILER_CORROSION_BRUSH_PATHS: BrushPathItem[] = [
  // Sumi ink grain along Boiler Fe Wall
  {
    d: createBrushPath(
      [
        [28, 199, 0.3],
        [180, 198, 0.75],
        [410, 200, 0.7],
        [610, 198, 0.25],
      ],
      { size: 5 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.4,
  },
  // Zone 1 rust mound accent (vermillion)
  {
    d: createBrushPath(
      [
        [76, 178, 0.3],
        [116, 162, 0.85],
        [156, 178, 0.3],
      ],
      { size: 4.5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.85,
  },
  // Zone 2 acid etching pit accent (vermillion)
  {
    d: createBrushPath(
      [
        [280, 184, 0.3],
        [318, 198, 0.85],
        [356, 184, 0.3],
      ],
      { size: 4.5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.85,
  },
  // Zone 3 continuous HCl regeneration arc (vermillion)
  {
    d: createBrushPath(
      [
        [478, 158, 0.3],
        [518, 174, 0.8],
        [556, 158, 0.7],
        [548, 126, 0.35],
      ],
      { size: 4.2 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.75,
  },
];

function drawBoilerCorrosion(ctx: SketchDrawContext): Drawable[] {
  return [
    // Water surface wave across top
    ctx.gen.curve(
      [
        [24, 52],
        [140, 48],
        [280, 54],
        [440, 49],
        [616, 52],
      ],
      ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.4 })
    ),

    // Vertical zone dividers
    ...drawDashedLine(ctx, 216, 56, 216, 180, 5, 5, {
      stroke: SKETCH_COLORS.sumiMuted,
      strokeWidth: 1.1,
    }),
    ...drawDashedLine(ctx, 420, 56, 420, 180, 5, 5, {
      stroke: SKETCH_COLORS.sumiMuted,
      strokeWidth: 1.1,
    }),

    // Boiler Fe Wall across bottom
    ctx.gen.rectangle(
      24,
      182,
      592,
      46,
      ctx.defaults({
        strokeWidth: 2,
        fill: SKETCH_COLORS.cream,
        fillStyle: "hachure",
        hachureGap: 8,
      })
    ),

    // --- ZONE 1: Dissolved O2 Rusting ---
    ctx.gen.circle(86, 86, 26, ctx.defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid" })),
    ctx.gen.circle(146, 92, 26, ctx.defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid" })),
    ...drawArrow(
      ctx,
      116,
      100,
      116,
      136,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 },
      6
    ),
    // Rust mound on Fe wall
    ctx.gen.polygon(
      [
        [72, 182],
        [92, 166],
        [116, 160],
        [142, 167],
        [160, 182],
      ],
      ctx.vermillion({ fillStyle: "cross-hatch", hachureGap: 5, strokeWidth: 1.8 })
    ),

    // --- ZONE 2: Dissolved CO2 -> H2CO3 Acid Attack ---
    ...drawArrow(
      ctx,
      298,
      116,
      298,
      174,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 },
      6
    ),
    ...drawArrow(
      ctx,
      338,
      116,
      338,
      174,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 },
      6
    ),
    // Acid-etched pit in Fe wall
    ctx.gen.polygon(
      [
        [276, 182],
        [292, 196],
        [318, 200],
        [344, 195],
        [360, 182],
      ],
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 4, strokeWidth: 1.8 })
    ),

    // --- ZONE 3: MgCl2 -> HCl Continuous Regeneration Cycle ---
    ...drawArrow(ctx, 518, 86, 518, 108, { strokeWidth: 1.6 }, 5),
    // HCl attacks Fe (downward)
    ...drawArrow(
      ctx,
      474,
      128,
      474,
      176,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 },
      6
    ),
    // FeCl2 + H2O regenerates HCl (upward)
    ...drawArrow(
      ctx,
      562,
      176,
      562,
      128,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.8 },
      6
    ),
    // Top return arrow completing cycle
    ...drawArrow(
      ctx,
      556,
      120,
      482,
      120,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 },
      5
    ),
    // Corrosion pit under Zone 3
    ctx.gen.polygon(
      [
        [454, 182],
        [466, 194],
        [484, 194],
        [496, 182],
      ],
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 4, strokeWidth: 1.6 })
    ),
  ];
}

export function BoilerCorrosionSketch() {
  return (
    <SketchFigure
      title="Boiler Corrosion Mechanisms on Iron (Fe) Wall"
      caption="Three chemical pathways attacking boiler Fe walls: dissolved O₂ rusting, CO₂ → H₂CO₃ acid attack, and MgCl₂ hydrolysis driving a continuous HCl regeneration cycle."
      width={640}
      height={285}
      seed={71}
      draw={drawBoilerCorrosion}
      brushPaths={BOILER_CORROSION_BRUSH_PATHS}
      labels={
        <g fontFamily="var(--font-sans)" fontSize={10.5}>
          {/* Zone 1 */}
          <text
            x={116}
            y={26}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11.5}
            fill={SKETCH_COLORS.sumi}
          >
            1. Dissolved O₂ (Rusting)
          </text>
          <text
            x={86}
            y={89}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9}
            fill={SKETCH_COLORS.sumi}
          >
            O₂
          </text>
          <text
            x={146}
            y={95}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9}
            fill={SKETCH_COLORS.sumi}
          >
            O₂
          </text>
          <text
            x={116}
            y={152}
            textAnchor="middle"
            fontWeight={700}
            fontSize={10}
            fill={SKETCH_COLORS.vermillion}
          >
            Fe(OH)₂ → Fe₂O₃·2H₂O
          </text>
          <text
            x={116}
            y={248}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.sumiMuted}
          >
            2Fe + 2H₂O + O₂ → 2Fe(OH)₂
          </text>

          {/* Zone 2 */}
          <text
            x={318}
            y={26}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11.5}
            fill={SKETCH_COLORS.sumi}
          >
            2. Dissolved CO₂ (Acid Attack)
          </text>
          <text
            x={318}
            y={76}
            textAnchor="middle"
            fontWeight={600}
            fill={SKETCH_COLORS.sumi}
          >
            CO₂ + H₂O → H₂CO₃
          </text>
          <text
            x={318}
            y={94}
            textAnchor="middle"
            fontWeight={700}
            fill={SKETCH_COLORS.vermillion}
          >
            Carbonic Acid Attack
          </text>
          <text
            x={318}
            y={248}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Slow acid etching of Fe wall
          </text>

          {/* Zone 3 */}
          <text
            x={518}
            y={26}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11.5}
            fill={SKETCH_COLORS.sumi}
          >
            3. MgCl₂ → HCl Cycle
          </text>
          <text
            x={518}
            y={76}
            textAnchor="middle"
            fontWeight={600}
            fontSize={9.5}
            fill={SKETCH_COLORS.sumi}
          >
            MgCl₂ + 2H₂O → Mg(OH)₂ + 2HCl
          </text>
          <text
            x={468}
            y={148}
            textAnchor="end"
            fontWeight={700}
            fontSize={10}
            fill={SKETCH_COLORS.vermillion}
          >
            +2HCl
          </text>
          <text
            x={568}
            y={148}
            textAnchor="start"
            fontWeight={700}
            fontSize={10}
            fill={SKETCH_COLORS.vermillion}
          >
            Regen
          </text>
          <text
            x={518}
            y={142}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9.5}
            fill={SKETCH_COLORS.sumi}
          >
            FeCl₂
          </text>
          <text
            x={518}
            y={248}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.sumiMuted}
          >
            FeCl₂ + 2H₂O → Fe(OH)₂ + 2HCl
          </text>

          {/* Boiler Fe Wall Label */}
          <text
            x={318}
            y={220}
            textAnchor="middle"
            fontWeight={700}
            fontSize={12}
            fill={SKETCH_COLORS.sumi}
          >
            BOILER IRON (Fe) WALL
          </text>
          <text
            x={320}
            y={272}
            textAnchor="middle"
            fontSize={10}
            fontWeight={600}
            fill={SKETCH_COLORS.vermillion}
          >
            Regenerated HCl sustains continuous electrochemical/acid corrosion
          </text>
        </g>
      }
    />
  );
}

// ---------------------------------------------------------------------------
// 7. ChlorinationDisinfectionSketch (Hybrid roughjs + perfect-freehand)
// ---------------------------------------------------------------------------
const CHLORINATION_BRUSH_PATHS: BrushPathItem[] = [
  // Vermillion oxidation slash from HOCl into microbial enzyme
  {
    d: createBrushPath(
      [
        [396, 126, 0.3],
        [436, 123, 0.85],
        [482, 122, 0.75],
        [526, 118, 0.3],
      ],
      { size: 5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.8,
  },
  // Vermillion X-strike across inactivated enzyme
  {
    d: createBrushPath(
      [
        [522, 106, 0.35],
        [534, 118, 0.85],
        [546, 130, 0.35],
      ],
      { size: 4 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.9,
  },
  {
    d: createBrushPath(
      [
        [546, 106, 0.35],
        [534, 118, 0.85],
        [522, 130, 0.35],
      ],
      { size: 4 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.9,
  },
  // Sumi brush underline under pH equilibrium
  {
    d: createBrushPath(
      [
        [232, 160, 0.2],
        [305, 158, 0.75],
        [378, 160, 0.2],
      ],
      { size: 3.5 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.5,
  },
];

function drawChlorinationDisinfection(ctx: SketchDrawContext): Drawable[] {
  return [
    // Source 1: Cl2 Gas
    ctx.gen.rectangle(
      20,
      48,
      148,
      58,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid", strokeWidth: 1.8 })
    ),
    // Source 2: Ca(OCl)2 Bleaching Powder
    ctx.gen.rectangle(
      20,
      148,
      148,
      58,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid", strokeWidth: 1.8 })
    ),

    // Converging arrows into HOCl chamber
    ...drawArrow(ctx, 168, 77, 214, 112, { strokeWidth: 1.8 }, 6),
    ...drawArrow(ctx, 168, 177, 214, 140, { strokeWidth: 1.8 }, 6),

    // Center: HOCl + pH equilibrium box
    ctx.gen.rectangle(
      216,
      82,
      178,
      92,
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 8, strokeWidth: 2 })
    ),

    // Oxidation arrow into microbe
    ...drawArrow(
      ctx,
      394,
      126,
      450,
      126,
      { stroke: SKETCH_COLORS.vermillion, strokeWidth: 2 },
      7
    ),

    // Right: Microbe cell & enzyme target
    ctx.gen.ellipse(
      534,
      132,
      156,
      114,
      ctx.defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", strokeWidth: 2 })
    ),
    ctx.gen.circle(
      534,
      118,
      34,
      ctx.vermillion({ fillStyle: "dots", hachureGap: 6, strokeWidth: 1.6 })
    ),
  ];
}

export function ChlorinationDisinfectionSketch() {
  return (
    <SketchFigure
      title="Chlorination & Bleaching Powder Disinfection Mechanism"
      caption="Cl₂ gas and Ca(OCl)₂ hydrolyze in water to form active hypochlorous acid (HOCl), which dissociates pH-dependently (HOCl ⇌ H⁺ + OCl⁻) and oxidizes microbial metabolic enzymes."
      width={640}
      height={275}
      seed={83}
      draw={drawChlorinationDisinfection}
      brushPaths={CHLORINATION_BRUSH_PATHS}
      labels={
        <g fontFamily="var(--font-sans)" fontSize={10.5}>
          {/* Left Sources */}
          <text
            x={94}
            y={70}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11.5}
            fill={SKETCH_COLORS.sumi}
          >
            Cl₂ Gas + H₂O
          </text>
          <text
            x={94}
            y={88}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.sumiMuted}
          >
            → HOCl + HCl
          </text>

          <text
            x={94}
            y={170}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11}
            fill={SKETCH_COLORS.sumi}
          >
            Ca(OCl)₂ + H₂O
          </text>
          <text
            x={94}
            y={188}
            textAnchor="middle"
            fontSize={10}
            fill={SKETCH_COLORS.sumiMuted}
          >
            → 2HOCl + Ca(OH)₂
          </text>

          {/* Center HOCl */}
          <text
            x={305}
            y={108}
            textAnchor="middle"
            fontWeight={700}
            fontSize={13}
            fill={SKETCH_COLORS.vermillion}
          >
            HOCl (Active Oxidant)
          </text>
          <text
            x={305}
            y={132}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11}
            fill={SKETCH_COLORS.sumi}
          >
            HOCl ⇌ H⁺ + OCl⁻
          </text>
          <text
            x={305}
            y={150}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.sumiMuted}
          >
            (pH-dependent equilibrium)
          </text>

          {/* Arrow label */}
          <text
            x={424}
            y={108}
            textAnchor="middle"
            fontWeight={700}
            fontSize={10}
            fill={SKETCH_COLORS.vermillion}
          >
            Oxidizes
          </text>

          {/* Right Microbe */}
          <text
            x={534}
            y={66}
            textAnchor="middle"
            fontWeight={700}
            fontSize={11}
            fill={SKETCH_COLORS.sumi}
          >
            Microbial Cell
          </text>
          <text
            x={534}
            y={156}
            textAnchor="middle"
            fontWeight={700}
            fontSize={9.5}
            fill={SKETCH_COLORS.vermillion}
          >
            Metabolic Enzyme
          </text>
          <text
            x={534}
            y={208}
            textAnchor="middle"
            fontWeight={700}
            fontSize={10.5}
            fill={SKETCH_COLORS.sumi}
          >
            Enzyme Inactivated
          </text>
          <text
            x={534}
            y={224}
            textAnchor="middle"
            fontSize={9.5}
            fill={SKETCH_COLORS.sumiMuted}
          >
            (Pathogen Destroyed)
          </text>

          {/* Bottom Summary */}
          <text
            x={320}
            y={258}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={600}
            fill={SKETCH_COLORS.sumiMuted}
          >
            Protective residual remains in treated water to prevent re-contamination
          </text>
        </g>
      }
    />
  );
}

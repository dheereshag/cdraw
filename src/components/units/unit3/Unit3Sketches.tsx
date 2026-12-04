import type { Drawable, Options } from "roughjs/bin/core";
import {
  SKETCH_COLORS,
  SketchFigure,
  type SketchDrawContext,
} from "@/components/study/SketchCanvas";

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
        <g fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize={12}>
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
        stroke: "#2C5E8A",
        fill: "#DCEAF5",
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
        <g fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize={11}>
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
            fill="#2C5E8A"
          >
            Endpoint Reached
          </text>
          <text
            x={502}
            y={168}
            fontWeight={600}
            fill="#2C5E8A"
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
            fill="#2C5E8A"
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
    ctx.gen.rectangle(304, 74, 64, 124, ctx.defaults({ strokeWidth: 1.8 })),
    ctx.gen.rectangle(
      308,
      92,
      56,
      90,
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 7 })
    ),
    // Acid regen arrow into Cation column
    ...drawArrow(
      ctx,
      274,
      118,
      304,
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
    ctx.gen.rectangle(406, 74, 64, 124, ctx.defaults({ strokeWidth: 1.8 })),
    ctx.gen.rectangle(
      410,
      92,
      56,
      90,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "cross-hatch", hachureGap: 7 })
    ),
    // NaOH regen arrow into Anion column (above Anion->Degasifier pipe)
    ...drawArrow(
      ctx,
      514,
      110,
      470,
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
        <g fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize={11}>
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
            fill={SKETCH_COLORS.vermillion}
          >
            (H⁺ Resin)
          </text>
          <text
            x={300}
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
            fill={SKETCH_COLORS.sumi}
          >
            (OH⁻ Resin)
          </text>
          <text
            x={476}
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
        <g fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize={11}>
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

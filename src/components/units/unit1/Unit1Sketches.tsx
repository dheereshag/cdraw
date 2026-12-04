import * as React from "react";
import type { Drawable, Options } from "roughjs/bin/core";
import type { RoughGenerator } from "roughjs/bin/generator";
import {
  SKETCH_COLORS,
  SketchFigure,
  type BrushPathItem,
  type SketchDrawContext,
} from "@/components/study/SketchCanvas";
import { createBrushPath } from "@/components/study/SumiBrush";

function drawArrow(
  gen: RoughGenerator,
  opts: Options,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  headSize = 8
): Drawable[] {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const hx1 = x2 - headSize * Math.cos(angle - Math.PI / 6);
  const hy1 = y2 - headSize * Math.sin(angle - Math.PI / 6);
  const hx2 = x2 - headSize * Math.cos(angle + Math.PI / 6);
  const hy2 = y2 - headSize * Math.sin(angle + Math.PI / 6);

  return [
    gen.line(x1, y1, x2, y2, opts),
    gen.linearPath(
      [
        [hx1, hy1],
        [x2, y2],
        [hx2, hy2],
      ],
      opts
    ),
  ];
}

function drawBatchVsContinuous({
  gen,
  defaults,
  vermillion,
}: SketchDrawContext): Drawable[] {
  const sumi = defaults();
  const muted = defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.2 });
  const accent = vermillion();
  const liquidFill = defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    fill: SKETCH_COLORS.cream,
    fillStyle: "hachure",
    hachureGap: 7,
    strokeWidth: 1,
  });
  const accentLine = defaults({
    stroke: SKETCH_COLORS.vermillion,
    strokeWidth: 1.8,
  });

  const drawables: Drawable[] = [
    // Center divider
    gen.line(340, 20, 340, 260, {
      ...muted,
      strokeLineDash: [5, 5],
    }),

    // === LEFT: BATCH REACTOR ===
    // Liquid inside batch vessel
    gen.rectangle(116, 122, 96, 78, liquidFill),
    // Batch reactor vessel
    gen.rectangle(114, 72, 100, 130, sumi),
    // Motor + stirrer shaft + impeller
    gen.rectangle(150, 38, 28, 16, sumi),
    gen.line(164, 54, 164, 178, sumi),
    gen.line(140, 174, 188, 174, sumi),
    gen.line(140, 168, 140, 180, sumi),
    gen.line(188, 168, 188, 180, sumi),
    // Top feed arrow (discrete charge)
    ...drawArrow(gen, accentLine, 78, 60, 128, 74, 7),
    // Bottom discharge arrow
    ...drawArrow(gen, accentLine, 164, 202, 164, 238, 7),
    // Cycle callout box on right of batch tank
    gen.rectangle(230, 96, 92, 86, accent),

    // === RIGHT: CSTR ===
    // Liquid inside CSTR
    gen.rectangle(462, 114, 96, 86, vermillion({ strokeWidth: 1 })),
    // CSTR vessel
    gen.rectangle(460, 72, 100, 130, sumi),
    // Motor + stirrer shaft + impeller
    gen.rectangle(496, 38, 28, 16, sumi),
    gen.line(510, 54, 510, 178, sumi),
    gen.line(486, 174, 534, 174, sumi),
    gen.line(486, 168, 486, 180, sumi),
    gen.line(534, 168, 534, 180, sumi),
    // Steady inlet pipe + arrow
    ...drawArrow(gen, accentLine, 366, 106, 456, 106, 8),
    // Steady outlet pipe + arrow
    ...drawArrow(gen, accentLine, 564, 178, 654, 178, 8),
    // Mixing swirl arcs inside CSTR
    gen.arc(510, 145, 42, 24, 0.2, Math.PI - 0.2, false, muted),
    // Steady-state badge
    gen.rectangle(414, 218, 192, 32, defaults({ fill: SKETCH_COLORS.paper })),
  ];

  return drawables;
}

export function BatchVsContinuousSketch() {
  return (
    <SketchFigure
      title="Batch Reactor vs. Continuous Stirred-Tank Reactor (CSTR)"
      caption="Discrete start/stop cycles vs. uninterrupted steady-state flow"
      width={680}
      height={280}
      seed={11}
      draw={drawBatchVsContinuous}
      labels={
        <g fontFamily="var(--font-sans)" fill={SKETCH_COLORS.sumi}>
          {/* Left Header */}
          <text x="170" y="24" textAnchor="middle" fontSize="13" fontWeight="700">
            Batch Reactor (Discrete)
          </text>
          <text
            x="50"
            y="46"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            1. Charge
          </text>
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fontSize="10"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Feedstock
          </text>
          <text
            x="164"
            y="256"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            3. Drain Product
          </text>
          <text
            x="276"
            y="114"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            2. Cycle
          </text>
          <text x="276" y="132" textAnchor="middle" fontSize="10">
            Start → React
          </text>
          <text x="276" y="148" textAnchor="middle" fontSize="10">
            → Stop → Clean
          </text>
          <text
            x="276"
            y="168"
            textAnchor="middle"
            fontSize="9.5"
            fill={SKETCH_COLORS.sumiMuted}
          >
            High flexibility
          </text>

          {/* Right Header */}
          <text x="510" y="24" textAnchor="middle" fontSize="13" fontWeight="700">
            Continuous Reactor (CSTR)
          </text>
          <text
            x="408"
            y="96"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            Steady Feed In
          </text>
          <text
            x="408"
            y="124"
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fill={SKETCH_COLORS.sumiMuted}
          >
            F_in
          </text>
          <text
            x="612"
            y="168"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            Constant Out
          </text>
          <text
            x="612"
            y="196"
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fill={SKETCH_COLORS.sumiMuted}
          >
            F_out
          </text>
          <text x="510" y="238" textAnchor="middle" fontSize="10.5" fontWeight="600">
            Steady State: F_in = F_out (24/7)
          </text>
        </g>
      }
    />
  );
}

function drawUnitOpsVsProcesses({
  gen,
  defaults,
  vermillion,
}: SketchDrawContext): Drawable[] {
  const sumi = defaults();
  const muted = defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.2 });
  const accent = vermillion();
  const accentLine = defaults({
    stroke: SKETCH_COLORS.vermillion,
    strokeWidth: 1.8,
  });

  return [
    // Center divider
    gen.line(340, 20, 340, 260, {
      ...muted,
      strokeLineDash: [5, 5],
    }),

    // === LEFT: UNIT OPERATIONS (PHYSICAL) ===
    // Distillation column
    gen.rectangle(58, 64, 56, 152, sumi),
    // Trays inside column
    gen.line(62, 94, 102, 94, muted),
    gen.line(70, 122, 110, 122, muted),
    gen.line(62, 150, 102, 150, muted),
    gen.line(70, 178, 110, 178, muted),
    // Feed in
    ...drawArrow(gen, accentLine, 18, 140, 56, 140, 6),
    // Top distillate out
    gen.line(86, 64, 86, 48, sumi),
    ...drawArrow(gen, accentLine, 86, 48, 134, 48, 6),
    // Bottom residue out
    ...drawArrow(gen, sumi, 86, 216, 86, 242, 6),

    // Filtration setup (funnel + filter paper + beaker)
    gen.polygon(
      [
        [192, 86],
        [272, 86],
        [240, 140],
        [240, 166],
        [224, 166],
        [224, 140],
      ],
      sumi
    ),
    // Filter paper cone in vermillion
    gen.line(202, 92, 232, 134, accentLine),
    gen.line(262, 92, 232, 134, accentLine),
    // Trapped solids
    gen.circle(226, 102, 7, accent),
    gen.circle(238, 106, 7, accent),
    gen.circle(231, 116, 6, accent),
    // Beaker below
    gen.linearPath(
      [
        [204, 180],
        [204, 224],
        [260, 224],
        [260, 180],
      ],
      sumi
    ),
    gen.rectangle(206, 200, 52, 22, defaults({ fill: SKETCH_COLORS.cream, fillStyle: "hachure", strokeWidth: 0.8 })),
    // Droplet
    gen.circle(232, 180, 5, accentLine),

    // === RIGHT: UNIT PROCESSES (CHEMICAL) ===
    // Chemical Reactor
    gen.rectangle(368, 86, 78, 116, sumi),
    // Catalyst / reaction zone
    gen.rectangle(372, 126, 70, 44, accent),
    // Heat / flame at bottom
    gen.curve(
      [
        [388, 218],
        [398, 206],
        [408, 218],
        [418, 206],
        [426, 218],
      ],
      accentLine
    ),
    ...drawArrow(gen, sumi, 348, 116, 366, 116, 6),
    ...drawArrow(gen, accentLine, 448, 148, 474, 148, 6),

    // Molecular bond breaking / forming box
    gen.rectangle(482, 68, 180, 162, defaults({ fill: SKETCH_COLORS.paper })),
    // N2 + 3H2 -> 2NH3 bond diagram
    // N≡N
    gen.circle(506, 110, 26, defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", roughness: 0.85 })),
    gen.circle(546, 110, 26, defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", roughness: 0.85 })),
    gen.line(520, 106, 532, 106, sumi),
    gen.line(520, 110, 532, 110, sumi),
    gen.line(520, 114, 532, 114, sumi),
    // Bond break slash
    gen.line(523, 98, 529, 122, accentLine),
    // H-H
    gen.circle(590, 110, 22, defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", roughness: 0.85 })),
    gen.circle(624, 110, 22, defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", roughness: 0.85 })),
    gen.line(602, 110, 612, 110, sumi),
    gen.line(604, 100, 610, 120, accentLine),

    // Arrow down to NH3
    ...drawArrow(gen, accentLine, 572, 130, 572, 152, 6),

    // NH3 molecule (new N-H bonds in vermillion)
    gen.circle(572, 172, 26, defaults({ stroke: SKETCH_COLORS.vermillion, fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid", roughness: 0.85, strokeWidth: 1.8 })),
    gen.circle(540, 200, 22, defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", roughness: 0.85 })),
    gen.circle(572, 208, 22, defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", roughness: 0.85 })),
    gen.circle(604, 200, 22, defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid", roughness: 0.85 })),
    gen.line(562, 181, 549, 192, accentLine),
    gen.line(572, 186, 572, 196, accentLine),
    gen.line(582, 181, 595, 192, accentLine),
  ];
}

export function UnitOpsVsProcessesSketch() {
  return (
    <SketchFigure
      title="Unit Operations (Physical) vs. Unit Processes (Chemical)"
      caption="Separation without altering molecular identity vs. breaking and forming chemical bonds"
      width={680}
      height={280}
      seed={23}
      draw={drawUnitOpsVsProcesses}
      labels={
        <g fontFamily="var(--font-sans)" fill={SKETCH_COLORS.sumi}>
          {/* Left labels */}
          <text x="170" y="24" textAnchor="middle" fontSize="13" fontWeight="700">
            Unit Operations (Physical)
          </text>
          <text
            x="170"
            y="40"
            textAnchor="middle"
            fontSize="10"
            fill={SKETCH_COLORS.sumiMuted}
          >
            No chemical bonds broken or formed
          </text>
          <text x="140" y="51" fontSize="10" fill={SKETCH_COLORS.vermillion} fontWeight="600">
            Distillate
          </text>
          <text x="36" y="132" textAnchor="middle" fontSize="9.5">
            Feed
          </text>
          <text x="86" y="256" textAnchor="middle" fontSize="10" fontWeight="600">
            Distillation
          </text>
          <text x="232" y="76" textAnchor="middle" fontSize="10" fontWeight="600">
            Filtration
          </text>
          <text x="232" y="244" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Filtrate (Liquid)
          </text>

          {/* Right labels */}
          <text x="510" y="24" textAnchor="middle" fontSize="13" fontWeight="700">
            Unit Processes (Chemical)
          </text>
          <text
            x="510"
            y="40"
            textAnchor="middle"
            fontSize="10"
            fill={SKETCH_COLORS.vermillion}
          >
            Bond breaking &amp; new bond formation
          </text>
          <text x="407" y="108" textAnchor="middle" fontSize="10" fontWeight="600">
            Reactor
          </text>
          <text x="407" y="152" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.vermillion}>
            Catalyst
          </text>
          <text x="572" y="85" textAnchor="middle" fontSize="10" fontWeight="700">
            N₂ + 3H₂ → 2NH₃
          </text>
          <text x="506" y="110" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700">
            N
          </text>
          <text x="546" y="110" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700">
            N
          </text>
          <text x="569" y="110" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700">
            +
          </text>
          <text x="590" y="110" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="700">
            H
          </text>
          <text x="624" y="110" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="700">
            H
          </text>
          <text x="572" y="172" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700">
            N
          </text>
          <text x="540" y="200" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="700">
            H
          </text>
          <text x="572" y="208" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="700">
            H
          </text>
          <text x="604" y="200" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="700">
            H
          </text>
          <text
            x="572"
            y="244"
            textAnchor="middle"
            fontSize="9.5"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Also: Nitration, Oxidation, Polymerization
          </text>
        </g>
      }
    />
  );
}

function drawHaberBoschLoop({
  gen,
  defaults,
  vermillion,
}: SketchDrawContext): Drawable[] {
  const sumi = defaults();
  const accent = vermillion();
  const accentLine = defaults({
    stroke: SKETCH_COLORS.vermillion,
    strokeWidth: 1.9,
  });

  return [
    // Feed N2 & H2 arrows into Compressor
    ...drawArrow(gen, sumi, 24, 102, 114, 112, 7),
    ...drawArrow(gen, sumi, 24, 142, 114, 132, 7),

    // 1. Compressor (trapezoid)
    gen.polygon(
      [
        [118, 88],
        [204, 100],
        [204, 144],
        [118, 156],
      ],
      sumi
    ),

    // Arrow: Compressor -> Reactor
    ...drawArrow(gen, sumi, 206, 122, 260, 122, 7),

    // 2. Catalytic Reactor
    gen.rectangle(264, 76, 124, 96, sumi),
    // Catalyst bed inside reactor
    gen.rectangle(272, 108, 108, 42, accent),

    // Arrow: Reactor -> Condenser
    ...drawArrow(gen, sumi, 390, 122, 434, 122, 7),

    // 3. Condenser
    gen.rectangle(438, 86, 104, 72, sumi),
    // Cooling coil zig-zag
    gen.linearPath(
      [
        [450, 128],
        [462, 112],
        [476, 144],
        [490, 112],
        [504, 144],
        [518, 112],
        [530, 128],
      ],
      defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.5 })
    ),

    // Arrow: Condenser -> Separator
    ...drawArrow(gen, sumi, 544, 122, 586, 122, 7),

    // 4. Separator Drum
    gen.rectangle(590, 84, 70, 82, sumi),
    gen.rectangle(592, 136, 66, 28, accent),

    // Liquid NH3 Out (downward)
    ...drawArrow(gen, accentLine, 625, 168, 625, 224, 8),

    // Recycle Loop (Unreacted N2 + H2) from top of Separator back to Reactor feed
    gen.linearPath(
      [
        [625, 82],
        [625, 36],
        [234, 36],
      ],
      accentLine
    ),
    ...drawArrow(gen, accentLine, 234, 36, 234, 118, 8),
  ];
}

export function HaberBoschLoopSketch() {
  return (
    <SketchFigure
      title="Haber-Bosch Ammonia Synthesis Loop"
      caption="High-pressure catalytic synthesis with NH3 condensation and unreacted gas recycling"
      width={700}
      height={275}
      seed={37}
      draw={drawHaberBoschLoop}
      labels={
        <g fontFamily="var(--font-sans)" fill={SKETCH_COLORS.sumi}>
          {/* Feed labels */}
          <text x="58" y="96" textAnchor="middle" fontSize="10.5" fontWeight="600">
            N₂ (Air)
          </text>
          <text x="58" y="156" textAnchor="middle" fontSize="10.5" fontWeight="600">
            3H₂ (CH₄)
          </text>

          {/* Compressor */}
          <text x="160" y="120" textAnchor="middle" fontSize="11" fontWeight="700">
            Compressor
          </text>
          <text
            x="160"
            y="136"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            150–250 atm
          </text>

          {/* Reactor */}
          <text x="326" y="96" textAnchor="middle" fontSize="11" fontWeight="700">
            Catalytic Reactor
          </text>
          <text
            x="326"
            y="126"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            Fe / K₂O / Al₂O₃
          </text>
          <text x="326" y="142" textAnchor="middle" fontSize="10" fontWeight="600">
            450–500 °C
          </text>
          <text
            x="326"
            y="190"
            textAnchor="middle"
            fontSize="10"
            fill={SKETCH_COLORS.sumiMuted}
          >
            N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −92.4 kJ/mol)
          </text>

          {/* Condenser */}
          <text x="490" y="99" textAnchor="middle" fontSize="11" fontWeight="700">
            Condenser
          </text>
          <text
            x="490"
            y="175"
            textAnchor="middle"
            fontSize="9.5"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Cools &amp; liquefies NH₃
          </text>

          {/* Separator */}
          <text x="625" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700">
            Separator
          </text>
          <text
            x="625"
            y="242"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            Liquid NH₃ Out
          </text>

          {/* Recycle Loop */}
          <text
            x="430"
            y="26"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            Unreacted N₂ + H₂ Recycle Loop
          </text>
        </g>
      }
    />
  );
}

function drawCcusValueChain({
  gen,
  defaults,
  vermillion,
}: SketchDrawContext): Drawable[] {
  const sumi = defaults();
  const muted = defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.2 });
  const accent = vermillion();
  const accentLine = defaults({
    stroke: SKETCH_COLORS.vermillion,
    strokeWidth: 1.8,
  });

  return [
    // 1. Point Source (Power / Cement plant with chimneys)
    gen.rectangle(20, 86, 114, 108, defaults({ fill: SKETCH_COLORS.paper })),
    gen.rectangle(42, 128, 68, 42, sumi),
    gen.rectangle(50, 104, 12, 24, sumi),
    gen.rectangle(74, 104, 12, 24, sumi),
    // Smoke puffs
    gen.curve(
      [
        [56, 100],
        [62, 92],
        [72, 94],
      ],
      muted
    ),
    gen.curve(
      [
        [80, 100],
        [88, 92],
        [98, 94],
      ],
      muted
    ),

    // Arrow 1 -> 2
    ...drawArrow(gen, sumi, 136, 140, 166, 140, 7),

    // 2. Capture (Amine / MOF / Membrane scrubber)
    gen.rectangle(170, 76, 126, 128, sumi),
    gen.rectangle(196, 108, 74, 52, accent),

    // Arrow 2 -> 3
    ...drawArrow(gen, accentLine, 298, 140, 328, 140, 7),

    // 3. Compression & Transport
    gen.rectangle(332, 92, 132, 96, sumi),
    // Pipeline + flange
    gen.line(354, 146, 442, 146, accentLine),
    gen.line(354, 154, 442, 154, accentLine),
    gen.line(398, 140, 398, 160, sumi),

    // Branching arrows from 3 -> 4a (Utilization) & 4b (Storage)
    ...drawArrow(gen, accentLine, 466, 126, 512, 78, 7),
    ...drawArrow(gen, sumi, 466, 154, 512, 202, 7),

    // 4a. Utilization
    gen.rectangle(516, 26, 184, 96, accent),

    // 4b. Geological Storage (Saline Aquifer)
    gen.rectangle(516, 154, 184, 100, defaults({ fill: SKETCH_COLORS.paper })),
    // Strata layers
    gen.curve(
      [
        [522, 198],
        [575, 192],
        [635, 202],
        [694, 196],
      ],
      muted
    ),
    gen.curve(
      [
        [522, 224],
        [580, 230],
        [640, 220],
        [694, 226],
      ],
      muted
    ),
    // Injection well pipe
    ...drawArrow(gen, accentLine, 544, 183, 544, 240, 6),
  ];
}

export function CcusValueChainSketch() {
  return (
    <SketchFigure
      title="CCUS Value Chain: Capture to Utilization or Storage"
      caption="Capturing CO₂ from industrial point sources for value-added conversion or permanent geological storage"
      width={720}
      height={275}
      seed={53}
      draw={drawCcusValueChain}
      labels={
        <g fontFamily="var(--font-sans)" fill={SKETCH_COLORS.sumi}>
          {/* Stage 1 */}
          <text x="77" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700">
            1. Point Source
          </text>
          <text
            x="77"
            y="210"
            textAnchor="middle"
            fontSize="9.5"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Power / Cement
          </text>

          {/* Stage 2 */}
          <text x="233" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700">
            2. CO₂ Capture
          </text>
          <text
            x="233"
            y="130"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            Amine / MOF
          </text>
          <text
            x="233"
            y="146"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            Membrane
          </text>
          <text
            x="233"
            y="184"
            textAnchor="middle"
            fontSize="9.5"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Post / Pre / Oxy-fuel
          </text>

          {/* Stage 3 */}
          <text x="398" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700">
            3. Compress &amp;
          </text>
          <text x="398" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700">
            Transport
          </text>
          <text
            x="398"
            y="174"
            textAnchor="middle"
            fontSize="9.5"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Pipelines / Ships
          </text>

          {/* Stage 4a */}
          <text
            x="608"
            y="48"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            4a. Utilization
          </text>
          <text x="608" y="68" textAnchor="middle" fontSize="10">
            • EOR &amp; Urea Fertilizers
          </text>
          <text x="608" y="84" textAnchor="middle" fontSize="10">
            • CO₂-Cured Concrete
          </text>
          <text x="608" y="100" textAnchor="middle" fontSize="10">
            • Synfuels (FT) &amp; Algae
          </text>

          {/* Stage 4b */}
          <text x="608" y="172" textAnchor="middle" fontSize="11" fontWeight="700">
            4b. Geological Storage
          </text>
          <text x="622" y="213" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            Caprock Seal
          </text>
          <text
            x="622"
            y="242"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            Saline Aquifer
          </text>
        </g>
      }
    />
  );
}

const SYNFUELS_BRUSH_PATHS: BrushPathItem[] = [
  {
    d: createBrushPath(
      [
        [338, 108, 0.35],
        [356, 104, 0.72],
        [374, 98, 0.85],
        [388, 92, 0.45],
      ],
      { size: 4.5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.85,
  },
  {
    d: createBrushPath(
      [
        [518, 96, 0.35],
        [536, 100, 0.75],
        [554, 105, 0.85],
        [564, 108, 0.4],
      ],
      { size: 4.5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.85,
  },
  {
    d: createBrushPath(
      [
        [394, 276, 0.2],
        [434, 274, 0.7],
        [478, 276, 0.65],
        [512, 275, 0.2],
      ],
      { size: 4 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.8,
  },
  {
    d: createBrushPath(
      [
        [20, 34, 0.25],
        [180, 32, 0.6],
        [420, 34, 0.55],
        [695, 33, 0.2],
      ],
      { size: 3.5 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.35,
  },
];

function drawSynfuelsPathways({
  gen,
  defaults,
  vermillion,
}: SketchDrawContext): Drawable[] {
  const sumi = defaults();
  const muted = defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.2 });
  const accent = vermillion();
  const accentLine = defaults({
    stroke: SKETCH_COLORS.vermillion,
    strokeWidth: 1.8,
  });

  return [
    // Col 1: Feedstocks
    gen.rectangle(20, 48, 126, 44, defaults({ fill: SKETCH_COLORS.paper })),
    gen.rectangle(20, 104, 126, 44, defaults({ fill: SKETCH_COLORS.paper })),
    gen.rectangle(20, 160, 126, 44, defaults({ fill: SKETCH_COLORS.paper })),
    gen.rectangle(20, 216, 126, 44, defaults({ fill: SKETCH_COLORS.paper })),

    // Arrows Col 1 -> Col 2
    ...drawArrow(gen, sumi, 148, 70, 196, 94, 6),
    ...drawArrow(gen, sumi, 148, 126, 196, 114, 6),
    ...drawArrow(gen, sumi, 148, 178, 196, 134, 6),
    ...drawArrow(gen, muted, 148, 190, 196, 206, 6),
    ...drawArrow(gen, sumi, 148, 238, 196, 228, 6),

    // Col 2: Intermediates
    gen.rectangle(200, 72, 136, 76, sumi),
    gen.rectangle(200, 184, 136, 72, sumi),

    // Arrows Col 2 -> Col 3
    ...drawArrow(gen, accentLine, 338, 96, 386, 88, 7),
    ...drawArrow(gen, sumi, 338, 126, 386, 162, 6),
    ...drawArrow(gen, sumi, 338, 214, 386, 180, 6),
    ...drawArrow(gen, muted, 338, 236, 386, 242, 6),

    // Col 3: Catalytic Synthesis
    gen.rectangle(390, 56, 126, 64, accent),
    gen.rectangle(390, 136, 126, 62, sumi),
    gen.rectangle(390, 212, 126, 58, accent),

    // Arrows Col 3 -> Col 4
    ...drawArrow(gen, accentLine, 518, 88, 564, 102, 7),
    ...drawArrow(gen, sumi, 518, 164, 564, 126, 6),
    ...drawArrow(gen, accentLine, 518, 236, 564, 142, 6),
    ...drawArrow(gen, sumi, 518, 106, 564, 196, 6),
    ...drawArrow(gen, sumi, 518, 248, 564, 224, 6),

    // Col 4: Final Synfuels
    gen.rectangle(568, 60, 132, 88, defaults({ fill: SKETCH_COLORS.paper })),
    gen.rectangle(568, 168, 132, 86, defaults({ fill: SKETCH_COLORS.paper })),
  ];
}

export function SynfuelsPathwaysSketch() {
  return (
    <SketchFigure
      title="Synthetic Fuels (Synfuels) Production Pathways"
      caption="Thermochemical & electrochemical conversion of non-crude feedstocks into liquid and gaseous synfuels"
      width={720}
      height={292}
      seed={67}
      draw={drawSynfuelsPathways}
      brushPaths={SYNFUELS_BRUSH_PATHS}
      labels={
        <g fontFamily="var(--font-sans)" fill={SKETCH_COLORS.sumi}>
          {/* Column headers */}
          <text x="83" y="24" textAnchor="middle" fontSize="11" fontWeight="700">
            1. Feedstocks
          </text>
          <text x="268" y="24" textAnchor="middle" fontSize="11" fontWeight="700">
            2. Intermediate
          </text>
          <text x="453" y="24" textAnchor="middle" fontSize="11" fontWeight="700">
            3. Synthesis
          </text>
          <text x="634" y="24" textAnchor="middle" fontSize="11" fontWeight="700">
            4. Final Synfuels
          </text>

          {/* Feedstocks */}
          <text x="83" y="68" textAnchor="middle" fontSize="10.5" fontWeight="600">
            Coal (CTL)
          </text>
          <text x="83" y="83" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            Gasification
          </text>
          <text x="83" y="124" textAnchor="middle" fontSize="10.5" fontWeight="600">
            Natural Gas (GTL)
          </text>
          <text x="83" y="139" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            Steam Reforming
          </text>
          <text x="83" y="180" textAnchor="middle" fontSize="10.5" fontWeight="600">
            Biomass (BTL)
          </text>
          <text x="83" y="195" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            Wood / Algae
          </text>
          <text x="83" y="236" textAnchor="middle" fontSize="10.5" fontWeight="600">
            Plastics / MSW
          </text>
          <text x="83" y="251" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            Waste-to-Fuel
          </text>

          {/* Intermediates */}
          <text x="268" y="102" textAnchor="middle" fontSize="11" fontWeight="700">
            Syngas
          </text>
          <text
            x="268"
            y="119"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            (CO + H₂)
          </text>
          <text x="268" y="136" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            Gasification / Reforming
          </text>

          <text x="268" y="214" textAnchor="middle" fontSize="11" fontWeight="700">
            Pyrolysis
          </text>
          <text x="268" y="231" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            Bio-oil / Syncrude
          </text>
          <text x="268" y="245" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            Thermal decomposition
          </text>

          {/* Catalytic Synthesis */}
          <text
            x="453"
            y="82"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            Fischer-Tropsch
          </text>
          <text x="453" y="98" textAnchor="middle" fontSize="9.5">
            (FT) Hydrocarbons
          </text>

          <text x="453" y="162" textAnchor="middle" fontSize="10.5" fontWeight="700">
            MTG Process
          </text>
          <text x="453" y="178" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            Methanol → Gasoline
          </text>

          <text
            x="453"
            y="236"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            E-Fuels
          </text>
          <text x="453" y="252" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            Renewable e⁻ + CO₂ + H₂O
          </text>

          {/* Final Synfuels */}
          <text x="634" y="84" textAnchor="middle" fontSize="11" fontWeight="700">
            Liquid Synfuels
          </text>
          <text x="634" y="102" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Diesel &amp; Jet Fuel
          </text>
          <text x="634" y="117" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Gasoline &amp; Methanol
          </text>
          <text x="634" y="132" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Synthetic Kerosene
          </text>

          <text x="634" y="192" textAnchor="middle" fontSize="11" fontWeight="700">
            Gaseous Synfuels
          </text>
          <text x="634" y="210" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Synthetic Natural Gas
          </text>
          <text x="634" y="225" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Green H₂ &amp; Syngas
          </text>
          <text x="634" y="240" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Carbon-Neutral Fuels
          </text>
        </g>
      }
    />
  );
}

const GREEN_WHEEL_BRUSH_PATHS: BrushPathItem[] = [
  // Vermillion brushed arc: Hub -> Top-Left
  {
    d: createBrushPath(
      [
        [281, 121, 0.3],
        [264, 113, 0.75],
        [247, 105, 0.8],
        [231, 98, 0.35],
      ],
      { size: 5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.85,
  },
  // Vermillion brushed arc: Hub -> Top-Right
  {
    d: createBrushPath(
      [
        [419, 121, 0.3],
        [436, 113, 0.75],
        [453, 105, 0.8],
        [469, 98, 0.35],
      ],
      { size: 5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.85,
  },
  // Vermillion brushed arc: Hub -> Bottom (parallel to arrow)
  {
    d: createBrushPath(
      [
        [356, 222, 0.35],
        [356, 230, 0.8],
        [356, 237, 0.4],
      ],
      { size: 5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.85,
  },
  // Sumi brushed ring accent under hub title
  {
    d: createBrushPath(
      [
        [312, 175, 0.2],
        [336, 178, 0.65],
        [364, 177, 0.65],
        [388, 174, 0.2],
      ],
      { size: 3.5 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.55,
  },
];

function drawGreenChemistryWheel({
  gen,
  defaults,
  vermillion,
}: SketchDrawContext): Drawable[] {
  const sumi = defaults();
  const accent = vermillion();
  const accentLine = defaults({
    stroke: SKETCH_COLORS.vermillion,
    strokeWidth: 1.8,
  });

  return [
    // Central Hub: Atom Economy & Waste Prevention
    gen.circle(350, 146, 148, accent),
    gen.circle(350, 146, 134, defaults({ fill: SKETCH_COLORS.paper })),

    // Pillar 1 (Top-Left): Safer Synthesis & Solvents
    gen.rectangle(20, 34, 206, 90, sumi),
    // Pillar 2 (Top-Right): Energy Efficiency & Catalysis
    gen.rectangle(474, 34, 206, 90, sumi),
    // Pillar 3 (Bottom-Center): Degradable & Inherently Safer
    gen.rectangle(185, 242, 330, 68, sumi),

    // Arrows from Hub to Pillars
    ...drawArrow(gen, accentLine, 283, 115, 228, 91, 7),
    ...drawArrow(gen, accentLine, 417, 115, 472, 91, 7),
    ...drawArrow(gen, accentLine, 350, 220, 350, 240, 7),
  ];
}

export function GreenChemistryWheelSketch() {
  return (
    <SketchFigure
      title="The 12 Principles of Green Chemistry: Core Pillars"
      caption="Atom economy and waste prevention at the center, linked to safer synthesis, catalysis, and benign design"
      width={700}
      height={320}
      seed={79}
      draw={drawGreenChemistryWheel}
      brushPaths={GREEN_WHEEL_BRUSH_PATHS}
      labels={
        <g fontFamily="var(--font-sans)" fill={SKETCH_COLORS.sumi}>
          {/* Central Hub */}
          <text
            x="350"
            y="136"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            Atom Economy
          </text>
          <text x="350" y="152" textAnchor="middle" fontSize="11" fontWeight="700">
            &amp; Waste Prevention
          </text>
          <text
            x="350"
            y="167"
            textAnchor="middle"
            fontSize="9.5"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Principles 1 &amp; 2
          </text>

          {/* Top-Left Pillar */}
          <text x="123" y="56" textAnchor="middle" fontSize="11" fontWeight="700">
            Safer Synthesis &amp; Solvents
          </text>
          <text x="123" y="75" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Less hazardous synthesis (3)
          </text>
          <text x="123" y="91" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Safer chemicals &amp; solvents (4, 5)
          </text>
          <text
            x="123"
            y="108"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            e.g., Supercritical CO₂
          </text>

          {/* Top-Right Pillar */}
          <text x="577" y="56" textAnchor="middle" fontSize="11" fontWeight="700">
            Energy Efficiency &amp; Catalysis
          </text>
          <text x="577" y="75" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Design for energy efficiency (6)
          </text>
          <text x="577" y="91" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Renewable feedstocks (7)
          </text>
          <text x="577" y="107" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            • Reduce derivatives &amp; catalysis (8, 9)
          </text>

          {/* Bottom Pillar */}
          <text x="350" y="261" textAnchor="middle" fontSize="11" fontWeight="700">
            Degradable &amp; Inherently Safer Design
          </text>
          <text x="350" y="279" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            • Design for degradation (10) &amp; Real-time analysis (11)
          </text>
          <text
            x="350"
            y="296"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            • Inherently safer chemistry for accident prevention (12)
          </text>
        </g>
      }
    />
  );
}

const BIO_CCUS_BRUSH_PATHS: BrushPathItem[] = [
  // Left: Sumi horizon/ground brush stroke
  {
    d: createBrushPath(
      [
        [28, 258, 0.25],
        [120, 256, 0.65],
        [240, 258, 0.6],
        [332, 257, 0.2],
      ],
      { size: 3.5 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.45,
  },
  // Right: Sumi rising exhaust plume (arcs into gap right of reserve tank)
  {
    d: createBrushPath(
      [
        [494, 146, 0.4],
        [530, 148, 0.6],
        [556, 142, 0.7],
        [566, 114, 0.6],
        [568, 76, 0.2],
      ],
      { size: 5 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.4,
  },
  // Right: Vermillion depletion warning underline
  {
    d: createBrushPath(
      [
        [596, 186, 0.35],
        [637, 190, 0.85],
        [678, 186, 0.35],
      ],
      { size: 4 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.85,
  },
];

function drawBioCcusEnergy({
  gen,
  defaults,
  vermillion,
}: SketchDrawContext): Drawable[] {
  const sumi = defaults();
  const muted = defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.2 });
  const accent = vermillion();
  const accentLine = defaults({
    stroke: SKETCH_COLORS.vermillion,
    strokeWidth: 1.8,
  });

  return [
    // Center divider
    gen.line(360, 20, 360, 272, {
      ...muted,
      strokeLineDash: [5, 5],
    }),

    // === LEFT: RENEWABLE + ALGAE BIO-CCUS LOOP ===
    // Sun icon
    gen.circle(68, 72, 28, accent),
    // Wind turbine mast + blades
    gen.line(134, 64, 134, 118, sumi),
    gen.line(134, 64, 118, 50, sumi),
    gen.line(134, 64, 150, 50, sumi),
    gen.line(134, 64, 134, 86, sumi),

    // Renewable energy arrow into Bio-CCUS
    ...drawArrow(gen, sumi, 104, 118, 132, 146, 6),

    // Algae Bio-CCUS Photobioreactor box
    gen.rectangle(94, 150, 148, 82, accent),
    gen.rectangle(104, 162, 128, 58, defaults({ fill: SKETCH_COLORS.paper })),

    // Closed CO2 fixation loop arrows
    ...drawArrow(gen, accentLine, 244, 168, 286, 168, 6),
    ...drawArrow(gen, accentLine, 286, 212, 244, 212, 6),

    // === RIGHT: FINITE FOSSIL FUEL DEPLETION ===
    // Underground reserve tank (coal/oil/gas)
    gen.rectangle(392, 62, 156, 72, sumi),
    gen.rectangle(
      396,
      104,
      148,
      26,
      defaults({
        fill: SKETCH_COLORS.cream,
        fillStyle: "hachure",
        hachureGap: 6,
        strokeWidth: 0.9,
      })
    ),

    // One-way extraction arrow down to Combustion Plant
    ...drawArrow(gen, sumi, 470, 136, 470, 172, 7),

    // Thermal Combustion Plant
    gen.rectangle(402, 176, 136, 74, sumi),
    gen.rectangle(482, 148, 16, 28, sumi),

    // Depletion gauge box
    gen.rectangle(578, 122, 118, 104, defaults({ fill: SKETCH_COLORS.paper })),
  ];
}

export function BioCcusEnergySketch() {
  return (
    <SketchFigure
      title="Renewable Bio-CCUS Loop vs. Finite Fossil Fuel Depletion"
      caption="Circular solar/wind + algae CO₂ fixation vs. one-way extraction and depletion of fossil reserves"
      width={720}
      height={288}
      seed={91}
      draw={drawBioCcusEnergy}
      brushPaths={BIO_CCUS_BRUSH_PATHS}
      labels={
        <g fontFamily="var(--font-sans)" fill={SKETCH_COLORS.sumi}>
          {/* Left Header */}
          <text x="180" y="26" textAnchor="middle" fontSize="12.5" fontWeight="700">
            Renewable + Algae Bio-CCUS
          </text>
          <text
            x="100"
            y="44"
            textAnchor="middle"
            fontSize="9.5"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Solar &amp; Wind (Inexhaustible)
          </text>

          <text
            x="168"
            y="182"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={SKETCH_COLORS.vermillion}
          >
            Algae Bio-CCUS
          </text>
          <text x="168" y="198" textAnchor="middle" fontSize="9.5">
            CO₂ Fixation → Biomass
          </text>
          <text
            x="168"
            y="212"
            textAnchor="middle"
            fontSize="9"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Biofuels &amp; Green H₂
          </text>

          <text
            x="294"
            y="156"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            Clean Use
          </text>
          <text
            x="296"
            y="228"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            CO₂ Loop
          </text>
          <text
            x="180"
            y="274"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            Sustainable &amp; Carbon-Neutral Cycle
          </text>

          {/* Right Header */}
          <text x="540" y="26" textAnchor="middle" fontSize="12.5" fontWeight="700">
            Non-Renewable Fossil Depletion
          </text>

          <text x="470" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700">
            Finite Fossil Reserves
          </text>
          <text x="470" y="98" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            Coal, Petroleum, Gas
          </text>
          <text x="470" y="122" textAnchor="middle" fontSize="9" fill={SKETCH_COLORS.sumiMuted}>
            Depleting stock
          </text>

          <text x="470" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700">
            Combustion Plant
          </text>
          <text x="470" y="224" textAnchor="middle" fontSize="9.5" fill={SKETCH_COLORS.sumiMuted}>
            One-way CO₂ + SOₓ
          </text>

          <text x="637" y="144" textAnchor="middle" fontSize="10" fontWeight="700">
            Linear Path
          </text>
          <text
            x="637"
            y="176"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill={SKETCH_COLORS.vermillion}
          >
            Exhaustion
          </text>
          <text
            x="637"
            y="212"
            textAnchor="middle"
            fontSize="9"
            fill={SKETCH_COLORS.sumiMuted}
          >
            High Emissions
          </text>
          <text
            x="540"
            y="274"
            textAnchor="middle"
            fontSize="10"
            fill={SKETCH_COLORS.sumiMuted}
          >
            Unsustainable Extraction &amp; Emissions
          </text>
        </g>
      }
    />
  );
}

import * as React from "react";
import type { Drawable, Options } from "roughjs/bin/core";
import type { RoughGenerator } from "roughjs/bin/generator";
import {
  SKETCH_COLORS,
  SketchFigure,
  type SketchDrawContext,
} from "@/components/study/SketchCanvas";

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
    gen.rectangle(482, 68, 180, 158, defaults({ fill: SKETCH_COLORS.paper })),
    // N2 + 3H2 -> 2NH3 bond diagram
    // N≡N
    gen.circle(512, 110, 14, sumi),
    gen.circle(548, 110, 14, sumi),
    gen.line(520, 106, 540, 106, sumi),
    gen.line(520, 110, 540, 110, sumi),
    gen.line(520, 114, 540, 114, sumi),
    // Bond break slash
    gen.line(526, 98, 534, 122, accentLine),
    // H-H
    gen.circle(586, 110, 10, sumi),
    gen.circle(614, 110, 10, sumi),
    gen.line(592, 110, 608, 110, sumi),
    gen.line(597, 100, 603, 120, accentLine),

    // Arrow down to NH3
    ...drawArrow(gen, accentLine, 572, 130, 572, 152, 6),

    // NH3 molecule (new N-H bonds in vermillion)
    gen.circle(572, 174, 14, accent),
    gen.circle(544, 194, 10, sumi),
    gen.circle(572, 202, 10, sumi),
    gen.circle(600, 194, 10, sumi),
    gen.line(564, 180, 550, 189, accentLine),
    gen.line(572, 182, 572, 196, accentLine),
    gen.line(580, 180, 594, 189, accentLine),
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
          <text x="512" y="114" textAnchor="middle" fontSize="9" fontWeight="700">
            N
          </text>
          <text x="548" y="114" textAnchor="middle" fontSize="9" fontWeight="700">
            N
          </text>
          <text x="566" y="114" textAnchor="middle" fontSize="11" fontWeight="700">
            +
          </text>
          <text x="586" y="113" textAnchor="middle" fontSize="8" fontWeight="700">
            H
          </text>
          <text x="614" y="113" textAnchor="middle" fontSize="8" fontWeight="700">
            H
          </text>
          <text x="572" y="177" textAnchor="middle" fontSize="9" fontWeight="700">
            N
          </text>
          <text x="544" y="197" textAnchor="middle" fontSize="8" fontWeight="700">
            H
          </text>
          <text x="572" y="205" textAnchor="middle" fontSize="8" fontWeight="700">
            H
          </text>
          <text x="600" y="197" textAnchor="middle" fontSize="8" fontWeight="700">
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

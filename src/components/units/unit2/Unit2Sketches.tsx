import {
  SKETCH_COLORS,
  SketchFigure,
  type BrushPathItem,
  type SketchDrawContext,
} from "@/components/study/SketchCanvas";
import { createBrushPath } from "@/components/study/SumiBrush";

function drawArrow(
  ctx: SketchDrawContext,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string = SKETCH_COLORS.sumiMuted
) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = 7;
  const ax1 = x2 - headLen * Math.cos(angle - Math.PI / 6);
  const ay1 = y2 - headLen * Math.sin(angle - Math.PI / 6);
  const ax2 = x2 - headLen * Math.cos(angle + Math.PI / 6);
  const ay2 = y2 - headLen * Math.sin(angle + Math.PI / 6);

  return [
    ctx.gen.line(x1, y1, x2, y2, ctx.defaults({ stroke: color, strokeWidth: 1.5 })),
    ctx.gen.linearPath(
      [
        [ax1, ay1],
        [x2, y2],
        [ax2, ay2],
      ],
      ctx.defaults({ stroke: color, strokeWidth: 1.5 })
    ),
  ];
}

/* -------------------------------------------------------------------------- */
/* 1. NanomaterialDimensionsSketch                                            */
/* -------------------------------------------------------------------------- */

function drawNanomaterialDimensions(ctx: SketchDrawContext) {
  const panelStyle = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.1,
    fill: SKETCH_COLORS.paper,
    fillStyle: "solid",
    roughness: 1.1,
  });

  // 4 dimension panels
  const panels = [
    ctx.gen.rectangle(16, 14, 152, 232, panelStyle),
    ctx.gen.rectangle(194, 14, 152, 232, panelStyle),
    ctx.gen.rectangle(372, 14, 152, 232, panelStyle),
    ctx.gen.rectangle(550, 14, 154, 232, panelStyle),
  ];

  // Arrows between panels
  const arrows = [
    ...drawArrow(ctx, 171, 124, 191, 124, SKETCH_COLORS.vermillion),
    ...drawArrow(ctx, 349, 124, 369, 124, SKETCH_COLORS.vermillion),
    ...drawArrow(ctx, 527, 124, 547, 124, SKETCH_COLORS.vermillion),
  ];

  // 0D: Fullerene / Quantum dot sphere (all 3 dims 1-100 nm)
  const zeroD = [
    ctx.gen.circle(
      92,
      124,
      54,
      ctx.vermillion({ fillStyle: "cross-hatch", hachureGap: 8 })
    ),
    ctx.gen.polygon(
      [
        [92, 108],
        [106, 118],
        [100, 134],
        [84, 134],
        [78, 118],
      ],
      ctx.defaults({ strokeWidth: 1.3 })
    ),
    ctx.gen.line(92, 97, 92, 108, ctx.defaults({ strokeWidth: 1.2 })),
    ctx.gen.line(106, 118, 117, 114, ctx.defaults({ strokeWidth: 1.2 })),
    ctx.gen.line(78, 118, 67, 114, ctx.defaults({ strokeWidth: 1.2 })),
    ctx.gen.line(100, 134, 108, 145, ctx.defaults({ strokeWidth: 1.2 })),
    ctx.gen.line(84, 134, 76, 145, ctx.defaults({ strokeWidth: 1.2 })),
  ];

  // 1D: Nanotube / Nanowire cylinder (2 dims nano, 1 > 100 nm)
  const oneD = [
    ctx.gen.rectangle(
      228,
      104,
      84,
      40,
      ctx.vermillion({ stroke: "none", fillStyle: "hachure", hachureGap: 6 })
    ),
    ctx.gen.ellipse(228, 124, 16, 40, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.ellipse(312, 124, 16, 40, ctx.vermillion({ fillStyle: "solid" })),
    ctx.gen.line(228, 104, 312, 104, ctx.defaults()),
    ctx.gen.line(228, 144, 312, 144, ctx.defaults()),
    // Hexagonal/mesh hints along tube
    ctx.gen.line(248, 105, 258, 124, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.1 })),
    ctx.gen.line(258, 124, 248, 143, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.1 })),
    ctx.gen.line(276, 105, 286, 124, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.1 })),
    ctx.gen.line(286, 124, 276, 143, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.1 })),
    ctx.gen.line(258, 124, 276, 124, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.1 })),
    // Diameter bracket (nano)
    ctx.gen.line(212, 104, 212, 144, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.4 })),
  ];

  // 2D: Graphene nanosheet / plane (1 dim nano, 2 > 100 nm)
  const twoD = [
    ctx.gen.polygon(
      [
        [392, 138],
        [432, 94],
        [506, 94],
        [466, 138],
      ],
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 7 })
    ),
    // Sheet thickness edge
    ctx.gen.polygon(
      [
        [392, 138],
        [466, 138],
        [466, 145],
        [392, 145],
      ],
      ctx.defaults({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid", stroke: SKETCH_COLORS.vermillion })
    ),
    ctx.gen.polygon(
      [
        [466, 138],
        [506, 94],
        [506, 101],
        [466, 145],
      ],
      ctx.defaults({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid", stroke: SKETCH_COLORS.vermillion })
    ),
    // Lattice lines on sheet
    ctx.gen.line(412, 116, 486, 116, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.1 })),
    ctx.gen.line(416, 138, 456, 94, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.1 })),
    ctx.gen.line(441, 138, 481, 94, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.1 })),
  ];

  // 3D: Bulk nanostructured / 3D MOF cube (0 dims nano, all > 100 nm)
  const threeD = [
    // Back edges
    ctx.gen.line(604, 88, 604, 140, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeLineDash: [3, 3] })),
    ctx.gen.line(604, 140, 662, 140, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeLineDash: [3, 3] })),
    ctx.gen.line(604, 140, 584, 160, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeLineDash: [3, 3] })),
    // Front face
    ctx.gen.rectangle(584, 108, 58, 52, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "hachure", hachureGap: 8 })),
    // Top face
    ctx.gen.polygon(
      [
        [584, 108],
        [604, 88],
        [662, 88],
        [642, 108],
      ],
      ctx.defaults({ fill: SKETCH_COLORS.paper, fillStyle: "solid" })
    ),
    // Right face
    ctx.gen.polygon(
      [
        [642, 108],
        [662, 88],
        [662, 140],
        [642, 160],
      ],
      ctx.defaults({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })
    ),
    // MOF metal nodes at vertices
    ctx.gen.circle(584, 108, 8, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(642, 108, 8, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(584, 160, 8, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(642, 160, 8, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(662, 88, 8, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(604, 88, 8, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(662, 140, 8, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
  ];

  return [...panels, ...arrows, ...zeroD, ...oneD, ...twoD, ...threeD];
}

export function NanomaterialDimensionsSketch() {
  return (
    <SketchFigure
      title="Nanomaterial Dimensionality (0D → 3D)"
      caption="Number of dimensions confined to the 1–100 nm nanoscale range"
      width={720}
      height={260}
      seed={101}
      draw={drawNanomaterialDimensions}
      labels={
        <g fontFamily="inherit">
          {/* 0D */}
          <text x="92" y="38" textAnchor="middle" fontSize="15" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            0D
          </text>
          <text x="92" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            All 3 dims 1–100 nm
          </text>
          <text x="92" y="206" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            Fullerene (C₆₀), QDs
          </text>
          <text x="92" y="224" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Point-like (x, y, z)
          </text>

          {/* 1D */}
          <text x="270" y="38" textAnchor="middle" fontSize="15" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            1D
          </text>
          <text x="270" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            2 dims nano (1 &gt; 100 nm)
          </text>
          <text x="270" y="206" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            Nanotube / Nanowire
          </text>
          <text x="270" y="224" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Needle or wire-shaped
          </text>

          {/* 2D */}
          <text x="448" y="38" textAnchor="middle" fontSize="15" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            2D
          </text>
          <text x="448" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            1 dim nano (2 &gt; 100 nm)
          </text>
          <text x="448" y="206" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            Graphene Sheet
          </text>
          <text x="448" y="224" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Plate or sheet-like
          </text>

          {/* 3D */}
          <text x="627" y="38" textAnchor="middle" fontSize="15" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            3D
          </text>
          <text x="627" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            0 dims nano (all &gt; 100 nm)
          </text>
          <text x="627" y="206" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            Bulk Nano / 3D MOF
          </text>
          <text x="627" y="224" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Nanoscale building blocks
          </text>
        </g>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 2. PolymerArchitecturesSketch                                              */
/* -------------------------------------------------------------------------- */

function drawPolymerArchitectures(ctx: SketchDrawContext) {
  const boxStyle = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.0,
    fill: SKETCH_COLORS.paper,
    fillStyle: "solid",
    roughness: 1.1,
  });

  // Top row: 3 monomer functionality cards
  const funcBoxes = [
    ctx.gen.rectangle(16, 12, 218, 108, boxStyle),
    ctx.gen.rectangle(251, 12, 218, 108, boxStyle),
    ctx.gen.rectangle(486, 12, 218, 108, boxStyle),
  ];

  // f = 1: Chain + terminator
  const f1 = [
    ctx.gen.line(48, 66, 128, 66, ctx.defaults({ strokeWidth: 2 })),
    ctx.gen.circle(54, 66, 10, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(90, 66, 10, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(136, 66, 12, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.rectangle(148, 56, 26, 20, ctx.vermillion({ fillStyle: "hachure", hachureGap: 5 })),
  ];

  // f = 2: Bifunctional linear chain
  const f2 = [
    ctx.gen.line(282, 66, 438, 66, ctx.defaults({ strokeWidth: 2 })),
    ctx.gen.circle(296, 66, 12, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    ctx.gen.rectangle(324, 58, 16, 16, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(360, 66, 12, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    ctx.gen.rectangle(384, 58, 16, 16, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(424, 66, 12, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
  ];

  // f >= 3: Polyfunctional cross-link hub
  const f3 = [
    ctx.gen.line(545, 66, 645, 66, ctx.defaults({ strokeWidth: 2 })),
    ctx.gen.line(595, 42, 595, 90, ctx.defaults({ strokeWidth: 2 })),
    ctx.gen.circle(595, 66, 16, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(545, 66, 9, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(645, 66, 9, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(595, 42, 9, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(595, 90, 9, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
  ];

  // Horizontal divider
  const divider = [
    ctx.gen.line(24, 134, 696, 134, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeLineDash: [5, 5], strokeWidth: 1.1 })),
  ];

  // Bottom row: 4 structural architectures
  const archBoxes = [
    ctx.gen.rectangle(16, 148, 158, 140, boxStyle),
    ctx.gen.rectangle(192, 148, 158, 140, boxStyle),
    ctx.gen.rectangle(368, 148, 158, 140, boxStyle),
    ctx.gen.rectangle(544, 148, 160, 140, boxStyle),
  ];

  // Linear chain
  const linear = [
    ctx.gen.curve(
      [
        [34, 214],
        [62, 198],
        [95, 224],
        [128, 200],
        [156, 214],
      ],
      ctx.defaults({ strokeWidth: 2.2 })
    ),
    ctx.gen.circle(34, 214, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(156, 214, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
  ];

  // Branched chain
  const branched = [
    ctx.gen.curve(
      [
        [208, 218],
        [242, 208],
        [274, 220],
        [306, 210],
        [334, 218],
      ],
      ctx.defaults({ strokeWidth: 2.2 })
    ),
    ctx.gen.curve(
      [
        [242, 208],
        [248, 190],
        [262, 180],
      ],
      ctx.defaults({ strokeWidth: 1.8 })
    ),
    ctx.gen.curve(
      [
        [274, 220],
        [278, 238],
        [294, 246],
      ],
      ctx.defaults({ strokeWidth: 1.8 })
    ),
    ctx.gen.curve(
      [
        [306, 210],
        [314, 190],
        [328, 184],
      ],
      ctx.defaults({ strokeWidth: 1.8 })
    ),
    ctx.gen.circle(242, 208, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(274, 220, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(306, 210, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
  ];

  // Cyclic ring
  const cyclic = [
    ctx.gen.ellipse(447, 214, 70, 52, ctx.defaults({ strokeWidth: 2.2 })),
    ctx.gen.circle(412, 214, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    ctx.gen.circle(447, 188, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    ctx.gen.circle(482, 214, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    ctx.gen.circle(447, 240, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
  ];

  // Cross-linked 3D network
  const network = [
    ctx.gen.line(564, 192, 684, 192, ctx.defaults({ strokeWidth: 1.8 })),
    ctx.gen.line(564, 216, 684, 216, ctx.defaults({ strokeWidth: 1.8 })),
    ctx.gen.line(564, 240, 684, 240, ctx.defaults({ strokeWidth: 1.8 })),
    // Covalent cross-links
    ctx.gen.line(594, 192, 594, 216, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 2.2 })),
    ctx.gen.line(654, 192, 654, 216, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 2.2 })),
    ctx.gen.line(624, 216, 624, 240, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 2.2 })),
    ctx.gen.line(594, 216, 624, 192, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 })),
    // Junction dots
    ctx.gen.circle(594, 192, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(594, 216, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(654, 192, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(654, 216, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(624, 216, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(624, 240, 7, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
  ];

  return [
    ...funcBoxes,
    ...f1,
    ...f2,
    ...f3,
    ...divider,
    ...archBoxes,
    ...linear,
    ...branched,
    ...cyclic,
    ...network,
  ];
}

export function PolymerArchitecturesSketch() {
  return (
    <SketchFigure
      title="Monomer Functionality & Polymer Chain Architectures"
      caption="Functionality (f) controls whether monomers terminate, grow linearly, or form 3D networks"
      width={720}
      height={302}
      seed={202}
      draw={drawPolymerArchitectures}
      labels={
        <g fontFamily="inherit">
          {/* Top functionality labels */}
          <text x="125" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            f = 1 (Monofunctional)
          </text>
          <text x="125" y="106" textAnchor="middle" fontSize="11" fill={SKETCH_COLORS.sumiMuted}>
            Chain terminator (no polymer)
          </text>

          <text x="360" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            f = 2 (Bifunctional)
          </text>
          <text x="360" y="106" textAnchor="middle" fontSize="11" fill={SKETCH_COLORS.sumiMuted}>
            Linear chains (thermoplastics)
          </text>

          <text x="595" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            f ≥ 3 (Polyfunctional)
          </text>
          <text x="595" y="106" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Cross-linked 3D (thermosets)
          </text>

          {/* Bottom architecture labels */}
          <text x="95" y="170" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Linear
          </text>
          <text x="95" y="274" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Continuous, 2 ends
          </text>

          <text x="271" y="170" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Branched
          </text>
          <text x="271" y="274" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Side chains off backbone
          </text>

          <text x="447" y="170" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Cyclic
          </text>
          <text x="447" y="274" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Closed ring, 0 ends
          </text>

          <text x="624" y="170" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            Cross-Linked 3D
          </text>
          <text x="624" y="274" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Covalent 3D network
          </text>
        </g>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ThermoplasticVsThermosetSketch                                          */
/* -------------------------------------------------------------------------- */

function drawThermoplasticVsThermoset(ctx: SketchDrawContext) {
  const panelStyle = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.1,
    fill: SKETCH_COLORS.paper,
    fillStyle: "solid",
    roughness: 1.1,
  });

  const panels = [
    ctx.gen.rectangle(16, 14, 332, 250, panelStyle),
    ctx.gen.rectangle(372, 14, 332, 250, panelStyle),
  ];

  // Left: Thermoplastic (parallel chains + dashed van der Waals forces)
  const tpChains = [
    ctx.gen.curve(
      [
        [44, 86],
        [110, 78],
        [182, 92],
        [252, 80],
        [318, 86],
      ],
      ctx.defaults({ strokeWidth: 2.2 })
    ),
    ctx.gen.curve(
      [
        [44, 128],
        [110, 120],
        [182, 134],
        [252, 122],
        [318, 128],
      ],
      ctx.defaults({ strokeWidth: 2.2 })
    ),
    ctx.gen.curve(
      [
        [44, 170],
        [110, 162],
        [182, 176],
        [252, 164],
        [318, 170],
      ],
      ctx.defaults({ strokeWidth: 2.2 })
    ),
  ];

  // Dashed van der Waals vertical interactions
  const vdwDash = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.4,
    strokeLineDash: [4, 4],
  });
  const vdw = [
    ctx.gen.line(90, 88, 90, 120, vdwDash),
    ctx.gen.line(165, 92, 165, 126, vdwDash),
    ctx.gen.line(240, 86, 240, 120, vdwDash),
    ctx.gen.line(115, 130, 115, 162, vdwDash),
    ctx.gen.line(195, 134, 195, 168, vdwDash),
    ctx.gen.line(275, 128, 275, 164, vdwDash),
  ];

  // Reversible heat pill
  const tpBadge = [
    ctx.gen.rectangle(
      52,
      202,
      260,
      44,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid", stroke: SKETCH_COLORS.sumiMuted })
    ),
  ];

  // Right: Thermoset / Bakelite (Novolac/Resol chains + strong vermillion covalent cross-links)
  const tsChains = [
    ctx.gen.curve(
      [
        [400, 86],
        [466, 80],
        [538, 90],
        [608, 82],
        [676, 86],
      ],
      ctx.defaults({ strokeWidth: 2.2 })
    ),
    ctx.gen.curve(
      [
        [400, 128],
        [466, 122],
        [538, 132],
        [608, 124],
        [676, 128],
      ],
      ctx.defaults({ strokeWidth: 2.2 })
    ),
    ctx.gen.curve(
      [
        [400, 170],
        [466, 164],
        [538, 174],
        [608, 166],
        [676, 170],
      ],
      ctx.defaults({ strokeWidth: 2.2 })
    ),
  ];

  const covStyle = ctx.defaults({
    stroke: SKETCH_COLORS.vermillion,
    strokeWidth: 2.4,
  });
  const covNode = ctx.vermillion({
    fill: SKETCH_COLORS.vermillion,
    fillStyle: "solid",
  });

  const tsCrossLinks = [
    ctx.gen.line(446, 84, 446, 125, covStyle),
    ctx.gen.line(520, 88, 552, 130, covStyle),
    ctx.gen.line(612, 82, 612, 125, covStyle),
    ctx.gen.line(482, 126, 466, 166, covStyle),
    ctx.gen.line(552, 130, 552, 170, covStyle),
    ctx.gen.line(636, 126, 650, 168, covStyle),
    // Junction nodes
    ctx.gen.circle(446, 84, 7, covNode),
    ctx.gen.circle(446, 125, 7, covNode),
    ctx.gen.circle(520, 88, 7, covNode),
    ctx.gen.circle(552, 130, 7, covNode),
    ctx.gen.circle(612, 82, 7, covNode),
    ctx.gen.circle(612, 125, 7, covNode),
    ctx.gen.circle(482, 126, 7, covNode),
    ctx.gen.circle(466, 166, 7, covNode),
    ctx.gen.circle(552, 170, 7, covNode),
    ctx.gen.circle(636, 126, 7, covNode),
    ctx.gen.circle(650, 168, 7, covNode),
  ];

  // Irreversible cure pill
  const tsBadge = [
    ctx.gen.rectangle(
      408,
      202,
      260,
      44,
      ctx.vermillion({ fillStyle: "solid" })
    ),
  ];

  return [
    ...panels,
    ...tpChains,
    ...vdw,
    ...tpBadge,
    ...tsChains,
    ...tsCrossLinks,
    ...tsBadge,
  ];
}

export function ThermoplasticVsThermosetSketch() {
  return (
    <SketchFigure
      title="Thermoplastic vs. Thermosetting (Bakelite) Networks"
      caption="Weak reversible van der Waals interactions vs. irreversible covalent cross-links"
      width={720}
      height={278}
      seed={303}
      draw={drawThermoplasticVsThermoset}
      labels={
        <g fontFamily="inherit">
          {/* Left: Thermoplastic */}
          <text x="182" y="38" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Thermoplastic
          </text>
          <text x="182" y="55" textAnchor="middle" fontSize="11" fill={SKETCH_COLORS.sumiMuted}>
            Weak dashed van der Waals forces
          </text>
          <text x="182" y="220" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Heat (Δ) ⇌ Cool (Reversible)
          </text>
          <text x="182" y="237" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Chains slip → Softens &amp; Recyclable (PE, PVC)
          </text>

          {/* Right: Thermoset */}
          <text x="538" y="38" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            Thermoset / Bakelite
          </text>
          <text x="538" y="55" textAnchor="middle" fontSize="11" fill={SKETCH_COLORS.sumiMuted}>
            Strong vermillion covalent cross-links
          </text>
          <text x="538" y="220" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            Novolac / Resol + HCHO → 3D Network
          </text>
          <text x="538" y="237" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Irreversible cure → Rigid, infusible, brittle
          </text>
        </g>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 4. CrystallinityAndPhaSketch                                               */
/* -------------------------------------------------------------------------- */

function drawCrystallinityAndPha(ctx: SketchDrawContext) {
  const panelStyle = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.1,
    fill: SKETCH_COLORS.paper,
    fillStyle: "solid",
    roughness: 1.1,
  });

  const panels = [
    ctx.gen.rectangle(16, 14, 316, 252, panelStyle),
    ctx.gen.rectangle(354, 14, 350, 252, panelStyle),
  ];

  // Left: Semi-crystalline polymer
  // Ordered crystalline lamella region box
  const crystBox = [
    ctx.gen.rectangle(
      36,
      74,
      138,
      128,
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 9, strokeLineDash: [5, 4] })
    ),
  ];

  // Tightly folded ordered lamellae chains
  const lamellae = [
    ctx.gen.linearPath(
      [
        [54, 92],
        [54, 184],
        [72, 184],
        [72, 92],
        [90, 92],
        [90, 184],
        [108, 184],
        [108, 92],
        [126, 92],
        [126, 184],
        [144, 184],
        [144, 92],
      ],
      ctx.defaults({ strokeWidth: 2.1 })
    ),
  ];

  // Random amorphous tangle exiting lamella into right half of left panel
  const amorphous = [
    ctx.gen.curve(
      [
        [144, 92],
        [192, 82],
        [236, 118],
        [198, 146],
        [258, 128],
        [298, 94],
      ],
      ctx.defaults({ strokeWidth: 1.8 })
    ),
    ctx.gen.curve(
      [
        [178, 168],
        [224, 194],
        [268, 152],
        [220, 112],
        [284, 178],
        [306, 142],
      ],
      ctx.defaults({ strokeWidth: 1.8, stroke: SKETCH_COLORS.sumiMuted })
    ),
    ctx.gen.curve(
      [
        [190, 96],
        [218, 162],
        [278, 192],
        [304, 162],
      ],
      ctx.defaults({ strokeWidth: 1.7 })
    ),
  ];

  // Right: 4-step PHA bio-production workflow (2x2 clockwise flow)
  const stepBox = ctx.defaults({
    fill: SKETCH_COLORS.cream,
    fillStyle: "solid",
    strokeWidth: 1.4,
  });
  const stepHighlight = ctx.vermillion({
    fill: SKETCH_COLORS.vermillionSoft,
    fillStyle: "solid",
    strokeWidth: 1.6,
  });

  const phaBoxes = [
    ctx.gen.rectangle(372, 74, 140, 64, stepHighlight), // 1. Fermentation
    ctx.gen.rectangle(546, 74, 140, 64, stepBox),       // 2. Cell Harvesting
    ctx.gen.rectangle(546, 166, 140, 64, stepBox),      // 3. Polymer Extraction
    ctx.gen.rectangle(372, 166, 140, 64, stepHighlight), // 4. Purification
  ];

  const phaArrows = [
    ...drawArrow(ctx, 514, 106, 544, 106, SKETCH_COLORS.vermillion), // 1 -> 2
    ...drawArrow(ctx, 616, 140, 616, 164, SKETCH_COLORS.vermillion), // 2 -> 3
    ...drawArrow(ctx, 544, 198, 514, 198, SKETCH_COLORS.vermillion), // 3 -> 4
  ];

  return [
    ...panels,
    ...crystBox,
    ...lamellae,
    ...amorphous,
    ...phaBoxes,
    ...phaArrows,
  ];
}

export function CrystallinityAndPhaSketch() {
  return (
    <SketchFigure
      title="Semi-Crystalline Polymer & PHA Bio-Production"
      caption="Ordered folded lamellae + amorphous tangle alongside the 4-step microbial PHA workflow"
      width={720}
      height={280}
      seed={404}
      draw={drawCrystallinityAndPha}
      labels={
        <g fontFamily="inherit">
          {/* Left Panel Labels */}
          <text x="174" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Semi-Crystalline Polymer
          </text>
          <text x="174" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Ordered lamellae + disordered amorphous chains
          </text>
          <text x="105" y="222" textAnchor="middle" fontSize="11" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            Crystalline Lamellae
          </text>
          <text x="105" y="237" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Dense, opaque, strong
          </text>
          <text x="248" y="222" textAnchor="middle" fontSize="11" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Amorphous Tangle
          </text>
          <text x="248" y="237" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Random, flexible, clear
          </text>

          {/* Right Panel Labels */}
          <text x="529" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            PHA Bio-Production Workflow
          </text>
          <text x="529" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Intracellular granules under C-excess, N/P-limited growth
          </text>

          {/* Step 1 */}
          <text x="442" y="100" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            1. Fermentation
          </text>
          <text x="442" y="117" textAnchor="middle" fontSize="9.8" fill={SKETCH_COLORS.sumiMuted}>
            C-excess, N/P-limited
          </text>

          {/* Step 2 */}
          <text x="616" y="100" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            2. Cell Harvesting
          </text>
          <text x="616" y="117" textAnchor="middle" fontSize="9.8" fill={SKETCH_COLORS.sumiMuted}>
            Biomass separation
          </text>

          {/* Step 3 */}
          <text x="616" y="192" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            3. Polymer Extraction
          </text>
          <text x="616" y="209" textAnchor="middle" fontSize="9.8" fill={SKETCH_COLORS.sumiMuted}>
            Cell lysis &amp; recovery
          </text>

          {/* Step 4 */}
          <text x="442" y="192" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            4. Purification
          </text>
          <text x="442" y="209" textAnchor="middle" fontSize="9.8" fill={SKETCH_COLORS.sumiMuted}>
            Pure biodegradable PHA
          </text>

          <text x="529" y="251" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Microbes: Cupriavidus necator, Bacillus megaterium → PHB, PHBV
          </text>
        </g>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 5. NanoelectronicsSketch                                                   */
/* -------------------------------------------------------------------------- */

const NANOELECTRONICS_BRUSH_PATHS: BrushPathItem[] = [
  // Ballistic unscattered electron wave through CNT/Graphene channel
  {
    d: createBrushPath(
      [
        [82, 130, 0.35],
        [114, 118, 0.75],
        [148, 140, 0.85],
        [182, 118, 0.85],
        [216, 140, 0.85],
        [250, 120, 0.75],
        [280, 130, 0.3],
      ],
      { size: 4.8 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.92,
  },
  // Sumi brush underline emphasizing ballistic channel flow
  {
    d: createBrushPath(
      [
        [92, 162, 0.25],
        [140, 160, 0.65],
        [210, 161, 0.7],
        [272, 162, 0.2],
      ],
      { size: 3.4 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.75,
  },
  // Coulomb blockade halo around SET quantum island
  {
    d: createBrushPath(
      [
        [512, 102, 0.3],
        [538, 92, 0.8],
        [564, 102, 0.7],
        [572, 125, 0.55],
        [564, 148, 0.3],
      ],
      { size: 4.2 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.88,
  },
  // Sumi brush single-electron tunneling hops (S -> Island -> D)
  {
    d: createBrushPath(
      [
        [434, 116, 0.3],
        [466, 104, 0.75],
        [504, 118, 0.35],
      ],
      { size: 3.6 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.85,
  },
  {
    d: createBrushPath(
      [
        [572, 118, 0.35],
        [608, 104, 0.75],
        [640, 116, 0.3],
      ],
      { size: 3.6 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.85,
  },
];

function drawNanoelectronics(ctx: SketchDrawContext) {
  const panelStyle = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.1,
    fill: SKETCH_COLORS.paper,
    fillStyle: "solid",
    roughness: 1.1,
  });

  const panels = [
    ctx.gen.rectangle(16, 14, 332, 242, panelStyle),
    ctx.gen.rectangle(372, 14, 332, 242, panelStyle),
  ];

  // Left: Ballistic transport (Source -> CNT/Graphene channel -> Drain)
  const ballistic = [
    ctx.gen.rectangle(36, 98, 42, 64, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.rectangle(286, 98, 42, 64, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.rectangle(
      78,
      110,
      208,
      40,
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 11, strokeWidth: 1.2 })
    ),
    ...drawArrow(ctx, 250, 162, 278, 162, SKETCH_COLORS.sumi),
    ctx.gen.rectangle(
      36,
      186,
      292,
      52,
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid", stroke: SKETCH_COLORS.sumiMuted })
    ),
  ];

  // Right: Single-Electron Transistor (SET)
  const barrierStyle = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.4,
    strokeLineDash: [4, 3],
  });

  const setDevice = [
    ctx.gen.rectangle(392, 98, 42, 54, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.rectangle(642, 98, 42, 54, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    // Tunnel barriers
    ctx.gen.line(450, 96, 450, 154, barrierStyle),
    ctx.gen.line(458, 96, 458, 154, barrierStyle),
    ctx.gen.line(618, 96, 618, 154, barrierStyle),
    ctx.gen.line(626, 96, 626, 154, barrierStyle),
    // Coulomb blockade quantum island
    ctx.gen.circle(
      538,
      125,
      58,
      ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid", strokeWidth: 1.6 })
    ),
    // Gate coupling & electrode
    ctx.gen.line(538, 155, 538, 170, barrierStyle),
    ctx.gen.rectangle(500, 172, 76, 26, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
  ];

  return [...panels, ...ballistic, ...setDevice];
}

export function NanoelectronicsSketch() {
  return (
    <SketchFigure
      title="Ballistic Electron Transport vs. Single-Electron Transistor (SET)"
      caption="Unscattered wave propagation in CNT/graphene channels vs. quantized tunneling across a Coulomb blockade island"
      width={720}
      height={270}
      seed={505}
      draw={drawNanoelectronics}
      brushPaths={NANOELECTRONICS_BRUSH_PATHS}
      labels={
        <g fontFamily="inherit">
          {/* Left panel */}
          <text x="182" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            Ballistic Electron Transport
          </text>
          <text x="182" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Unscattered wave in CNT / Graphene (&lt; 100 nm)
          </text>
          <text x="57" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            S
          </text>
          <text x="307" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            D
          </text>
          <text x="182" y="99" textAnchor="middle" fontSize="10" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            CNT / Graphene Channel
          </text>
          <text x="182" y="208" textAnchor="middle" fontSize="11" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Zero Scattering → Higher Speed, Low Resistance
          </text>
          <text x="182" y="226" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            CNT-FETs, Nanowire FETs, Quantum Dot QLEDs
          </text>

          {/* Right panel */}
          <text x="538" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Single-Electron Transistor (SET)
          </text>
          <text x="538" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Coulomb blockade controls 1 e⁻ at a time
          </text>
          <text x="413" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            S
          </text>
          <text x="663" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            D
          </text>
          <text x="538" y="129" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            e⁻ Island
          </text>
          <text x="538" y="189" textAnchor="middle" fontSize="11" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Gate (Vg)
          </text>
          <text x="538" y="222" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={SKETCH_COLORS.vermillion}>
            Tunnel Barriers + Quantized Energy Levels
          </text>
          <text x="538" y="238" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Ultra-low-power circuits &amp; quantum computing
          </text>
        </g>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 6. NanomedicineDeliverySketch                                              */
/* -------------------------------------------------------------------------- */

const NANOMEDICINE_BRUSH_PATHS: BrushPathItem[] = [
  // Sumi brush wavy tumor cell membrane
  {
    d: createBrushPath(
      [
        [332, 198, 0.35],
        [395, 190, 0.75],
        [465, 202, 0.8],
        [540, 192, 0.8],
        [615, 202, 0.75],
        [684, 194, 0.35],
      ],
      { size: 4.8 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.85,
  },
  // Vermillion brush EPR extravasation trajectory through leaky vessel gap
  {
    d: createBrushPath(
      [
        [372, 100, 0.3],
        [435, 102, 0.7],
        [476, 124, 0.85],
        [522, 148, 0.75],
        [570, 158, 0.35],
      ],
      { size: 4.0 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.82,
  },
  // Vermillion brush ligand strokes on docked nanocarrier
  {
    d: createBrushPath(
      [
        [594, 174, 0.45],
        [594, 185, 0.85],
        [594, 192, 0.35],
      ],
      { size: 4.4 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.95,
  },
  // Sumi brush accent ring on liposome bilayer
  {
    d: createBrushPath(
      [
        [62, 114, 0.25],
        [92, 98, 0.7],
        [122, 114, 0.65],
        [126, 140, 0.25],
      ],
      { size: 3.5 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.7,
  },
];

function drawNanomedicineDelivery(ctx: SketchDrawContext) {
  const panelStyle = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.1,
    fill: SKETCH_COLORS.paper,
    fillStyle: "solid",
    roughness: 1.1,
  });

  const panels = [
    ctx.gen.rectangle(16, 14, 276, 252, panelStyle),
    ctx.gen.rectangle(312, 14, 392, 252, panelStyle),
  ];

  // Left: Liposome + Dendrimer/AuNP
  const carriers = [
    // Liposome bilayer
    ctx.gen.circle(92, 132, 66, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.circle(92, 132, 40, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    ctx.gen.circle(84, 126, 6, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(99, 136, 6, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(92, 142, 5, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    // AuNP / Dendrimer core + branches
    ctx.gen.circle(218, 132, 42, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "hachure", hachureGap: 6 })),
    ctx.gen.line(218, 111, 218, 96, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 })),
    ctx.gen.line(239, 132, 254, 132, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 })),
    ctx.gen.line(197, 132, 182, 132, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 })),
    ctx.gen.line(218, 153, 218, 168, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 1.6 })),
  ];

  // Right: Leaky blood vessel (Passive EPR) + Overexpressed tumor receptors (Active targeting)
  const targeting = [
    // Top vessel wall
    ctx.gen.line(332, 84, 684, 84, ctx.defaults({ strokeWidth: 2 })),
    // Bottom vessel wall with leaky EPR gap (448..504)
    ctx.gen.line(332, 116, 448, 116, ctx.defaults({ strokeWidth: 2 })),
    ctx.gen.line(504, 116, 684, 116, ctx.defaults({ strokeWidth: 2 })),
    // Extravasating nanocarrier (EPR)
    ctx.gen.circle(476, 136, 22, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    // Docked active-targeting nanocarrier
    ctx.gen.circle(594, 156, 30, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    ctx.gen.circle(594, 156, 10, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    // Y-shaped tumor cell receptors
    ctx.gen.line(594, 186, 594, 198, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 2 })),
    ctx.gen.line(586, 179, 594, 186, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 2 })),
    ctx.gen.line(602, 179, 594, 186, ctx.defaults({ stroke: SKETCH_COLORS.vermillion, strokeWidth: 2 })),
    ctx.gen.line(396, 182, 396, 192, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.6 })),
    ctx.gen.line(390, 176, 396, 182, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.6 })),
    ctx.gen.line(402, 176, 396, 182, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.6 })),
    ctx.gen.line(652, 184, 652, 196, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.6 })),
    ctx.gen.line(646, 178, 652, 184, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.6 })),
    ctx.gen.line(658, 178, 652, 184, ctx.defaults({ stroke: SKETCH_COLORS.sumiMuted, strokeWidth: 1.6 })),
  ];

  return [...panels, ...carriers, ...targeting];
}

export function NanomedicineDeliverySketch() {
  return (
    <SketchFigure
      title="Nanocarrier Drug Delivery: Passive (EPR) & Active Targeting"
      caption="Liposomes, dendrimers, and AuNPs accumulate via leaky tumor vessels and bind overexpressed receptors"
      width={720}
      height={280}
      seed={606}
      draw={drawNanomedicineDelivery}
      brushPaths={NANOMEDICINE_BRUSH_PATHS}
      labels={
        <g fontFamily="inherit">
          {/* Left panel */}
          <text x="154" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            Nanocarriers (1–100 nm)
          </text>
          <text x="154" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Encapsulate &amp; protect therapeutic payload
          </text>
          <text x="92" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Liposome
          </text>
          <text x="218" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Dendrimer / AuNP
          </text>
          <text x="154" y="226" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={SKETCH_COLORS.vermillion}>
            Example: Doxil (liposomal doxorubicin)
          </text>
          <text x="154" y="244" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Carries hydrophilic &amp; hydrophobic drugs
          </text>

          {/* Right panel */}
          <text x="508" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Passive (EPR) + Active Targeting
          </text>
          <text x="508" y="55" textAnchor="middle" fontSize="10.5" fill={SKETCH_COLORS.sumiMuted}>
            Leaky tumor vasculature + surface ligand–receptor binding
          </text>
          <text x="380" y="76" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            Blood Vessel
          </text>
          <text x="476" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            Leaky Gap (EPR)
          </text>
          <text x="594" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            Ligand–Receptor
          </text>
          <text x="508" y="222" textAnchor="middle" fontSize="11" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            Tumor Cell Membrane (Overexpressed Receptors)
          </text>
          <text x="508" y="242" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Targeted release minimizes healthy-tissue side effects
          </text>
        </g>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 7. NanosensorTransductionSketch                                            */
/* -------------------------------------------------------------------------- */

const NANOSENSOR_BRUSH_PATHS: BrushPathItem[] = [
  // Sumi brush analyte binding flow into recognition layer
  {
    d: createBrushPath(
      [
        [152, 126, 0.3],
        [182, 114, 0.7],
        [214, 126, 0.45],
      ],
      { size: 3.6 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.78,
  },
  // Vermillion brush sharp electrical/optical transducer response peak
  {
    d: createBrushPath(
      [
        [398, 152, 0.3],
        [424, 150, 0.65],
        [446, 98, 0.9],
        [470, 148, 0.75],
        [506, 148, 0.3],
      ],
      { size: 4.5 }
    ),
    fill: SKETCH_COLORS.vermillion,
    opacity: 0.92,
  },
  // Sumi brush real-time IoT/AI readout trace on monitor
  {
    d: createBrushPath(
      [
        [578, 134, 0.3],
        [598, 122, 0.7],
        [618, 138, 0.75],
        [638, 112, 0.85],
        [658, 130, 0.7],
        [678, 124, 0.3],
      ],
      { size: 3.4 }
    ),
    fill: SKETCH_COLORS.sumi,
    opacity: 0.85,
  },
];

function drawNanosensorTransduction(ctx: SketchDrawContext) {
  const panelStyle = ctx.defaults({
    stroke: SKETCH_COLORS.sumiMuted,
    strokeWidth: 1.1,
    fill: SKETCH_COLORS.paper,
    fillStyle: "solid",
    roughness: 1.1,
  });

  const panels = [
    ctx.gen.rectangle(16, 14, 150, 234, panelStyle),
    ctx.gen.rectangle(194, 14, 154, 234, panelStyle),
    ctx.gen.rectangle(376, 14, 154, 234, panelStyle),
    ctx.gen.rectangle(558, 14, 146, 234, panelStyle),
  ];

  const arrows = [
    ...drawArrow(ctx, 169, 126, 191, 126, SKETCH_COLORS.vermillion),
    ...drawArrow(ctx, 351, 126, 373, 126, SKETCH_COLORS.vermillion),
    ...drawArrow(ctx, 533, 126, 555, 126, SKETCH_COLORS.vermillion),
  ];

  // Stage 1: Target analytes
  const analytes = [
    ctx.gen.circle(64, 108, 22, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
    ctx.gen.circle(114, 118, 18, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid" })),
    ctx.gen.polygon(
      [
        [72, 144],
        [92, 134],
        [110, 148],
        [98, 166],
        [76, 164],
      ],
      ctx.vermillion({ fillStyle: "hachure", hachureGap: 6 })
    ),
  ];

  // Stage 2: Recognition layer (CNT / Graphene / AuNP)
  const recognition = [
    ctx.gen.polygon(
      [
        [214, 144],
        [240, 102],
        [328, 102],
        [302, 144],
      ],
      ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "hachure", hachureGap: 8 })
    ),
    ctx.gen.circle(254, 124, 12, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(288, 116, 10, ctx.vermillion({ fill: SKETCH_COLORS.vermillion, fillStyle: "solid" })),
    ctx.gen.circle(276, 134, 10, ctx.vermillion({ fill: SKETCH_COLORS.vermillionSoft, fillStyle: "solid" })),
  ];

  // Stage 3: Electrical / Optical transducer axes
  const transducer = [
    ctx.gen.line(396, 92, 396, 162, ctx.defaults({ strokeWidth: 1.6 })),
    ctx.gen.line(396, 162, 512, 162, ctx.defaults({ strokeWidth: 1.6 })),
  ];

  // Stage 4: IoT / AI readout monitor
  const readout = [
    ctx.gen.rectangle(574, 92, 114, 68, ctx.defaults({ fill: SKETCH_COLORS.cream, fillStyle: "solid", strokeWidth: 1.6 })),
    ctx.gen.line(631, 160, 631, 174, ctx.defaults({ strokeWidth: 1.8 })),
    ctx.gen.line(608, 174, 654, 174, ctx.defaults({ strokeWidth: 1.8 })),
  ];

  return [...panels, ...arrows, ...analytes, ...recognition, ...transducer, ...readout];
}

export function NanosensorTransductionSketch() {
  return (
    <SketchFigure
      title="Nanosensor Signal Transduction Pipeline"
      caption="Target analyte binding on CNT/graphene/AuNP layers converted into electrical/optical signals for IoT/AI readout"
      width={720}
      height={265}
      seed={707}
      draw={drawNanosensorTransduction}
      brushPaths={NANOSENSOR_BRUSH_PATHS}
      labels={
        <g fontFamily="inherit">
          {/* Stage 1 */}
          <text x="91" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            1. Target Analyte
          </text>
          <text x="91" y="55" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Chemical / Bio / Physical
          </text>
          <text x="91" y="204" textAnchor="middle" fontSize="11" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            CO₂, Glucose, DNA
          </text>
          <text x="91" y="222" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Strain, temp, antigens
          </text>

          {/* Stage 2 */}
          <text x="271" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            2. Recognition
          </text>
          <text x="271" y="55" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            High surface-area layer
          </text>
          <text x="271" y="204" textAnchor="middle" fontSize="11" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            CNT / Graphene / AuNP
          </text>
          <text x="271" y="222" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            ZnO / TiO₂ nanostructures
          </text>

          {/* Stage 3 */}
          <text x="453" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.vermillion}>
            3. Transducer
          </text>
          <text x="453" y="55" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Signal conversion
          </text>
          <text x="453" y="204" textAnchor="middle" fontSize="11" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            Electrical / Optical
          </text>
          <text x="453" y="222" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            ΔR, ΔI, or SPR color shift
          </text>

          {/* Stage 4 */}
          <text x="631" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill={SKETCH_COLORS.sumi}>
            4. IoT / AI Readout
          </text>
          <text x="631" y="55" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Real-time analytics
          </text>
          <text x="631" y="204" textAnchor="middle" fontSize="11" fontWeight="600" fill={SKETCH_COLORS.sumi}>
            Wearables &amp; Diagnostics
          </text>
          <text x="631" y="222" textAnchor="middle" fontSize="10" fill={SKETCH_COLORS.sumiMuted}>
            Rapid point-of-care alert
          </text>
        </g>
      }
    />
  );
}

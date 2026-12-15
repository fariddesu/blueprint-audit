/**
 * BLUEPRINT AUDIT — Additional architectural cutaway renderers:
 *   - Plate 1/4: Civic Train Hall (6 revisions: 2 STR, 2 FIX, 2 DET)
 *   - Plate 3/4: Windmill Roastery (8 revisions: 3 STR, 2 FIX, 3 DET)
 */

import { PALETTE, STAGE_X, STAGE_W } from './config.js';

export const EXTRA_SCENES = {
  'civic-train-hall': {
    structure(pen, isRev) {
      // Concourse terrazzo floor & track bed
      pen.rect(STAGE_X, 292, STAGE_W, 36, '#DBD0B8', PALETTE.ink, 1.5);
      pen.rect(58, 282, 504, 12, PALETTE.stoneWall, PALETTE.ink, 1.6);

      // Grand iron-and-limestone train shed facade
      pen.rect(72, 118, 476, 164, PALETTE.creamWall, PALETTE.ink, 2.0);
      pen.arch(72, 42, 476, 152, '#E9F2F5', PALETTE.ink, 2.0, 0.08);

      // Interior mezzanine slab & concourse piers
      pen.rect(72, 184, 476, 10, PALETTE.stoneWall, PALETTE.ink, 1.6);
      pen.rect(210, 184, 14, 98, PALETTE.stoneWall, PALETTE.ink, 1.5);
      pen.rect(396, 184, 14, 98, PALETTE.stoneWall, PALETTE.ink, 1.5);

      // Vaulted iron truss ribs
      for (const rx of [146, 228, 310, 392, 474]) {
        pen.line(rx, 54, rx, 184, PALETTE.ink, 1.2);
      }

      // REVISION cth-1 (STRUCTURE, x:145, y:76): Left roof skylight dormer present vs solid roof sheet
      if (!isRev) {
        pen.archWindow(125, 58, 40, 42, '#C8E6EE', true);
      } else {
        pen.rect(125, 64, 40, 34, PALETTE.terracotta, PALETTE.ink, 1.5);
        pen.line(125, 76, 165, 76, PALETTE.ink, 1.0);
        pen.line(125, 88, 165, 88, PALETTE.ink, 1.0);
      }
      // Matching right skylight control
      pen.archWindow(454, 58, 40, 42, '#C8E6EE', true);

      // Left concourse ticket window arch (control)
      pen.archWindow(94, 206, 42, 62, PALETTE.glass, true);

      // Central train portal arch
      pen.arch(250, 198, 120, 84, '#DDE9ED', PALETTE.ink, 1.8);

      // REVISION cth-2 (STRUCTURE, x:458, y:244): East platform arch open glass vs bricked masonry
      if (!isRev) {
        pen.archWindow(432, 204, 52, 78, PALETTE.glass, true);
      } else {
        pen.arch(432, 204, 52, 78, PALETTE.terracottaLight, PALETTE.ink, 1.7);
        for (let by = 222; by < 280; by += 10) {
          pen.line(434, by, 482, by, PALETTE.ink, 1.0);
        }
      }
    },

    fixtures(pen, isRev) {
      // REVISION cth-3 (FIXTURES, x:308, y:92): Grand concourse clock hands & rim color
      pen.rect(282, 68, 52, 48, PALETTE.stoneWall, PALETTE.ink, 1.6);
      if (!isRev) {
        pen.clockFace(308, 92, 20, PALETTE.ochre, 290, 70);
      } else {
        pen.clockFace(308, 92, 20, PALETTE.coral, 145, 315);
      }

      // REVISION cth-4 (FIXTURES, x:158, y:204): Split-flap departure board cobalt vs coral header
      pen.rect(134, 196, 56, 38, isRev ? PALETTE.coral : PALETTE.ink, PALETTE.ink, 1.6);
      pen.rect(138, 202, 48, 6, PALETTE.ochre, PALETTE.ink, 0.9);
      for (let row = 0; row < 3; row++) {
        pen.rect(139, 212 + row * 7, 30, 4, '#FFFDF7', null, 0);
        pen.rect(173, 212 + row * 7, 12, 4, PALETTE.mint, null, 0);
      }

      // Sleek vintage cream-and-cobalt locomotive nose inside central arch
      pen.roundRect(268, 224, 84, 58, 12, PALETTE.cobalt, PALETTE.ink, 1.7);
      pen.rect(278, 234, 64, 20, PALETTE.glass, PALETTE.ink, 1.3);
      pen.rect(268, 260, 84, 10, PALETTE.ochre, PALETTE.ink, 1.2);
      pen.circle(310, 265, 6, '#FFF2B2', PALETTE.ink, 1.2);

      // Concourse pendant lamps (controls)
      pen.pendantLamp(178, 118, 16, 22, 10, PALETTE.ochre, false);
      pen.pendantLamp(438, 118, 16, 22, 10, PALETTE.ochre, false);

      // Waiting bench on platform
      pen.rect(500, 258, 38, 24, PALETTE.wood, PALETTE.ink, 1.4);
    },

    details(pen, isRev) {
      // REVISION cth-5 (DETAILS, x:256, y:278): Red leather steamer trunk on platform (missing on Revision)
      if (!isRev) {
        pen.roundRect(236, 260, 38, 22, 3, PALETTE.coral, PALETTE.ink, 1.5);
        pen.line(244, 260, 244, 282, PALETTE.ochre, 2.2);
        pen.line(266, 260, 266, 282, PALETTE.ochre, 2.2);
        pen.rect(251, 256, 8, 4, PALETTE.woodDark, PALETTE.ink, 1.1);
      } else {
        // Small yellow parcel box instead
        pen.rect(246, 272, 16, 10, PALETTE.sandWall, PALETTE.ink, 1.2);
      }

      // REVISION cth-6 (DETAILS, x:478, y:156): Mezzanine departure signal flag (sage green vs bright coral)
      pen.line(478, 184, 478, 138, PALETTE.ink, 1.8);
      pen.poly(
        [
          [478, 140],
          [506, 148],
          [478, 158],
        ],
        isRev ? PALETTE.coral : PALETTE.sage,
        PALETTE.ink,
        1.5,
      );
      pen.circle(478, 138, 3, PALETTE.ochre, PALETTE.ink, 1.1);

      // Control details: potted bay trees, newsstand stack, roof birds
      pen.pottedPlant(64, 292, 18, 15, PALETTE.sage, false);
      pen.pottedPlant(556, 292, 18, 15, PALETTE.sage, false);
      pen.rect(182, 268, 22, 14, PALETTE.woodLight, PALETTE.ink, 1.2);
      pen.rect(185, 262, 16, 6, PALETTE.creamWall, PALETTE.ink, 1.0);
    },
  },

  'windmill-roastery': {
    structure(pen, isRev) {
      // Cobble courtyard & masonry plinth
      pen.rect(STAGE_X, 294, STAGE_W, 34, '#DCD2BA', PALETTE.ink, 1.5);
      pen.rect(58, 284, 504, 12, PALETTE.stoneWall, PALETTE.ink, 1.6);

      // Left tapered windmill tower cutaway
      pen.poly([[118, 92], [234, 92], [254, 284], [98, 284]], PALETTE.creamWall, PALETTE.ink, 2.0);
      pen.arch(116, 56, 120, 44, PALETTE.cobalt, PALETTE.ink, 1.8);

      // Right two-story brick roastery wing
      pen.rect(250, 124, 284, 160, '#F7EFE0', PALETTE.ink, 2.0);
      pen.tiledRoof(244, 84, 298, 42, 22, PALETTE.terracotta);

      // Interior floors & partition walls
      pen.rect(108, 194, 426, 9, PALETTE.stoneWall, PALETTE.ink, 1.6);
      pen.rect(368, 124, 9, 160, PALETTE.stoneWall, PALETTE.ink, 1.5);

      // Windmill wooden sail cross centered at (176, 86)
      const cx = 176;
      const cy = 86;
      const angles = [-0.62, 0.95, 2.52, 4.09];
      for (let i = 0; i < angles.length; i++) {
        const a = angles[i];
        const len = 54;
        const ex = cx + Math.cos(a) * len;
        const ey = cy + Math.sin(a) * len;
        pen.line(cx, cy, ex, ey, PALETTE.woodDark, 2.6);
        const px = -Math.sin(a) * 10;
        const py = Math.cos(a) * 10;
        // REVISION wr-1 (STRUCTURE, x:170, y:74): Top-left sail lattice missing on Revision
        if (!(isRev && i === 3)) {
          pen.poly(
            [
              [cx + Math.cos(a) * 14, cy + Math.sin(a) * 14],
              [ex, ey],
              [ex + px, ey + py],
              [cx + Math.cos(a) * 14 + px, cy + Math.sin(a) * 14 + py],
            ],
            '#FFF9EB',
            PALETTE.ink,
            1.2,
          );
        }
      }
      pen.circle(cx, cy, 8, PALETTE.ochre, PALETTE.ink, 1.6);

      // REVISION wr-2 (STRUCTURE, x:454, y:112): Roasting chimney brass cowl cap present vs removed
      pen.rect(442, 54, 24, 44, PALETTE.terracottaLight, PALETTE.ink, 1.6);
      if (!isRev) {
        pen.poly([[434, 56], [454, 40], [474, 56]], PALETTE.cobalt, PALETTE.ink, 1.6);
        pen.rect(446, 56, 16, 6, PALETTE.ochre, PALETTE.ink, 1.2);
      }

      // REVISION wr-3 (STRUCTURE, x:126, y:238): Cellar round porthole window vs square shuttered casement
      if (!isRev) {
        pen.circle(134, 240, 18, PALETTE.glass, PALETTE.ink, 1.7);
        pen.line(116, 240, 152, 240, PALETTE.ink, 1.2);
        pen.line(134, 222, 134, 258, PALETTE.ink, 1.2);
      } else {
        pen.rect(118, 224, 32, 32, PALETTE.ochre, PALETTE.ink, 1.7);
        pen.line(134, 224, 134, 256, PALETTE.ink, 1.2);
      }

      // Upper roastery windows (controls)
      pen.archWindow(156, 126, 36, 52, PALETTE.glass, true);
      pen.archWindow(486, 134, 34, 48, PALETTE.glass, true);
    },

    fixtures(pen, isRev) {
      // REVISION wr-4 (FIXTURES, x:308, y:162): Copper roasting bean hopper & coral/cyan control wheel
      pen.poly([[282, 134], [334, 134], [322, 174], [294, 174]], PALETTE.terracotta, PALETTE.ink, 1.7);
      pen.rect(298, 174, 20, 20, PALETTE.ochre, PALETTE.ink, 1.4);
      if (!isRev) {
        pen.circle(324, 160, 10, PALETTE.coral, PALETTE.ink, 1.6);
        pen.line(316, 160, 332, 160, '#FFFDF7', 1.5);
      } else {
        pen.circle(292, 160, 10, PALETTE.cyan, PALETTE.ink, 1.6);
        pen.line(284, 160, 300, 160, '#FFFDF7', 1.5);
      }

      // REVISION wr-5 (FIXTURES, x:432, y:258): Espresso bar striped awning (coral/cream vs sage/ochre)
      const stripes = 6;
      const awX = 386;
      const awW = 92;
      const sw = awW / stripes;
      for (let s = 0; s < stripes; s++) {
        const col = isRev
          ? s % 2 === 0 ? PALETTE.sage : PALETTE.ochre
          : s % 2 === 0 ? PALETTE.coral : '#FFFDF7';
        pen.rect(awX + s * sw, 212, sw, 20, col, PALETTE.ink, 1.2);
      }
      // Espresso counter & machine
      pen.rect(388, 254, 88, 30, PALETTE.wood, PALETTE.ink, 1.6);
      pen.rect(404, 238, 34, 16, PALETTE.stoneWall, PALETTE.ink, 1.4);
      pen.circle(421, 246, 4, PALETTE.ochre, PALETTE.ink, 1.0);

      // Upper loft storage shelves & pendant lamps (controls)
      pen.bookshelf(390, 132, 54, 58, 3, [PALETTE.woodLight, PALETTE.ochre, PALETTE.terracottaLight]);
      pen.pendantLamp(460, 124, 14, 22, 11, PALETTE.ochre, false);
      pen.pendantLamp(196, 194, 14, 22, 11, PALETTE.coral, false);
    },

    details(pen, isRev) {
      // REVISION wr-6 (DETAILS, x:244, y:276): Burlap coffee sacks with crimson star vs cobalt diamond emblem
      pen.roundRect(224, 256, 38, 28, 7, '#D8BE8F', PALETTE.ink, 1.5);
      pen.roundRect(262, 264, 30, 20, 6, '#CEB17E', PALETTE.ink, 1.4);
      if (!isRev) {
        pen.circle(243, 270, 7, PALETTE.coral, PALETTE.ink, 1.2);
      } else {
        pen.poly([[243, 262], [251, 270], [243, 278], [235, 270]], PALETTE.cobalt, PALETTE.ink, 1.2);
      }

      // REVISION wr-7 (DETAILS, x:368, y:102): Roastery rooftop pigeon perched on ridge (missing on Revision)
      if (!isRev) {
        pen.circle(368, 76, 6.5, PALETTE.slateBlue, PALETTE.ink, 1.3);
        pen.circle(374, 71, 4.2, PALETTE.cobalt, PALETTE.ink, 1.2);
        pen.poly([[378, 70], [385, 72], [378, 74]], PALETTE.ochre, PALETTE.ink, 1.0);
        pen.poly([[362, 78], [352, 83], [364, 82]], PALETTE.cobalt, PALETTE.ink, 1.1);
      }

      // REVISION wr-8 (DETAILS, x:526, y:268): Terrace flower box blooms (coral tulips vs golden marigolds)
      pen.rect(504, 270, 44, 14, PALETTE.wood, PALETTE.ink, 1.4);
      const bloomCol = isRev ? PALETTE.ochre : PALETTE.coral;
      for (const bx of [512, 524, 536]) {
        pen.line(bx, 270, bx, 256, PALETTE.sageDark, 1.6);
        pen.circle(bx, 254, 5.5, bloomCol, PALETTE.ink, 1.1);
      }

      // Control details
      pen.pottedPlant(72, 294, 18, 15, PALETTE.sage, false);
      pen.pottedPlant(562, 294, 18, 15, PALETTE.sage, false);
      pen.rect(180, 268, 30, 16, PALETTE.woodLight, PALETTE.ink, 1.2);
    },
  },
};

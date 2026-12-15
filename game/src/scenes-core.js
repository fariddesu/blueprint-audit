/**
 * BLUEPRINT AUDIT — Core hero architectural cutaway renderers:
 *   - Plate 2/4: Courtyard Library (8 revisions: 2 STR, 3 FIX, 3 DET)
 *   - Plate 4/4: Botanical Pavilion (10 revisions: 3 STR, 3 FIX, 4 DET)
 *
 * Each scene renders cleanly in 3 independent semantic passes:
 *   drawStructure(pen, isRev), drawFixtures(pen, isRev), drawDetails(pen, isRev)
 */

import { PALETTE, STAGE_X, STAGE_W } from './config.js';

const BOOK_COLORS = [
  PALETTE.coral,
  PALETTE.cobalt,
  PALETTE.ochre,
  PALETTE.sage,
  PALETTE.terracotta,
  '#6E507B',
];

export const CORE_SCENES = {
  'courtyard-library': {
    structure(pen, isRev) {
      // Ground terrace & stone plinth
      pen.rect(STAGE_X, 294, STAGE_W, 34, '#DFD4BC', PALETTE.ink, 1.5);
      pen.rect(58, 284, 504, 12, PALETTE.stoneWall, PALETTE.ink, 1.6);

      // Exterior side stone walls & main cutaway box
      pen.rect(72, 108, 476, 176, PALETTE.creamWall, PALETTE.ink, 2.0);

      // Second-floor & first-floor room fills
      pen.rect(78, 114, 152, 80, '#FBF5E8', null, 0);
      pen.rect(236, 114, 148, 80, '#F3EBD8', null, 0);
      pen.rect(390, 114, 152, 80, '#FBF5E8', null, 0);

      pen.rect(78, 202, 152, 80, '#F5ECDA', null, 0);
      pen.rect(236, 202, 148, 80, '#FAF4E6', null, 0);
      pen.rect(390, 202, 152, 80, '#F4ECDA', null, 0);

      // Structural floor slabs & partition columns
      pen.rect(72, 194, 476, 9, PALETTE.stoneWall, PALETTE.ink, 1.6);
      pen.rect(229, 108, 8, 176, PALETTE.stoneWall, PALETTE.ink, 1.5);
      pen.rect(383, 108, 8, 176, PALETTE.stoneWall, PALETTE.ink, 1.5);

      // Central atrium arch opening on upper floor
      pen.arch(250, 122, 120, 72, '#E9F2F4', PALETTE.ink, 1.6, 0.08);
      pen.line(250, 158, 370, 158, PALETTE.ink, 1.0);
      pen.line(288, 126, 288, 194, PALETTE.ink, 1.0);
      pen.line(332, 126, 332, 194, PALETTE.ink, 1.0);

      // Pitched terracotta roof
      pen.tiledRoof(58, 62, 504, 48, 34, PALETTE.terracotta);
      pen.rect(64, 106, 492, 6, PALETTE.stoneWall, PALETTE.ink, 1.4);

      // Central rooftop cupola lantern tower
      pen.rect(276, 52, 68, 42, PALETTE.creamWall, PALETTE.ink, 1.7);
      pen.poly([[270, 54], [310, 32], [350, 54]], PALETTE.cobalt, PALETTE.ink, 1.7);
      pen.archWindow(285, 58, 18, 28, PALETTE.glass, false);
      pen.archWindow(317, 58, 18, 28, PALETTE.glass, false);

      // East roof dormer (matching structural pair on right roof)
      pen.rect(456, 66, 36, 32, PALETTE.creamWall, PALETTE.ink, 1.5);
      pen.poly([[451, 68], [474, 52], [497, 68]], PALETTE.cobalt, PALETTE.ink, 1.5);
      pen.archWindow(463, 72, 22, 22, PALETTE.glass, true);

      // REVISION cl-1 (STRUCTURE, x:144, y:80): West roof dormer present on Master, removed on Revision
      if (!isRev) {
        pen.rect(126, 66, 36, 32, PALETTE.creamWall, PALETTE.ink, 1.5);
        pen.poly([[121, 68], [144, 52], [167, 68]], PALETTE.cobalt, PALETTE.ink, 1.5);
        pen.archWindow(133, 72, 22, 22, PALETTE.glass, true);
      } else {
        // Unbroken roof tiles + subtle vent louver where dormer stood
        pen.rect(134, 82, 20, 8, PALETTE.terracottaLight, PALETTE.ink, 1.2);
      }

      // Upper wing tall windows
      pen.archWindow(94, 126, 32, 52, PALETTE.glass, true);
      pen.archWindow(498, 126, 32, 52, PALETTE.glass, true);

      // Ground-floor left archway window
      pen.archWindow(86, 214, 30, 52, PALETTE.glass, true);

      // Ground-floor central twin entry portal
      pen.arch(278, 214, 64, 70, '#DCEAEF', PALETTE.ink, 1.6);
      pen.line(310, 214, 310, 284, PALETTE.ink, 1.4);

      // REVISION cl-7 (STRUCTURE, x:482, y:258): Garden wing arch window open glass vs wood-shuttered
      if (!isRev) {
        pen.archWindow(464, 218, 36, 56, PALETTE.glass, true);
      } else {
        pen.arch(464, 218, 36, 56, PALETTE.woodLight, PALETTE.ink, 1.6);
        for (let sy = 230; sy <= 268; sy += 6) {
          pen.line(466, sy, 498, sy, PALETTE.ink, 1.1);
        }
        pen.rect(462, 272, 40, 4, PALETTE.stoneWall, PALETTE.ink, 1.2);
      }

      // Spiral staircase framing on left-mid wall
      pen.rect(206, 198, 22, 86, '#EDE1C8', PALETTE.ink, 1.2);
      for (let st = 0; st < 7; st++) {
        pen.rect(208, 208 + st * 11, 18, 4, PALETTE.woodLight, PALETTE.ink, 1.0);
      }
    },

    fixtures(pen, isRev) {
      // Upper-left built-in tall folio bookcase
      pen.bookshelf(134, 122, 56, 70, 4, BOOK_COLORS);

      // Upper-right built-in archival cabinet & study table
      pen.bookshelf(398, 122, 54, 70, 4, [...BOOK_COLORS].reverse());
      pen.rect(456, 170, 42, 6, PALETTE.wood, PALETTE.ink, 1.4);
      pen.line(462, 176, 462, 194, PALETTE.ink, 2.0);
      pen.line(492, 176, 492, 194, PALETTE.ink, 2.0);

      // REVISION cl-2 (FIXTURES, x:310, y:112): Atrium wall clock rim color & hand angle
      if (!isRev) {
        pen.clockFace(310, 112, 16, PALETTE.ochre, 300, 60);
      } else {
        pen.clockFace(310, 112, 16, PALETTE.cobalt, 115, 265);
      }

      // REVISION cl-3 (FIXTURES, x:470, y:144): East alcove hanging reading lamp shade color & shape
      if (!isRev) {
        pen.pendantLamp(470, 114, 18, 28, 14, PALETTE.coral, false);
      } else {
        pen.pendantLamp(470, 114, 18, 28, 16, PALETTE.cyan, true);
      }

      // Left alcove pendant lamp (matching control)
      pen.pendantLamp(164, 114, 14, 22, 11, PALETTE.ochre, false);

      // Ground-floor left reading armchair & side lamp
      pen.roundRect(156, 254, 38, 28, 5, PALETTE.cobalt, PALETTE.ink, 1.5);
      pen.roundRect(152, 268, 46, 14, 4, PALETTE.slateBlue, PALETTE.ink, 1.4);
      pen.rect(158, 282, 5, 4, PALETTE.woodDark, PALETTE.ink, 1.0);
      pen.rect(187, 282, 5, 4, PALETTE.woodDark, PALETTE.ink, 1.0);

      // Ground-floor central librarian's counter desk
      pen.rect(256, 258, 108, 26, PALETTE.wood, PALETTE.ink, 1.7);
      pen.rect(252, 253, 116, 6, PALETTE.woodLight, PALETTE.ink, 1.5);
      pen.rect(268, 264, 36, 14, '#7E4E2E', PALETTE.ink, 1.0);
      pen.rect(316, 264, 36, 14, '#7E4E2E', PALETTE.ink, 1.0);

      // REVISION cl-5 (FIXTURES, x:310, y:256): Brass globe vs Emerald banker's lamp on librarian desk
      if (!isRev) {
        // Large brass terrestrial globe
        pen.circle(310, 236, 13, PALETTE.mint, PALETTE.ink, 1.6);
        pen.line(299, 236, 321, 236, PALETTE.ink, 1.0);
        pen.line(310, 223, 310, 249, PALETTE.ink, 1.0);
        pen.line(310, 249, 310, 253, PALETTE.ochreDark, 2.2);
        pen.rect(300, 250, 20, 4, PALETTE.ochre, PALETTE.ink, 1.2);
      } else {
        // Emerald green banker's desk lamp
        pen.rect(300, 249, 20, 5, PALETTE.ochre, PALETTE.ink, 1.3);
        pen.line(310, 249, 310, 236, PALETTE.ochreDark, 2.4);
        pen.poly(
          [
            [295, 236],
            [325, 236],
            [321, 224],
            [299, 224],
          ],
          PALETTE.sage,
          PALETTE.ink,
          1.6,
        );
        pen.circle(310, 238, 3, '#FFF0A8', PALETTE.ink, 0.9);
      }

      // Ground-floor right reading bench & card-catalog chest
      pen.rect(402, 244, 48, 40, PALETTE.woodLight, PALETTE.ink, 1.5);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          pen.rect(406 + c * 14, 248 + r * 11, 11, 8, PALETTE.creamWall, PALETTE.ink, 0.9);
        }
      }
      pen.rect(510, 266, 28, 18, PALETTE.wood, PALETTE.ink, 1.4);
    },

    details(pen, isRev) {
      // REVISION cl-6 (DETAILS, x:310, y:40): Cupola spire weathervane pennant color (crimson vs bright ochre)
      pen.line(310, 32, 310, 18, PALETTE.ink, 1.7);
      pen.circle(310, 19, 2.4, PALETTE.ochre, PALETTE.ink, 1.0);
      if (!isRev) {
        pen.poly(
          [
            [310, 21],
            [334, 25],
            [327, 29],
            [334, 33],
            [310, 34],
          ],
          PALETTE.coral,
          PALETTE.ink,
          1.4,
        );
      } else {
        pen.poly(
          [
            [310, 21],
            [334, 25],
            [327, 29],
            [334, 33],
            [310, 34],
          ],
          PALETTE.ochre,
          PALETTE.ink,
          1.4,
        );
      }

      // REVISION cl-4 (DETAILS, x:132, y:266): Reading lounge potted fig tree vs empty terracotta saucer
      if (!isRev) {
        pen.pottedPlant(132, 283, 24, 18, PALETTE.sage, false);
      } else {
        pen.rect(120, 279, 24, 4, PALETTE.terracotta, PALETTE.ink, 1.3);
      }

      // REVISION cl-8 (DETAILS, x:196, y:162): Tall stacked folio tower on upper gallery table (coral/gold vs cobalt/sage)
      pen.rect(193, 174, 28, 20, PALETTE.woodLight, PALETTE.ink, 1.3);
      if (!isRev) {
        pen.rect(195, 166, 24, 7, PALETTE.coral, PALETTE.ink, 1.2);
        pen.rect(197, 159, 20, 7, PALETTE.ochre, PALETTE.ink, 1.2);
        pen.rect(199, 152, 16, 7, PALETTE.coral, PALETTE.ink, 1.2);
      } else {
        pen.rect(195, 166, 24, 7, PALETTE.cobalt, PALETTE.ink, 1.2);
        pen.rect(197, 159, 20, 7, PALETTE.sage, PALETTE.ink, 1.2);
        pen.rect(199, 152, 16, 7, PALETTE.cobalt, PALETTE.ink, 1.2);
      }

      // Control decorative details (identical on both plans for rich study)
      // Exterior cypress bushes
      pen.pottedPlant(52, 294, 18, 14, PALETTE.sage, false);
      pen.pottedPlant(568, 294, 18, 14, PALETTE.sage, false);

      // Framed botanical prints on upper atrium wall
      pen.rect(246, 134, 18, 22, '#FFFDF7', PALETTE.ink, 1.2);
      pen.circle(255, 145, 5, PALETTE.terracottaLight, PALETTE.ink, 0.9);
      pen.rect(356, 134, 18, 22, '#FFFDF7', PALETTE.ink, 1.2);
      pen.circle(365, 145, 5, PALETTE.sage, PALETTE.ink, 0.9);

      // Open manuscript on upper-right study desk
      pen.poly([[466, 170], [476, 166], [486, 170], [476, 172]], '#FFFDF7', PALETTE.ink, 1.1);

      // Hanging brass sign in courtyard entry
      pen.rect(290, 204, 40, 10, PALETTE.ochre, PALETTE.ink, 1.2);

      // Small perched swallow on left cornice
      pen.circle(80, 102, 4, PALETTE.cobalt, PALETTE.ink, 1.0);
      pen.poly([[76, 103], [69, 106], [76, 106]], PALETTE.cobalt, PALETTE.ink, 0.9);
    },
  },

  'botanical-pavilion': {
    structure(pen, isRev) {
      // Stone garden plaza & stepped terrace
      pen.rect(STAGE_X, 294, STAGE_W, 34, '#DDD3BC', PALETTE.ink, 1.5);
      pen.rect(54, 282, 512, 13, PALETTE.stoneWall, PALETTE.ink, 1.6);

      // Left & right glass conservatory wings
      pen.rect(74, 152, 158, 130, '#EAF5F6', PALETTE.ink, 1.9, 0.08);
      pen.rect(388, 152, 158, 130, '#EAF5F6', PALETTE.ink, 1.9, 0.08);

      // Wing pitched glass roofs
      pen.poly([[66, 154], [153, 106], [234, 154]], '#D4EAEF', PALETTE.ink, 1.8, 0.09);
      pen.poly([[386, 154], [467, 106], [554, 154]], '#D4EAEF', PALETTE.ink, 1.8, 0.09);

      // Central grand vaulted iron-and-glass dome
      pen.rect(232, 126, 156, 156, '#EFF8F9', PALETTE.ink, 2.0, 0.08);
      pen.arch(232, 58, 156, 86, '#D9EEF2', PALETTE.ink, 2.0, 0.09);

      // Dome radial glass ribs
      for (const rx of [266, 310, 354]) {
        pen.line(rx, 66, rx, 282, PALETTE.ink, 1.2);
      }
      pen.line(232, 132, 388, 132, PALETTE.ink, 1.5);
      pen.line(232, 198, 388, 198, PALETTE.ink, 1.4);

      // Left wing glass mullions
      for (const lx of [112, 152, 192]) {
        pen.line(lx, 152, lx, 282, PALETTE.ink, 1.1);
      }
      pen.line(74, 212, 232, 212, PALETTE.ink, 1.3);

      // Right wing glass mullions
      for (const rx of [428, 468, 508]) {
        pen.line(rx, 152, rx, 282, PALETTE.ink, 1.1);
      }
      pen.line(388, 212, 546, 212, PALETTE.ink, 1.3);

      // REVISION bp-1 (STRUCTURE, x:310, y:54): Central dome brass finial orb present vs missing
      pen.line(310, 58, 310, 38, PALETTE.ink, 2.0);
      if (!isRev) {
        pen.circle(310, 46, 9, PALETTE.ochre, PALETTE.ink, 1.6);
        pen.circle(310, 34, 4, PALETTE.coral, PALETTE.ink, 1.3);
      }

      // REVISION bp-6 (STRUCTURE, x:422, y:102): East clerestory skylight rib & arch fanlight
      if (!isRev) {
        pen.arch(404, 84, 38, 42, '#C7E4EC', PALETTE.ink, 1.6);
        pen.line(423, 84, 423, 126, PALETTE.ink, 1.3);
        pen.line(404, 108, 442, 108, PALETTE.ink, 1.3);
      } else {
        pen.poly([[404, 126], [423, 94], [442, 126]], '#F4EDE0', PALETTE.ink, 1.6);
      }

      // Matching west clerestory arch (control)
      pen.arch(178, 84, 38, 42, '#C7E4EC', PALETTE.ink, 1.6);
      pen.line(197, 84, 197, 126, PALETTE.ink, 1.3);

      // Low masonry plinth walls inside wings
      pen.rect(74, 246, 158, 36, PALETTE.sandWall, PALETTE.ink, 1.5);
      pen.rect(388, 246, 158, 36, PALETTE.sandWall, PALETTE.ink, 1.5);

      // REVISION bp-7 (STRUCTURE, x:184, y:256): Left terrace stone balustrade post missing on Revision
      pen.rect(144, 240, 82, 6, PALETTE.stoneWall, PALETTE.ink, 1.4);
      const posts = isRev ? [150, 168, 206, 220] : [150, 168, 186, 206, 220];
      for (const px of posts) {
        pen.rect(px - 4, 246, 8, 36, PALETTE.creamWall, PALETTE.ink, 1.3);
      }
      if (isRev) {
        // Visible wide gap + iron brace bar where center post was removed
        pen.line(174, 264, 200, 264, PALETTE.coral, 2.0);
      }
    },

    fixtures(pen, isRev) {
      // REVISION bp-2 (FIXTURES, x:156, y:176): West iron wall lantern (coral vs cobalt glass)
      pen.line(136, 166, 156, 166, PALETTE.ink, 2.0);
      pen.line(156, 166, 156, 174, PALETTE.ink, 1.6);
      pen.poly(
        [
          [147, 174],
          [165, 174],
          [162, 194],
          [150, 194],
        ],
        isRev ? PALETTE.cobalt : PALETTE.coral,
        PALETTE.ink,
        1.5,
      );
      pen.poly([[145, 174], [156, 166], [167, 174]], PALETTE.ink, PALETTE.ink, 1.2);

      // REVISION bp-3 (FIXTURES, x:310, y:258): Central octagonal fountain basin & upper bowl tier
      pen.poly(
        [
          [262, 282],
          [270, 258],
          [350, 258],
          [358, 282],
        ],
        PALETTE.stoneWall,
        PALETTE.ink,
        1.7,
      );
      pen.rect(270, 253, 80, 6, '#B8E0EB', PALETTE.ink, 1.3);
      pen.rect(304, 232, 12, 22, PALETTE.stoneWall, PALETTE.ink, 1.4);
      if (!isRev) {
        // Wide scalloped top bowl + dual water arcs
        pen.poly([[286, 232], [334, 232], [326, 242], [294, 242]], PALETTE.ochre, PALETTE.ink, 1.5);
        pen.line(310, 230, 294, 248, PALETTE.cyan, 1.8);
        pen.line(310, 230, 326, 248, PALETTE.cyan, 1.8);
      } else {
        // Tall bronze obelisk spout without bowl
        pen.poly([[302, 234], [310, 206], [318, 234]], PALETTE.sageDark, PALETTE.ink, 1.6);
      }

      // REVISION bp-8 (FIXTURES, x:446, y:192): Orchid specimen glass vitrine dome tinted ochre vs clear mint
      pen.rect(424, 212, 44, 34, PALETTE.wood, PALETTE.ink, 1.5);
      pen.arch(
        428,
        166,
        36,
        46,
        isRev ? '#F7D88B' : '#D9F2EC',
        PALETTE.ink,
        1.6,
      );
      pen.circle(446, 194, 8, isRev ? PALETTE.coral : PALETTE.sage, PALETTE.ink, 1.2);

      // Potting bench & misting pipe on left & right wings (controls)
      pen.rect(86, 212, 54, 34, PALETTE.woodLight, PALETTE.ink, 1.4);
      pen.line(76, 160, 228, 160, PALETTE.ochreDark, 2.0);
      pen.line(392, 160, 544, 160, PALETTE.ochreDark, 2.0);

      // Right wing wrought-iron garden bench
      pen.rect(488, 224, 46, 22, PALETTE.sageDark, PALETTE.ink, 1.4);
      pen.line(492, 232, 530, 232, PALETTE.creamWall, 1.2);
    },

    details(pen, isRev) {
      // REVISION bp-4 (DETAILS, x:120, y:274): Terracotta potted lemon tree with 4 bright lemons vs bare foliage
      pen.pottedPlant(120, 282, 24, 20, PALETTE.sage, false);
      if (!isRev) {
        pen.circle(110, 252, 3.8, '#F6CE3B', PALETTE.ink, 1.0);
        pen.circle(129, 250, 3.8, '#F6CE3B', PALETTE.ink, 1.0);
        pen.circle(118, 240, 3.8, '#F6CE3B', PALETTE.ink, 1.0);
        pen.circle(124, 258, 3.8, '#F6CE3B', PALETTE.ink, 1.0);
      }

      // REVISION bp-5 (DETAILS, x:492, y:272): Brass watering can vs Cobalt watering can
      const canCol = isRev ? PALETTE.cobalt : PALETTE.ochre;
      pen.roundRect(480, 260, 22, 20, 3, canCol, PALETTE.ink, 1.5);
      pen.line(502, 272, 514, 260, PALETTE.ink, 2.4);
      pen.circle(515, 259, 3.5, canCol, PALETTE.ink, 1.2);
      pen.arch(474, 263, 10, 14, null, PALETTE.ink, 1.6);

      // REVISION bp-9 (DETAILS, x:368, y:138): Hanging fern basket with coral ribbons vs cobalt ribbons (cell D2!)
      pen.line(368, 108, 368, 128, PALETTE.ink, 1.4);
      pen.poly(
        [
          [352, 128],
          [384, 128],
          [378, 144],
          [358, 144],
        ],
        isRev ? PALETTE.cobalt : PALETTE.coral,
        PALETTE.ink,
        1.5,
      );
      pen.circle(360, 125, 7, PALETTE.sage, PALETTE.ink, 1.1);
      pen.circle(376, 125, 7, PALETTE.sage, PALETTE.ink, 1.1);
      pen.circle(368, 121, 8, PALETTE.mint, PALETTE.ink, 1.1);

      // REVISION bp-10 (DETAILS, x:244, y:140): Perched tropical toucan on central dome beam (missing on Revision)
      if (!isRev) {
        pen.circle(244, 138, 7, PALETTE.ink, PALETTE.ink, 1.2);
        pen.circle(246, 135, 4, PALETTE.ochre, PALETTE.ink, 1.0);
        pen.poly([[249, 133], [263, 136], [250, 139]], PALETTE.coral, PALETTE.ink, 1.2);
        pen.poly([[239, 142], [231, 152], [242, 147]], PALETTE.ink, PALETTE.ink, 1.1);
      } else {
        // Bare iron perch bracket
        pen.line(236, 145, 256, 145, PALETTE.ink, 1.5);
      }

      // Control lush palms & botanical details
      pen.pottedPlant(256, 282, 20, 16, PALETTE.sage, false);
      pen.pottedPlant(364, 282, 20, 16, PALETTE.sage, false);
      pen.pottedPlant(426, 282, 20, 16, PALETTE.mint, false);
      pen.pottedPlant(100, 212, 16, 12, PALETTE.mint, false);

      // Hanging fern basket on left-center (control)
      pen.line(284, 108, 284, 128, PALETTE.ink, 1.3);
      pen.poly([[272, 128], [296, 128], [292, 140], [276, 140]], PALETTE.terracotta, PALETTE.ink, 1.3);
      pen.circle(284, 124, 7, PALETTE.sage, PALETTE.ink, 1.1);
    },
  },
};

/**
 * BLUEPRINT AUDIT — Dual side-by-side canvas renderer:
 *   - Coordinate drafting rulers (A–F, 1–4)
 *   - 3-layer full-color / cyan-blueprint ghost composition
 *   - Mirrored coral architect's revision-cloud rings (numbered 1..N)
 *   - Quadrant hint sweep bracket & precision keyboard reticle
 */

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  CANVAS_SCALE,
  STAGE_X,
  STAGE_Y,
  STAGE_W,
  STAGE_H,
  GRID_COLS,
  GRID_ROWS,
  LAYER_ORDER,
  PALETTE,
  coordFromPoint,
} from './config.js';
import { createPen, drawPlateBackdrop } from './draw-helpers.js';
import { CORE_SCENES } from './scenes-core.js';
import { EXTRA_SCENES } from './scenes-extra.js';
import { getActivePlate } from './state.js';

const ALL_SCENES = { ...CORE_SCENES, ...EXTRA_SCENES };

export function renderDualPlates(leftCanvas, rightCanvas, state, nowMs = performance.now()) {
  const plate = getActivePlate(state);
  const scene = ALL_SCENES[plate.id];
  if (!scene) return;

  renderSinglePlate(leftCanvas, scene, plate, state, false, nowMs);
  renderSinglePlate(rightCanvas, scene, plate, state, true, nowMs);
}

function renderSinglePlate(canvas, scene, plate, state, isRev, nowMs) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.save();
  ctx.setTransform(CANVAS_SCALE, 0, 0, CANVAS_SCALE, 0, 0);

  // Outer vellum sheet background
  ctx.fillStyle = PALETTE.vellum;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  const isPeeled = state.activeLayer !== 'all';

  // Clip architectural stage
  ctx.save();
  ctx.beginPath();
  ctx.rect(STAGE_X, STAGE_Y, STAGE_W, STAGE_H);
  ctx.clip();

  drawPlateBackdrop(ctx, isPeeled);

  // Render 3 semantic layers: ghosted non-active layers first, active peeled layer crisp on top
  if (!isPeeled) {
    const fullPen = createPen(ctx, false);
    for (const layerName of LAYER_ORDER) {
      scene[layerName](fullPen, isRev);
    }
  } else {
    const ghostPen = createPen(ctx, true);
    for (const layerName of LAYER_ORDER) {
      if (layerName !== state.activeLayer) {
        scene[layerName](ghostPen, isRev);
      }
    }
    const activePen = createPen(ctx, false);
    scene[state.activeLayer](activePen, isRev);
  }

  // Quadrant hint bracket (mirrored on both plans)
  if (state.hintQuad && nowMs < state.hintQuad.untilMs) {
    drawQuadrantHint(ctx, state.hintQuad);
  }

  // Mirrored coral scalloped architect's revision-cloud markers on found differences
  const foundOrder = state.foundIds;
  for (let i = 0; i < foundOrder.length; i++) {
    const rev = plate.revisions.find((r) => r.id === foundOrder[i]);
    if (!rev) continue;
    const isLatest = i === foundOrder.length - 1;
    drawRevisionCloud(ctx, rev.x, rev.y, rev.r, i + 1, isPeeled && rev.layer === state.activeLayer && isLatest);
  }

  // Transient hit/miss ripples during interactive play
  for (const fb of state.feedback) {
    const age = nowMs - fb.createdMs;
    if (age < 0 || age > 650) continue;
    const t = age / 650;
    ctx.save();
    ctx.globalAlpha = 1 - t;
    if (fb.kind === 'hit') {
      ctx.strokeStyle = PALETTE.sage;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(fb.x, fb.y, 18 + t * 24, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.strokeStyle = PALETTE.coral;
      ctx.lineWidth = 2.6;
      const s = 9;
      ctx.beginPath();
      ctx.moveTo(fb.x - s, fb.y - s);
      ctx.lineTo(fb.x + s, fb.y + s);
      ctx.moveTo(fb.x + s, fb.y - s);
      ctx.lineTo(fb.x - s, fb.y + s);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Precision keyboard crosshair reticle (mirrored on both panels for effortless side-by-side comparison)
  if (state.reticle.visible && state.status === 'playing') {
    drawKeyboardReticle(ctx, state.reticle.x, state.reticle.y);
  }

  ctx.restore(); // end stage clip

  // Coordinate ruler margin frame (A–F along top, 1–4 along left)
  drawDraftingRulers(ctx, isPeeled);

  ctx.restore();
}

function drawDraftingRulers(ctx, isPeeled) {
  ctx.fillStyle = isPeeled ? '#E2F1F5' : '#EFE8D7';
  ctx.fillRect(0, 0, CANVAS_WIDTH, STAGE_Y);
  ctx.fillRect(0, 0, STAGE_X, CANVAS_HEIGHT);

  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(STAGE_X, STAGE_Y, STAGE_W, STAGE_H);

  ctx.fillStyle = isPeeled ? PALETTE.cyan : PALETTE.inkSoft;
  ctx.font = '800 10px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const colW = STAGE_W / GRID_COLS.length;
  for (let i = 0; i < GRID_COLS.length; i++) {
    const cx = STAGE_X + colW * (i + 0.5);
    ctx.fillText(GRID_COLS[i], cx, STAGE_Y / 2 + 0.5);
    if (i > 0) {
      ctx.beginPath();
      ctx.moveTo(STAGE_X + colW * i, 3);
      ctx.lineTo(STAGE_X + colW * i, STAGE_Y);
      ctx.strokeStyle = PALETTE.gridRule;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  const rowH = STAGE_H / GRID_ROWS.length;
  for (let j = 0; j < GRID_ROWS.length; j++) {
    const cy = STAGE_Y + rowH * (j + 0.5);
    ctx.fillText(GRID_ROWS[j], STAGE_X / 2, cy);
    if (j > 0) {
      ctx.beginPath();
      ctx.moveTo(3, STAGE_Y + rowH * j);
      ctx.lineTo(STAGE_X, STAGE_Y + rowH * j);
      ctx.strokeStyle = PALETTE.gridRule;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Corner registration crosshair
  ctx.strokeStyle = isPeeled ? PALETTE.cyan : PALETTE.coral;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(STAGE_X / 2, STAGE_Y / 2, 4.5, 0, Math.PI * 2);
  ctx.moveTo(STAGE_X / 2 - 6, STAGE_Y / 2);
  ctx.lineTo(STAGE_X / 2 + 6, STAGE_Y / 2);
  ctx.moveTo(STAGE_X / 2, STAGE_Y / 2 - 6);
  ctx.lineTo(STAGE_X / 2, STAGE_Y / 2 + 6);
  ctx.stroke();
}

/**
 * Draws an architectural vermilion-coral revision cloud with numbered callout seal.
 */
function drawRevisionCloud(ctx, cx, cy, radius, num, emphasize = false) {
  const r = Math.max(20, Math.min(26, radius * 0.86));
  ctx.save();

  // Warm translucent fill halo
  ctx.fillStyle = emphasize ? 'rgba(220, 76, 50, 0.22)' : 'rgba(220, 76, 50, 0.13)';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 2, 0, Math.PI * 2);
  ctx.fill();

  // Scalloped architect's revision-cloud outline (10 crisp lobes)
  const lobes = 10;
  ctx.beginPath();
  for (let i = 0; i < lobes; i++) {
    const a1 = (i / lobes) * Math.PI * 2;
    const a2 = ((i + 1) / lobes) * Math.PI * 2;
    const mid = (a1 + a2) / 2;
    const x1 = cx + Math.cos(a1) * r;
    const y1 = cy + Math.sin(a1) * r;
    const x2 = cx + Math.cos(a2) * r;
    const y2 = cy + Math.sin(a2) * r;
    const ctrlX = cx + Math.cos(mid) * (r + 7.5);
    const ctrlY = cy + Math.sin(mid) * (r + 7.5);
    if (i === 0) ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(ctrlX, ctrlY, x2, y2);
  }
  ctx.closePath();

  // Outer crisp cream halo so coral ring pops on dark or terracotta areas too
  ctx.strokeStyle = '#FFFDF7';
  ctx.lineWidth = emphasize ? 5.2 : 4.4;
  ctx.stroke();

  ctx.strokeStyle = PALETTE.coral;
  ctx.lineWidth = emphasize ? 3.0 : 2.4;
  ctx.stroke();

  // Numbered badge pinned to rim (flip to bottom-right if near top stage border)
  const bx = cx + r * 0.78;
  const nearTop = cy - r * 0.78 < STAGE_Y + 13;
  const by = nearTop ? cy + r * 0.72 : cy - r * 0.78;
  ctx.beginPath();
  ctx.arc(bx, by, 9.5, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.coral;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#FFFDF7';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 10px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), bx, by + 0.5);

  ctx.restore();
}

function drawQuadrantHint(ctx, quad) {
  ctx.save();
  ctx.fillStyle = 'rgba(226, 172, 68, 0.14)';
  ctx.fillRect(quad.x, quad.y, quad.w, quad.h);

  ctx.strokeStyle = PALETTE.ochreDark;
  ctx.lineWidth = 2.2;
  ctx.setLineDash([7, 5]);
  ctx.strokeRect(quad.x + 1, quad.y + 1, quad.w - 2, quad.h - 2);
  ctx.setLineDash([]);

  // Crisp corner bracket tag (right-aligned for East quadrants so central dome markers never overlap)
  const tagW = 104;
  const tagX = quad.x > 200 ? quad.x + quad.w - tagW - 6 : quad.x + 6;
  ctx.fillStyle = PALETTE.ochreDark;
  ctx.fillRect(tagX, quad.y + 6, tagW, 16);
  ctx.fillStyle = '#FFFDF7';
  ctx.font = '900 9.5px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`HINT: ${quad.label}`, tagX + tagW / 2, quad.y + 14.5);
  ctx.restore();
}

function drawKeyboardReticle(ctx, x, y) {
  const coord = coordFromPoint(x, y);
  ctx.save();

  // Crosshair brackets
  ctx.strokeStyle = '#FFFDF7';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.arc(x, y, 16, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.cyan;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(x, y, 16, 0, Math.PI * 2);
  ctx.moveTo(x - 23, y);
  ctx.lineTo(x - 10, y);
  ctx.moveTo(x + 10, y);
  ctx.lineTo(x + 23, y);
  ctx.moveTo(x, y - 23);
  ctx.lineTo(x, y - 10);
  ctx.moveTo(x, y + 10);
  ctx.lineTo(x, y + 23);
  ctx.stroke();

  // Coordinate tag badge below reticle
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(x - 14, y + 19, 28, 14);
  ctx.fillStyle = '#FFFDF7';
  ctx.font = '900 9.5px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(coord, x, y + 26.5);

  ctx.restore();
}

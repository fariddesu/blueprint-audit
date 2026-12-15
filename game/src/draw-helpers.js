/**
 * BLUEPRINT AUDIT — Editorial architectural drawing helpers supporting both
 * full-color drafting mode and cyan blueprint ghost wireframe mode.
 */

import { PALETTE, STAGE_X, STAGE_Y, STAGE_W, STAGE_H } from './config.js';

export function createPen(ctx, ghost = false) {
  const fillCol = (color, ghostAlpha = 0.09) => {
    if (!ghost) return color;
    return `rgba(14, 116, 144, ${ghostAlpha})`;
  };

  const strokeCol = (color = PALETTE.ink, ghostAlpha = 0.36) => {
    if (!ghost) return color;
    return `rgba(14, 116, 144, ${ghostAlpha})`;
  };

  const lineW = (w = 1.6) => (ghost ? Math.max(0.85, w * 0.62) : w);

  return {
    ctx,
    ghost,
    fillCol,
    strokeCol,
    lineW,

    rect(x, y, w, h, fill, stroke = PALETTE.ink, lw = 1.5, ghostAlpha = 0.09) {
      if (fill) {
        ctx.fillStyle = fillCol(fill, ghostAlpha);
        ctx.fillRect(x, y, w, h);
      }
      if (stroke) {
        ctx.strokeStyle = strokeCol(stroke);
        ctx.lineWidth = lineW(lw);
        ctx.strokeRect(x, y, w, h);
      }
    },

    roundRect(x, y, w, h, r, fill, stroke = PALETTE.ink, lw = 1.5, ghostAlpha = 0.1) {
      const rr = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.lineTo(x + w - rr, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
      ctx.lineTo(x + w, y + h - rr);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
      ctx.lineTo(x + rr, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
      ctx.lineTo(x, y + rr);
      ctx.quadraticCurveTo(x, y, x + rr, y);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fillCol(fill, ghostAlpha);
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = strokeCol(stroke);
        ctx.lineWidth = lineW(lw);
        ctx.stroke();
      }
    },

    poly(points, fill, stroke = PALETTE.ink, lw = 1.6, ghostAlpha = 0.1) {
      if (points.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fillCol(fill, ghostAlpha);
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = strokeCol(stroke);
        ctx.lineWidth = lineW(lw);
        ctx.stroke();
      }
    },

    circle(cx, cy, r, fill, stroke = PALETTE.ink, lw = 1.5, ghostAlpha = 0.1) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      if (fill) {
        ctx.fillStyle = fillCol(fill, ghostAlpha);
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = strokeCol(stroke);
        ctx.lineWidth = lineW(lw);
        ctx.stroke();
      }
    },

    line(x1, y1, x2, y2, stroke = PALETTE.ink, lw = 1.4, dash = null) {
      ctx.save();
      ctx.beginPath();
      if (dash) ctx.setLineDash(dash);
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = strokeCol(stroke);
      ctx.lineWidth = lineW(lw);
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    },

    arch(x, y, w, h, fill, stroke = PALETTE.ink, lw = 1.6, ghostAlpha = 0.1) {
      const r = w / 2;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + r);
      ctx.arc(x + r, y + r, r, Math.PI, 0, false);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fillCol(fill, ghostAlpha);
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = strokeCol(stroke);
        ctx.lineWidth = lineW(lw);
        ctx.stroke();
      }
    },

    archWindow(x, y, w, h, paneColor = PALETTE.glass, muntins = true) {
      this.arch(x, y, w, h, paneColor, PALETTE.ink, 1.5, 0.08);
      if (!ghost) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x + 2, y + h - 2);
        ctx.lineTo(x + 2, y + w / 2);
        ctx.arc(x + w / 2, y + w / 2, w / 2 - 2, Math.PI, 0, false);
        ctx.lineTo(x + w - 2, y + h - 2);
        ctx.closePath();
        ctx.clip();
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - 4, y + h * 0.45);
        ctx.lineTo(x + w * 0.65, y - 4);
        ctx.moveTo(x + w * 0.15, y + h);
        ctx.lineTo(x + w + 4, y + h * 0.25);
        ctx.stroke();
        ctx.restore();
      }
      if (muntins) {
        this.line(x + w / 2, y + 1, x + w / 2, y + h, PALETTE.ink, 1.1);
        this.line(x + 1, y + h * 0.56, x + w - 1, y + h * 0.56, PALETTE.ink, 1.1);
      }
      this.rect(x - 2, y + h - 2, w + 4, 4, PALETTE.stoneWall, PALETTE.ink, 1.2);
    },

    clockFace(cx, cy, r, rimColor, hourDeg, minDeg) {
      this.circle(cx, cy, r, rimColor, PALETTE.ink, 1.7, 0.14);
      this.circle(cx, cy, r - 3.5, '#FFFDF7', PALETTE.ink, 1.1, 0.06);
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const inner = i % 3 === 0 ? r - 7.5 : r - 6;
        this.line(
          cx + Math.cos(a) * inner,
          cy + Math.sin(a) * inner,
          cx + Math.cos(a) * (r - 4.2),
          cy + Math.sin(a) * (r - 4.2),
          PALETTE.ink,
          i % 3 === 0 ? 1.5 : 0.9,
        );
      }
      const hr = ((hourDeg - 90) * Math.PI) / 180;
      const mn = ((minDeg - 90) * Math.PI) / 180;
      this.line(cx, cy, cx + Math.cos(hr) * (r * 0.48), cy + Math.sin(hr) * (r * 0.48), PALETTE.ink, 2.2);
      this.line(cx, cy, cx + Math.cos(mn) * (r * 0.68), cy + Math.sin(mn) * (r * 0.68), PALETTE.coral, 1.6);
      this.circle(cx, cy, 2.2, PALETTE.ink, null, 0);
    },

    pendantLamp(cx, topY, cordLen, shadeW, shadeH, shadeColor, tapered = false) {
      const sy = topY + cordLen;
      this.line(cx, topY, cx, sy, PALETTE.ink, 1.5);
      this.circle(cx, topY, 2.5, PALETTE.ink, null, 0);
      if (tapered) {
        this.poly(
          [
            [cx - shadeW * 0.28, sy],
            [cx + shadeW * 0.28, sy],
            [cx + shadeW * 0.56, sy + shadeH],
            [cx - shadeW * 0.56, sy + shadeH],
          ],
          shadeColor,
          PALETTE.ink,
          1.5,
        );
      } else {
        ctx.beginPath();
        ctx.arc(cx, sy + shadeH, shadeW * 0.52, Math.PI, 0, false);
        ctx.closePath();
        ctx.fillStyle = fillCol(shadeColor, 0.14);
        ctx.fill();
        ctx.strokeStyle = strokeCol(PALETTE.ink);
        ctx.lineWidth = lineW(1.5);
        ctx.stroke();
      }
      this.circle(cx, sy + shadeH + 2, 3.2, '#FFF2B2', PALETTE.ink, 1.0);
    },

    pottedPlant(cx, baseY, potW, potH, leafColor = PALETTE.sage, bare = false) {
      this.poly(
        [
          [cx - potW * 0.52, baseY - potH],
          [cx + potW * 0.52, baseY - potH],
          [cx + potW * 0.36, baseY],
          [cx - potW * 0.36, baseY],
        ],
        PALETTE.terracotta,
        PALETTE.ink,
        1.4,
      );
      this.rect(cx - potW * 0.58, baseY - potH - 3, potW * 1.16, 4.5, PALETTE.terracottaLight, PALETTE.ink, 1.2);
      if (!bare) {
        const stemTop = baseY - potH - 18;
        this.line(cx, baseY - potH - 2, cx, stemTop, PALETTE.sageDark, 2.0);
        const leaves = [
          [-11, -7, 7],
          [11, -8, 7],
          [-8, -16, 6.5],
          [8, -16, 6.5],
          [0, -21, 7.5],
        ];
        for (const [dx, dy, rad] of leaves) {
          this.circle(cx + dx, baseY - potH + dy, rad, leafColor, PALETTE.ink, 1.2);
        }
      }
    },

    bookshelf(x, y, w, h, rows, paletteCycle) {
      this.rect(x, y, w, h, PALETTE.wood, PALETTE.ink, 1.6);
      this.rect(x + 3, y + 3, w - 6, h - 6, '#E8DCC6', PALETTE.ink, 1.0, 0.06);
      const rowH = (h - 6) / rows;
      for (let r = 0; r < rows; r++) {
        const ry = y + 3 + r * rowH;
        const base = ry + rowH - 2;
        if (r > 0) this.rect(x + 3, ry - 1.5, w - 6, 3, PALETTE.woodLight, PALETTE.ink, 1.0);
        let bx = x + 5;
        let idx = r * 7;
        while (bx < x + w - 9) {
          const bw = 4.5 + ((idx * 3) % 4);
          const bh = rowH - 6 - ((idx * 5) % 5);
          if (bx + bw > x + w - 5) break;
          const col = paletteCycle[idx % paletteCycle.length];
          this.rect(bx, base - bh, bw, bh, col, PALETTE.ink, 0.9);
          bx += bw + 1.2;
          idx++;
        }
      }
    },

    tiledRoof(x, y, w, h, peakInset, baseColor = PALETTE.terracotta) {
      this.poly(
        [
          [x + peakInset, y],
          [x + w - peakInset, y],
          [x + w, y + h],
          [x, y + h],
        ],
        baseColor,
        PALETTE.ink,
        1.8,
      );
      const rows = 4;
      for (let i = 1; i < rows; i++) {
        const t = i / rows;
        const inset = peakInset * (1 - t);
        this.line(x + inset + 2, y + h * t, x + w - inset - 2, y + h * t, PALETTE.ink, 0.9);
      }
      const cols = Math.max(6, Math.floor(w / 24));
      for (let c = 1; c < cols; c++) {
        const u = c / cols;
        const topX = x + peakInset + (w - peakInset * 2) * u;
        const botX = x + w * u;
        this.line(topX, y + 1, botX, y + h - 1, 'rgba(28,40,54,0.38)', 0.8);
      }
    },
  };
}

/**
 * Draws the shared bright archival vellum sky/drafting paper ground inside the stage frame.
 */
export function drawPlateBackdrop(ctx, isPeeled) {
  const grad = ctx.createLinearGradient(0, STAGE_Y, 0, STAGE_Y + STAGE_H);
  if (isPeeled) {
    grad.addColorStop(0, '#EEF7F9');
    grad.addColorStop(1, '#F9F8F3');
  } else {
    grad.addColorStop(0, PALETTE.skyTop);
    grad.addColorStop(0.65, PALETTE.skyBottom);
    grad.addColorStop(1, '#EFE7D4');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(STAGE_X, STAGE_Y, STAGE_W, STAGE_H);

  // Subtle architectural drafting cross-grid inside the stage
  ctx.save();
  ctx.strokeStyle = isPeeled ? 'rgba(14, 116, 144, 0.14)' : 'rgba(156, 143, 117, 0.16)';
  ctx.lineWidth = 0.7;
  for (let gx = STAGE_X + 24; gx < STAGE_X + STAGE_W; gx += 24) {
    ctx.beginPath();
    ctx.moveTo(gx, STAGE_Y);
    ctx.lineTo(gx, STAGE_Y + STAGE_H);
    ctx.stroke();
  }
  for (let gy = STAGE_Y + 24; gy < STAGE_Y + STAGE_H; gy += 24) {
    ctx.beginPath();
    ctx.moveTo(STAGE_X, gy);
    ctx.lineTo(STAGE_X + STAGE_W, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Soft editorial horizon clouds (deterministic positions)
  if (!isPeeled) {
    ctx.fillStyle = 'rgba(255, 253, 247, 0.82)';
    const clouds = [
      [88, 52, 24],
      [108, 48, 28],
      [128, 54, 20],
      [482, 46, 22],
      [502, 43, 26],
      [522, 48, 19],
    ];
    for (const [cx, cy, r] of clouds) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();
    }
  }
}

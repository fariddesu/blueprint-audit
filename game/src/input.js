/**
 * BLUEPRINT AUDIT — Mouse (click either panel) and full keyboard controls:
 *   Arrows / WASD : Move inspection reticle (hold Shift for fine step)
 *   Enter / Space : Mark revision at reticle
 *   0 / 1 / 2 / 3 : Restore All / Peel Structure / Peel Fixtures / Peel Details (+5s)
 *   H             : Quadrant Hint (+10s)
 *   R             : Reset active plate
 *   [ / ]         : Previous / Next building plate
 *   M             : Toggle audio
 */

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  STAGE_X,
  STAGE_Y,
  STAGE_W,
  STAGE_H,
} from './config.js';

export function bindAuditControls({
  leftCanvas,
  rightCanvas,
  state,
  actions,
}) {
  const clampPoint = (x, y) => ({
    x: Math.max(STAGE_X + 6, Math.min(STAGE_X + STAGE_W - 6, x)),
    y: Math.max(STAGE_Y + 6, Math.min(STAGE_Y + STAGE_H - 6, y)),
  });

  const canvasToStagePoint = (canvas, event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH;
    const y = ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT;
    return { x, y };
  };

  for (const canvas of [leftCanvas, rightCanvas]) {
    canvas.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      const pt = canvasToStagePoint(canvas, event);
      if (pt.x < STAGE_X || pt.x > STAGE_X + STAGE_W || pt.y < STAGE_Y || pt.y > STAGE_Y + STAGE_H) {
        return;
      }
      state.reticle.x = pt.x;
      state.reticle.y = pt.y;
      state.reticle.visible = false;
      actions.inspect(pt.x, pt.y);
    });

    canvas.addEventListener('pointermove', (event) => {
      const pt = canvasToStagePoint(canvas, event);
      if (pt.x >= STAGE_X && pt.x <= STAGE_X + STAGE_W && pt.y >= STAGE_Y && pt.y <= STAGE_Y + STAGE_H) {
        actions.hoverCoord(pt.x, pt.y);
      }
    });
  }

  document.getElementById('btn-prev-plate')?.addEventListener('click', () => actions.stepPlate(-1));
  document.getElementById('btn-next-plate')?.addEventListener('click', () => actions.stepPlate(1));
  document.getElementById('btn-hint')?.addEventListener('click', () => actions.hint());
  document.getElementById('btn-reset')?.addEventListener('click', () => actions.reset());
  document.getElementById('btn-audio')?.addEventListener('click', () => actions.toggleMute());
  document.getElementById('btn-replay-plate')?.addEventListener('click', () => actions.reset());
  document.getElementById('btn-retry-plate')?.addEventListener('click', () => actions.reset());
  document.getElementById('btn-next-campaign')?.addEventListener('click', () => actions.stepPlate(1));

  for (const btn of document.querySelectorAll('.layer-btn')) {
    btn.addEventListener('click', () => {
      const layer = btn.dataset.layer;
      if (layer) actions.setLayer(layer);
    });
  }

  window.addEventListener('keydown', (event) => {
    const key = event.key;
    const step = event.shiftKey ? 8 : 24;

    if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
      event.preventDefault();
      state.reticle.visible = true;
      const p = clampPoint(state.reticle.x - step, state.reticle.y);
      state.reticle.x = p.x;
      state.reticle.y = p.y;
      actions.redraw();
      return;
    }
    if (key === 'ArrowRight' || key === 'd' || key === 'D') {
      event.preventDefault();
      state.reticle.visible = true;
      const p = clampPoint(state.reticle.x + step, state.reticle.y);
      state.reticle.x = p.x;
      state.reticle.y = p.y;
      actions.redraw();
      return;
    }
    if (key === 'ArrowUp' || key === 'w' || key === 'W') {
      event.preventDefault();
      state.reticle.visible = true;
      const p = clampPoint(state.reticle.x, state.reticle.y - step);
      state.reticle.x = p.x;
      state.reticle.y = p.y;
      actions.redraw();
      return;
    }
    if (key === 'ArrowDown' || key === 's' || key === 'S') {
      event.preventDefault();
      state.reticle.visible = true;
      const p = clampPoint(state.reticle.x, state.reticle.y + step);
      state.reticle.x = p.x;
      state.reticle.y = p.y;
      actions.redraw();
      return;
    }

    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      if (state.status !== 'playing') {
        actions.reset();
        return;
      }
      state.reticle.visible = true;
      actions.inspect(state.reticle.x, state.reticle.y);
      return;
    }

    if (key === '0') { actions.setLayer('all'); return; }
    if (key === '1') { actions.setLayer('structure'); return; }
    if (key === '2') { actions.setLayer('fixtures'); return; }
    if (key === '3') { actions.setLayer('details'); return; }
    if (key === 'h' || key === 'H') { actions.hint(); return; }
    if (key === 'r' || key === 'R') { actions.reset(); return; }
    if (key === 'm' || key === 'M') { actions.toggleMute(); return; }
    if (key === '[') { actions.stepPlate(-1); return; }
    if (key === ']') { actions.stepPlate(1); return; }
  });
}

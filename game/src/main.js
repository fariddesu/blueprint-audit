/**
 * BLUEPRINT AUDIT — Application bootstrap and animation/clock loop.
 */

import { coordFromPoint } from './config.js';
import { createDraftingAudio } from './audio.js';
import { bindHudElements, syncHud } from './hud.js';
import { bindAuditControls } from './input.js';
import { renderDualPlates } from './renderer.js';
import { maybeApplyShotFromUrl } from './shots.js';
import {
  createAuditState,
  inspectPoint,
  resetCurrentPlate,
  selectPlate,
  setDraftingLayer,
  triggerQuadrantHint,
} from './state.js';

function bootBlueprintAudit() {
  const leftCanvas = document.getElementById('canvas-left');
  const rightCanvas = document.getElementById('canvas-right');
  const dom = bindHudElements();
  const audio = createDraftingAudio();
  const state = createAuditState('courtyard-library');

  const shotMode = maybeApplyShotFromUrl(state);

  const onPickPlate = (index) => {
    state.frozenClock = false;
    selectPlate(state, index);
    audio.playLayerPeel();
    redraw(performance.now());
  };

  function redraw(nowMs = performance.now()) {
    renderDualPlates(leftCanvas, rightCanvas, state, nowMs);
    syncHud(dom, state, onPickPlate);
  }

  const actions = {
    inspect(x, y) {
      state.frozenClock = false;
      const res = inspectPoint(state, x, y, performance.now());
      if (res.outcome === 'hit') audio.playStampHit();
      else if (res.outcome === 'complete') audio.playAuditComplete();
      else if (res.outcome === 'miss' || res.outcome === 'failed') audio.playMissStrike();
      redraw(performance.now());
    },
    setLayer(layer) {
      state.frozenClock = false;
      const res = setDraftingLayer(state, layer);
      if (res.changed) audio.playLayerPeel();
      redraw(performance.now());
    },
    hint() {
      state.frozenClock = false;
      const res = triggerQuadrantHint(state, performance.now());
      if (res.ok) audio.playHintSweep();
      redraw(performance.now());
    },
    reset() {
      state.frozenClock = false;
      resetCurrentPlate(state);
      audio.playLayerPeel();
      redraw(performance.now());
    },
    stepPlate(delta) {
      onPickPlate(state.plateIndex + delta);
    },
    toggleMute() {
      state.muted = !state.muted;
      audio.setMuted(state.muted);
      syncHud(dom, state, onPickPlate);
    },
    hoverCoord(x, y) {
      if (!state.reticle.visible && state.status === 'playing') {
        dom.coord.textContent = `GRID ${coordFromPoint(x, y)}`;
      }
    },
    redraw() {
      redraw(performance.now());
    },
  };

  bindAuditControls({ leftCanvas, rightCanvas, state, actions });

  // Render initial frame immediately (deterministic for screenshot capture)
  redraw(0);
  if (shotMode) {
    document.documentElement.dataset.shotReady = shotMode;
  }

  let lastFrameMs = performance.now();
  let lastShownSec = -1;

  function tick(nowMs) {
    const dt = Math.min(0.25, (nowMs - lastFrameMs) / 1000);
    lastFrameMs = nowMs;

    if (!state.frozenClock && state.status === 'playing') {
      state.elapsedSec += dt;
      const shownSec = Math.floor(state.elapsedSec);
      if (shownSec !== lastShownSec) {
        lastShownSec = shownSec;
        syncHud(dom, state, onPickPlate);
      }
      if (state.hintQuad && nowMs >= state.hintQuad.untilMs) {
        state.hintQuad = null;
        renderDualPlates(leftCanvas, rightCanvas, state, nowMs);
      }
      if (state.feedback.length > 0) {
        state.feedback = state.feedback.filter((fb) => nowMs - fb.createdMs <= 650);
        renderDualPlates(leftCanvas, rightCanvas, state, nowMs);
      }
    }

    window.requestAnimationFrame(tick);
  }

  if (!shotMode) {
    window.requestAnimationFrame(tick);
  }
}

bootBlueprintAudit();

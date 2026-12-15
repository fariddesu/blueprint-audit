/**
 * BLUEPRINT AUDIT — DOM HUD synchronization, per-layer remaining badges,
 * and 4-building / 32-revision campaign completion roster.
 */

import {
  LAYER_LABELS,
  RULES,
  formatTime,
  coordFromPoint,
  computeGrade,
} from './config.js';
import { PLATES } from './plates.js';
import {
  getActivePlate,
  getTotalDisplayTime,
  getRemainingByLayer,
} from './state.js';

export function bindHudElements() {
  return {
    plate: document.getElementById('hud-plate'),
    found: document.getElementById('hud-found'),
    remaining: document.getElementById('hud-remaining'),
    time: document.getElementById('hud-time'),
    swaps: document.getElementById('hud-swaps'),
    strikes: document.getElementById('hud-strikes'),
    hints: document.getElementById('hud-hints'),
    score: document.getElementById('hud-score'),
    coord: document.getElementById('hud-coord'),
    leftLayerTag: document.getElementById('left-layer-tag'),
    rightLayerTag: document.getElementById('right-layer-tag'),
    toast: document.getElementById('hud-toast'),
    audioLabel: document.getElementById('audio-label'),
    layerButtons: Array.from(document.querySelectorAll('.layer-btn')),
    remStructure: document.getElementById('rem-structure'),
    remFixtures: document.getElementById('rem-fixtures'),
    remDetails: document.getElementById('rem-details'),
    completeOverlay: document.getElementById('complete-overlay'),
    completeKicker: document.getElementById('complete-kicker'),
    completeTitle: document.getElementById('complete-title'),
    completeGrade: document.getElementById('complete-grade'),
    statFound: document.getElementById('stat-found'),
    statRemaining: document.getElementById('stat-remaining'),
    statTime: document.getElementById('stat-time'),
    statSwaps: document.getElementById('stat-swaps'),
    statStrikes: document.getElementById('stat-strikes'),
    statScore: document.getElementById('stat-score'),
    rosterProgress: document.getElementById('roster-progress'),
    rosterGrid: document.getElementById('roster-grid'),
    failOverlay: document.getElementById('fail-overlay'),
    failTitle: document.getElementById('fail-title'),
  };
}

export function syncHud(dom, state, onPickPlate) {
  const plate = getActivePlate(state);
  const total = plate.revisions.length;
  const found = state.foundIds.length;
  const remaining = Math.max(0, total - found);
  const displaySec = getTotalDisplayTime(state);
  const swapPenalty = state.swaps * RULES.peelPenaltySec;
  const perLayer = getRemainingByLayer(state);

  dom.plate.textContent = `${plate.plateCode} · ${plate.title.toUpperCase()}`;
  dom.found.textContent = `${found}/${total}`;
  dom.remaining.textContent = String(remaining);
  dom.remaining.parentElement?.classList.toggle('all-clear', remaining === 0);
  dom.time.textContent = formatTime(displaySec);
  dom.swaps.textContent = `${state.swaps} (+${swapPenalty}s)`;
  dom.strikes.textContent = `${state.strikes}/${RULES.maxStrikes}`;
  dom.hints.textContent = String(state.hintsLeft);
  dom.score.textContent = state.score.toLocaleString('en-US');

  dom.coord.textContent = state.reticle.visible
    ? `RETICLE ${coordFromPoint(state.reticle.x, state.reticle.y)}`
    : 'CLICK EITHER PLAN';

  const layerText = `LAYER: ${LAYER_LABELS[state.activeLayer]}`;
  dom.leftLayerTag.textContent = layerText;
  dom.rightLayerTag.textContent = layerText;
  dom.leftLayerTag.classList.toggle('peeled', state.activeLayer !== 'all');
  dom.rightLayerTag.classList.toggle('peeled', state.activeLayer !== 'all');

  for (const btn of dom.layerButtons) {
    btn.classList.toggle('active', btn.dataset.layer === state.activeLayer);
  }

  updateLayerBadge(dom.remStructure, perLayer.structure);
  updateLayerBadge(dom.remFixtures, perLayer.fixtures);
  updateLayerBadge(dom.remDetails, perLayer.details);

  dom.toast.textContent = state.toast.text;
  dom.toast.className = `hud-toast${state.toast.tone ? ` ${state.toast.tone}` : ''}`;
  dom.audioLabel.textContent = state.muted ? 'SFX OFF' : 'SFX ON';

  // Completion modal & 4-building / 32-revision campaign roster
  const isComplete = state.status === 'complete';
  dom.completeOverlay.classList.toggle('hidden', !isComplete);
  if (isComplete) {
    const grade = computeGrade(displaySec, state.strikes, state.swaps);
    dom.completeKicker.textContent = `AUDIT CERTIFIED · ${plate.plateCode}`;
    dom.completeTitle.textContent = `${plate.title.toUpperCase()} — ALL ${total} REVISIONS RINGED`;
    dom.completeGrade.textContent = grade;
    dom.statFound.textContent = `${found}/${total}`;
    dom.statRemaining.textContent = '0';
    dom.statTime.textContent = formatTime(displaySec);
    dom.statSwaps.textContent = `${state.swaps} (+${swapPenalty}s)`;
    dom.statStrikes.textContent = `${state.strikes}/${RULES.maxStrikes}`;
    dom.statScore.textContent = state.score.toLocaleString('en-US');

    let clearedBuildings = 0;
    dom.rosterGrid.innerHTML = '';
    for (const item of PLATES) {
      const rec = state.campaign[item.id];
      const done = Boolean(rec && rec.completed) || item.id === plate.id;
      if (done) clearedBuildings++;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `roster-item${item.id === plate.id ? ' current' : ''}${done ? ' done' : ''}`;
      const badge = done ? `✓ ${rec?.grade ?? grade}` : 'OPEN';
      btn.innerHTML =
        `<span class="roster-name">${item.index + 1}. ${item.title}</span>` +
        `<span class="roster-meta"><span>${item.revisions.length} REVISIONS</span><span class="roster-badge">${badge}</span></span>`;
      btn.addEventListener('click', () => onPickPlate(item.index));
      dom.rosterGrid.appendChild(btn);
    }
    dom.rosterProgress.textContent = `${clearedBuildings} / ${PLATES.length} AUDITED`;
  }

  dom.failOverlay.classList.toggle('hidden', state.status !== 'failed');
  if (state.status === 'failed') {
    dom.failTitle.textContent = `${plate.title.toUpperCase()} — 3 STRIKES REACHED`;
  }
}

function updateLayerBadge(el, count) {
  el.textContent = count === 0 ? '✓0' : String(count);
  el.classList.toggle('cleared', count === 0);
}

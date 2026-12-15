/**
 * BLUEPRINT AUDIT — Core audit state machine, 3-layer peeling logic (+5s cost),
 * hit/miss scoring, quadrant hints, and localStorage persistence.
 */

import { RULES, computeGrade, pointFromCoord } from './config.js';
import { PLATES, getPlateById } from './plates.js';

export function createAuditState(initialPlateId = 'courtyard-library') {
  const saved = loadCampaignProgress();

  const state = {
    plateIndex: Math.max(0, PLATES.findIndex((p) => p.id === initialPlateId)),
    activeLayer: 'all', // 'all' | 'structure' | 'fixtures' | 'details'
    foundIds: [],
    elapsedSec: 0,
    penaltySec: 0,
    swaps: 0,
    strikes: 0,
    hintsLeft: RULES.maxHints,
    streak: 0,
    score: 0,
    status: 'playing', // 'playing' | 'complete' | 'failed'
    hintQuad: null, // null | { x, y, w, h, label, untilMs }
    reticle: { x: 310, y: 170, visible: false },
    feedback: [], // transient ripple markers { x, y, kind, createdMs }
    toast: { text: 'Click either plan · Arrows/WASD + Enter · Peel layers 1–3 (+5s)', tone: '' },
    muted: false,
    frozenClock: false,
    campaign: saved,
  };

  return state;
}

export function getActivePlate(state) {
  return PLATES[state.plateIndex] ?? PLATES[0];
}

export function getTotalDisplayTime(state) {
  return Math.floor(state.elapsedSec) + state.penaltySec;
}

export function getRemainingByLayer(state) {
  const plate = getActivePlate(state);
  const foundSet = new Set(state.foundIds);
  const counts = { structure: 0, fixtures: 0, details: 0 };
  for (const rev of plate.revisions) {
    if (!foundSet.has(rev.id)) counts[rev.layer]++;
  }
  return counts;
}

export function selectPlate(state, plateIndex) {
  const clamped = ((plateIndex % PLATES.length) + PLATES.length) % PLATES.length;
  state.plateIndex = clamped;
  resetCurrentPlate(state);
}

export function resetCurrentPlate(state) {
  state.activeLayer = 'all';
  state.foundIds = [];
  state.elapsedSec = 0;
  state.penaltySec = 0;
  state.swaps = 0;
  state.strikes = 0;
  state.hintsLeft = RULES.maxHints;
  state.streak = 0;
  state.score = 0;
  state.status = 'playing';
  state.hintQuad = null;
  state.feedback = [];
  state.toast = {
    text: `${getActivePlate(state).title}: spot all ${getActivePlate(state).revisions.length} revisions. Peel layers 1–3 (+5s).`,
    tone: '',
  };
}

export function setDraftingLayer(state, layer) {
  if (state.status !== 'playing') return { changed: false, costApplied: false };
  if (state.activeLayer === layer) return { changed: false, costApplied: false };

  state.activeLayer = layer;
  let costApplied = false;
  if (layer !== 'all') {
    state.swaps += 1;
    state.penaltySec += RULES.peelPenaltySec;
    costApplied = true;
    state.toast = {
      text: `Peeled to ${layer.toUpperCase()} layer (+${RULES.peelPenaltySec}s clock cost). Press 0 to restore all.`,
      tone: 'info',
    };
  } else {
    state.toast = { text: 'All 3 drafting layers restored (no clock penalty).', tone: '' };
  }
  return { changed: true, costApplied };
}

export function inspectPoint(state, x, y, nowMs = performance.now()) {
  if (state.status !== 'playing') return { outcome: 'ignored' };

  const plate = getActivePlate(state);
  const foundSet = new Set(state.foundIds);

  // Check if clicking an already-found revision
  for (const rev of plate.revisions) {
    if (!foundSet.has(rev.id)) continue;
    if (Math.hypot(x - rev.x, y - rev.y) <= rev.r) {
      state.toast = { text: `Already ringed: ${rev.label}.`, tone: '' };
      return { outcome: 'already', rev };
    }
  }

  // Check unfound revisions (allow slight bonus tolerance when matching active peeled layer)
  let match = null;
  let bestDist = Infinity;
  for (const rev of plate.revisions) {
    if (foundSet.has(rev.id)) continue;
    const dist = Math.hypot(x - rev.x, y - rev.y);
    const radius = state.activeLayer === rev.layer ? rev.r + 5 : rev.r;
    if (dist <= radius && dist < bestDist) {
      bestDist = dist;
      match = rev;
    }
  }

  if (match) {
    state.foundIds.push(match.id);
    state.streak += 1;
    const gain = RULES.baseFindScore + (state.streak - 1) * RULES.streakStepScore;
    state.score += gain;
    state.hintQuad = null;
    state.feedback.push({ x: match.x, y: match.y, kind: 'hit', createdMs: nowMs });

    const remaining = plate.revisions.length - state.foundIds.length;
    if (remaining === 0) {
      finalizePlateVictory(state);
      return { outcome: 'complete', rev: match, gain };
    }

    state.toast = {
      text: `Revision ringed: ${match.label} (+${gain} pts · ${remaining} remaining)`,
      tone: 'good',
    };
    return { outcome: 'hit', rev: match, gain };
  }

  // False mark: strike + time penalty
  state.strikes += 1;
  state.streak = 0;
  state.penaltySec += RULES.missPenaltySec;
  state.feedback.push({ x, y, kind: 'miss', createdMs: nowMs });

  if (state.strikes >= RULES.maxStrikes) {
    state.status = 'failed';
    state.toast = {
      text: '3 strikes reached — audit halted. Press R to reset plate.',
      tone: 'warn',
    };
    return { outcome: 'failed' };
  }

  state.toast = {
    text: `False mark! Strike ${state.strikes}/${RULES.maxStrikes} (+${RULES.missPenaltySec}s). Try peeling a layer (1–3).`,
    tone: 'warn',
  };
  return { outcome: 'miss' };
}

export function triggerQuadrantHint(state, nowMs = performance.now()) {
  if (state.status !== 'playing') return { ok: false };
  if (state.hintsLeft <= 0) {
    state.toast = { text: 'No hints left on this plate. Use layer peel (1–3) to isolate.', tone: 'warn' };
    return { ok: false };
  }

  const plate = getActivePlate(state);
  const foundSet = new Set(state.foundIds);
  const candidates = plate.revisions.filter((r) => !foundSet.has(r.id));
  if (candidates.length === 0) return { ok: false };

  // Prefer an unfound revision on the currently peeled layer, otherwise first unfound
  const target =
    candidates.find((r) => r.layer === state.activeLayer) ?? candidates[0];

  state.hintsLeft -= 1;
  state.penaltySec += RULES.hintPenaltySec;
  state.hintQuad = buildQuadrantForPoint(target.x, target.y, nowMs + 7500);
  state.toast = {
    text: `Quadrant sweep (${state.hintQuad.label}) — ${target.layer.toUpperCase()} revision inside (+${RULES.hintPenaltySec}s).`,
    tone: 'info',
  };
  return { ok: true, target };
}

export function buildQuadrantForPoint(x, y, untilMs = Infinity) {
  const midX = 310;
  const midY = 172;
  const east = x >= midX;
  const south = y >= midY;
  return {
    x: east ? midX : 26,
    y: south ? midY : 22,
    w: east ? 278 : 284,
    h: south ? 152 : 150,
    label: `${south ? 'S' : 'N'}${east ? 'E' : 'W'} QUADRANT`,
    untilMs,
  };
}

function finalizePlateVictory(state) {
  const plate = getActivePlate(state);
  const totalSec = getTotalDisplayTime(state);
  const speedBonus = Math.max(0, RULES.speedBonusMax - Math.floor(totalSec * 1.5));
  const strikeBonus = state.strikes === 0 ? RULES.perfectStrikeBonus : 0;
  const peelBonus = state.swaps === 0 ? RULES.noPeelBonus : 0;
  state.score += speedBonus + strikeBonus + peelBonus;
  state.status = 'complete';

  const grade = computeGrade(totalSec, state.strikes, state.swaps);
  const prev = state.campaign[plate.id];
  if (!prev || totalSec < prev.bestSec || state.score > prev.bestScore) {
    state.campaign[plate.id] = {
      completed: true,
      bestSec: prev ? Math.min(prev.bestSec, totalSec) : totalSec,
      bestScore: prev ? Math.max(prev.bestScore, state.score) : state.score,
      grade,
    };
    saveCampaignProgress(state.campaign);
  }

  state.toast = {
    text: `Audit certified! ${plate.title} cleared in ${totalSec}s — Grade ${grade}.`,
    tone: 'good',
  };
}

/**
 * Deterministically sets an exact gameplay snapshot (used by URL ?shot= presets).
 */
export function applyDeterministicSnapshot(state, spec) {
  const plate = getPlateById(spec.plateId);
  state.plateIndex = plate.index;
  state.activeLayer = spec.layer ?? 'all';
  state.foundIds = [...spec.foundIds];
  state.elapsedSec = spec.displaySec - (spec.penaltySec ?? 0);
  state.penaltySec = spec.penaltySec ?? 0;
  state.swaps = spec.swaps ?? 0;
  state.strikes = spec.strikes ?? 0;
  state.hintsLeft = spec.hintsLeft ?? RULES.maxHints;
  state.score = spec.score ?? 0;
  state.status = spec.status ?? 'playing';
  state.frozenClock = true;
  state.feedback = [];

  if (spec.reticleCoord) {
    const pt = pointFromCoord(spec.reticleCoord);
    state.reticle = { x: spec.reticleX ?? pt.x, y: spec.reticleY ?? pt.y, visible: true };
  } else {
    state.reticle = { x: 310, y: 170, visible: false };
  }

  if (spec.hintTargetId) {
    const target = plate.revisions.find((r) => r.id === spec.hintTargetId);
    state.hintQuad = target ? buildQuadrantForPoint(target.x, target.y, Infinity) : null;
  } else {
    state.hintQuad = null;
  }

  if (spec.campaignOverride) {
    state.campaign = { ...spec.campaignOverride };
  }

  if (spec.toast) {
    state.toast = spec.toast;
  }
}

function loadCampaignProgress() {
  try {
    const raw = window.localStorage.getItem(RULES.storageKey);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCampaignProgress(data) {
  try {
    window.localStorage.setItem(RULES.storageKey, JSON.stringify(data));
  } catch {
    // Ignore storage failures in sandboxed browsers
  }
}

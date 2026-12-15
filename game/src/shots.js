/**
 * BLUEPRINT AUDIT — Deterministic screenshot preset loader (?shot=mid|peel|pavilion|complete).
 * Produces exact, zero-randomness frames matching the planned audit progression.
 */

import { applyDeterministicSnapshot } from './state.js';

export const SHOT_PRESETS = {
  mid: {
    plateId: 'courtyard-library',
    layer: 'all',
    foundIds: ['cl-1', 'cl-2', 'cl-3', 'cl-4'],
    displaySec: 108, // 01:48
    penaltySec: 10,
    swaps: 2,
    strikes: 0,
    hintsLeft: 2,
    score: 1450,
    status: 'playing',
    toast: {
      text: 'Mid-audit: 4 ringed · 4 left (STR 1 · FIX 1 · DET 2). Peel 1–3 (+5s).',
      tone: 'good',
    },
  },
  peel: {
    plateId: 'courtyard-library',
    layer: 'fixtures',
    foundIds: ['cl-1', 'cl-2', 'cl-3', 'cl-4', 'cl-6', 'cl-5'],
    displaySec: 134, // 02:14
    penaltySec: 15,
    swaps: 3,
    strikes: 0,
    hintsLeft: 2,
    score: 2200,
    status: 'playing',
    toast: {
      text: 'FIXTURES peeled (+5s): desk swap ringed · 0 fixtures left, 2 overall.',
      tone: 'info',
    },
  },
  pavilion: {
    plateId: 'botanical-pavilion',
    layer: 'all',
    foundIds: ['bp-1', 'bp-2', 'bp-3', 'bp-4', 'bp-5'],
    displaySec: 159, // 02:39
    penaltySec: 15,
    swaps: 1,
    strikes: 1,
    hintsLeft: 1,
    score: 1920,
    status: 'playing',
    reticleCoord: 'D2',
    reticleX: 368,
    reticleY: 138,
    hintTargetId: 'bp-9',
    toast: {
      text: 'NE quadrant hint (+10s) · Keyboard reticle on D2 (Enter to ring).',
      tone: 'info',
    },
  },
  complete: {
    plateId: 'courtyard-library',
    layer: 'all',
    foundIds: ['cl-1', 'cl-2', 'cl-3', 'cl-4', 'cl-5', 'cl-6', 'cl-7', 'cl-8'],
    displaySec: 157, // 02:37
    penaltySec: 15,
    swaps: 3,
    strikes: 0,
    hintsLeft: 2,
    score: 3480,
    status: 'complete',
    campaignOverride: {
      'courtyard-library': { completed: true, bestSec: 157, bestScore: 3480, grade: 'S' },
    },
    toast: {
      text: 'Audit certified! Courtyard Library cleared in 02:37 — Grade S.',
      tone: 'good',
    },
  },
};

export function maybeApplyShotFromUrl(state) {
  const params = new URLSearchParams(window.location.search);
  const shotKey = params.get('shot');
  if (!shotKey || !Object.hasOwn(SHOT_PRESETS, shotKey)) {
    return null;
  }
  applyDeterministicSnapshot(state, SHOT_PRESETS[shotKey]);
  return shotKey;
}

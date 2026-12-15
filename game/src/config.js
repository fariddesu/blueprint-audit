/**
 * BLUEPRINT AUDIT — Global configuration, palette tokens, layer rules, and scoring.
 */

export const GAME_TITLE = 'BLUEPRINT AUDIT';
export const TOTAL_BUILDINGS = 4;
export const TOTAL_REVISIONS = 32;

export const CANVAS_WIDTH = 600;
export const CANVAS_HEIGHT = 336;
export const CANVAS_SCALE = 2;

export const GRID_MARGIN_LEFT = 22;
export const GRID_MARGIN_TOP = 18;
export const GRID_MARGIN_RIGHT = 8;
export const GRID_MARGIN_BOTTOM = 8;

export const STAGE_X = GRID_MARGIN_LEFT;
export const STAGE_Y = GRID_MARGIN_TOP;
export const STAGE_W = CANVAS_WIDTH - GRID_MARGIN_LEFT - GRID_MARGIN_RIGHT;
export const STAGE_H = CANVAS_HEIGHT - GRID_MARGIN_TOP - GRID_MARGIN_BOTTOM;

export const GRID_COLS = ['A', 'B', 'C', 'D', 'E', 'F'];
export const GRID_ROWS = ['1', '2', '3', '4'];

export const LAYER_ORDER = ['structure', 'fixtures', 'details'];
export const LAYER_LABELS = {
  all: 'ALL',
  structure: 'STRUCTURE',
  fixtures: 'FIXTURES',
  details: 'DETAILS',
};

export const RULES = {
  peelPenaltySec: 5,
  hintPenaltySec: 10,
  missPenaltySec: 8,
  maxHints: 2,
  maxStrikes: 3,
  baseFindScore: 300,
  streakStepScore: 75,
  noPeelBonus: 250,
  perfectStrikeBonus: 400,
  speedBonusMax: 500,
  storageKey: 'blueprint-audit-progress-v1',
};

export const PALETTE = {
  vellum: '#FAF6EC',
  vellumWarm: '#F4EDE0',
  skyTop: '#E5F0F3',
  skyBottom: '#FBF7EE',
  ink: '#1C2836',
  inkSoft: '#495B6E',
  coral: '#DC4C32',
  coralDark: '#A8321E',
  terracotta: '#D4623F',
  terracottaLight: '#E88B6A',
  cyan: '#0E7490',
  cyanLight: '#58A7BD',
  cyanGhostFill: 'rgba(14, 116, 144, 0.10)',
  cyanGhostStroke: 'rgba(14, 116, 144, 0.34)',
  ochre: '#E2AC44',
  ochreDark: '#B37A16',
  creamWall: '#F7EFE0',
  sandWall: '#EFE3CA',
  stoneWall: '#E2D8C5',
  sage: '#3E8C68',
  sageDark: '#266146',
  mint: '#8DC4A6',
  cobalt: '#2B5E86',
  slateBlue: '#5E89AA',
  wood: '#9A633C',
  woodLight: '#C58F5E',
  woodDark: '#6A4124',
  brass: '#D8A236',
  glass: '#C9E4EC',
  glassHighlight: '#EEF8FB',
  gridRule: '#D5CBB5',
};

export function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function coordFromPoint(x, y) {
  const rx = Math.max(0, Math.min(0.999, (x - STAGE_X) / STAGE_W));
  const ry = Math.max(0, Math.min(0.999, (y - STAGE_Y) / STAGE_H));
  const col = GRID_COLS[Math.floor(rx * GRID_COLS.length)];
  const row = GRID_ROWS[Math.floor(ry * GRID_ROWS.length)];
  return `${col}${row}`;
}

export function pointFromCoord(coord) {
  const colIdx = Math.max(0, GRID_COLS.indexOf(coord[0]));
  const rowIdx = Math.max(0, GRID_ROWS.indexOf(coord[1]));
  return {
    x: STAGE_X + ((colIdx + 0.5) / GRID_COLS.length) * STAGE_W,
    y: STAGE_Y + ((rowIdx + 0.5) / GRID_ROWS.length) * STAGE_H,
  };
}

export function computeGrade(elapsedSec, strikes, swaps) {
  if (strikes === 0 && elapsedSec <= 170 && swaps <= 4) return 'S';
  if (strikes <= 1 && elapsedSec <= 240) return 'A';
  if (strikes <= 2 && elapsedSec <= 330) return 'B';
  return 'C';
}

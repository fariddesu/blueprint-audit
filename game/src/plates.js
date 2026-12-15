/**
 * BLUEPRINT AUDIT — Canonical metadata and 32 verified revisions across 4 architectural cutaways:
 *   1/4 Civic Train Hall    (6 revisions: 2 structure, 2 fixtures, 2 details)
 *   2/4 Courtyard Library   (8 revisions: 2 structure, 3 fixtures, 3 details) — Hero plate
 *   3/4 Windmill Roastery   (8 revisions: 3 structure, 2 fixtures, 3 details)
 *   4/4 Botanical Pavilion (10 revisions: 3 structure, 3 fixtures, 4 details)
 * Total: 4 buildings, 32 revisions.
 */

export const PLATES = [
  {
    id: 'civic-train-hall',
    index: 0,
    plateCode: 'PLATE 1/4',
    title: 'Civic Train Hall',
    subtitle: 'Arched Concourse & Ticket Mezzanine',
    difficulty: 'STANDARD',
    revisions: [
      { id: 'cth-1', layer: 'structure', x: 145, y: 76, r: 28, label: 'Left roof skylight missing' },
      { id: 'cth-2', layer: 'structure', x: 458, y: 244, r: 28, label: 'Platform arch bricked shut' },
      { id: 'cth-3', layer: 'fixtures', x: 308, y: 92, r: 28, label: 'Concourse clock hands shifted' },
      { id: 'cth-4', layer: 'fixtures', x: 158, y: 204, r: 30, label: 'Departure board color inverted' },
      { id: 'cth-5', layer: 'details', x: 256, y: 278, r: 28, label: 'Red steamer trunk missing' },
      { id: 'cth-6', layer: 'details', x: 478, y: 156, r: 26, label: 'Mezzanine signal flag recolored' },
    ],
  },
  {
    id: 'courtyard-library',
    index: 1,
    plateCode: 'PLATE 2/4',
    title: 'Courtyard Library',
    subtitle: 'Two-Story Reading Atrium & Cupola',
    difficulty: 'AUDIT STANDARD',
    revisions: [
      // 4 found in Shot #1: 1 structure (cl-1), 2 fixtures (cl-2, cl-3), 1 details (cl-4)
      { id: 'cl-1', layer: 'structure', x: 144, y: 80, r: 27, label: 'West roof dormer removed' },
      { id: 'cl-2', layer: 'fixtures', x: 310, y: 112, r: 26, label: 'Atrium wall clock rim & hands altered' },
      { id: 'cl-3', layer: 'fixtures', x: 470, y: 144, r: 27, label: 'East alcove lamp shade recolored' },
      { id: 'cl-4', layer: 'details', x: 132, y: 266, r: 27, label: 'Reading lounge potted fig missing' },
      // +2 found in Shot #2 (completes fixtures layer): 1 fixtures (cl-5), 1 details (cl-6)
      { id: 'cl-5', layer: 'fixtures', x: 310, y: 240, r: 28, label: 'Librarian brass globe swapped for banker lamp' },
      { id: 'cl-6', layer: 'details', x: 318, y: 36, r: 25, label: 'Cupola weathervane pennant recolored' },
      // Remaining 2 in Shot #2 (1 structure cl-7, 1 details cl-8)
      { id: 'cl-7', layer: 'structure', x: 482, y: 258, r: 28, label: 'Garden wing arch window shuttered' },
      { id: 'cl-8', layer: 'details', x: 196, y: 162, r: 26, label: 'Upper folio book stack color shifted' },
    ],
  },
  {
    id: 'windmill-roastery',
    index: 2,
    plateCode: 'PLATE 3/4',
    title: 'Windmill Roastery',
    subtitle: 'Sail Loft, Hopper & Espresso Bar',
    difficulty: 'ELEVATED',
    revisions: [
      { id: 'wr-1', layer: 'structure', x: 170, y: 74, r: 28, label: 'Upper windmill vane slat missing' },
      { id: 'wr-2', layer: 'structure', x: 454, y: 112, r: 27, label: 'Roasting chimney cowl removed' },
      { id: 'wr-3', layer: 'structure', x: 126, y: 238, r: 27, label: 'Cellar porthole window squared' },
      { id: 'wr-4', layer: 'fixtures', x: 308, y: 162, r: 28, label: 'Copper bean hopper valve shifted' },
      { id: 'wr-5', layer: 'fixtures', x: 432, y: 258, r: 29, label: 'Espresso bar canopy stripes inverted' },
      { id: 'wr-6', layer: 'details', x: 244, y: 276, r: 26, label: 'Burlap coffee sack stencil changed' },
      { id: 'wr-7', layer: 'details', x: 368, y: 102, r: 25, label: 'Roast-house rooftop pigeon missing' },
      { id: 'wr-8', layer: 'details', x: 526, y: 268, r: 26, label: 'Terrace flower box blooms recolored' },
    ],
  },
  {
    id: 'botanical-pavilion',
    index: 3,
    plateCode: 'PLATE 4/4',
    title: 'Botanical Pavilion',
    subtitle: 'Domed Glass Conservatory & Fern Terraces',
    difficulty: 'MASTER AUDIT',
    revisions: [
      // 5 found in Shot #3: 1 structure (bp-1), 2 fixtures (bp-2, bp-3), 2 details (bp-4, bp-5)
      { id: 'bp-1', layer: 'structure', x: 310, y: 54, r: 26, label: 'Central dome finial orb missing' },
      { id: 'bp-2', layer: 'fixtures', x: 156, y: 176, r: 27, label: 'West iron wall lantern recolored' },
      { id: 'bp-3', layer: 'fixtures', x: 310, y: 242, r: 28, label: 'Octagonal fountain jet tier altered' },
      { id: 'bp-4', layer: 'details', x: 120, y: 274, r: 27, label: 'Terracotta lemon tree fruit missing' },
      { id: 'bp-5', layer: 'details', x: 492, y: 272, r: 27, label: 'Brass watering can swapped to cobalt' },
      // 5 remaining in Shot #3: 2 structure (bp-6, bp-7), 1 fixtures (bp-8), 2 details (bp-9, bp-10)
      { id: 'bp-6', layer: 'structure', x: 422, y: 102, r: 27, label: 'East clerestory glass rib removed' },
      { id: 'bp-7', layer: 'structure', x: 184, y: 256, r: 27, label: 'Left terrace balustrade post missing' },
      { id: 'bp-8', layer: 'fixtures', x: 446, y: 192, r: 28, label: 'Orchid specimen vitrine dome tinted' },
      { id: 'bp-9', layer: 'details', x: 368, y: 138, r: 26, label: 'Hanging fern basket ribbons changed' },
      { id: 'bp-10', layer: 'details', x: 244, y: 140, r: 26, label: 'Perched conservatory toucan missing' },
    ],
  },
];

export function getPlateById(id) {
  return PLATES.find((plate) => plate.id === id) ?? PLATES[0];
}

export function countTotalRevisions() {
  return PLATES.reduce((sum, plate) => sum + plate.revisions.length, 0);
}

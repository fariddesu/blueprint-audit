// BLUEPRINT AUDIT — make.fun program/v1 entrypoint (Node 22, standard library only).
// Copies game/ and screenshots/ into MAKEFUN_OUTPUT_DIR (or /output) and builds dossier.json
// using the unchanged vendored makefun-game.ts library. Never removes or recreates the
// output root directory itself so mounted grader /output roots always succeed.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const PROJECT_ROOT = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const GATE_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function clearDirectoryContents(dirPath: string): void {
  if (!existsSync(dirPath)) {
    mkdirSync(dirPath, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dirPath)) {
    rmSync(join(dirPath, entry), { recursive: true, force: true });
  }
}

function copyEntryAssets(srcRoot: string, outRoot: string): void {
  clearDirectoryContents(outRoot);

  const srcGame = join(srcRoot, 'game');
  const dstGame = join(outRoot, 'game');
  cpSync(srcGame, dstGame, { recursive: true });

  const srcShots = join(srcRoot, 'screenshots');
  const dstShots = join(outRoot, 'screenshots');
  mkdirSync(dstShots, { recursive: true });
  if (existsSync(srcShots)) {
    cpSync(srcShots, dstShots, { recursive: true });
  }
}

function run(): void {
  copyEntryAssets(PROJECT_ROOT, OUTPUT_DIR);
  try {
    const dossierBytes = buildDossier(OUTPUT_DIR, GATE_CAPS);
    writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossierBytes);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`BLUEPRINT AUDIT dossier refusal (${err.limit ?? 'rule'}): ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

run();

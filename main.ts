// Hartono household budget site (Node 22, standard library only).
// The site itself lives in app/ next to this file: plain static files a
// browser opens at app/index.html, with no build step and nothing fetched
// over the network. It is a family money dashboard for the Hartono
// household: a dashboard with the month's balance and spending at a
// glance, a transactions ledger for income and expenses, category
// budgets with progress against their monthly limits, savings goals
// with amounts saved toward a target, and a month planner that lays
// out the coming weeks. The content, styling and behaviour all live
// in app/; this program only hands the finished site in.
//
// Hand-in: copy app/ and screenshots/ beside this file into the
// output directory and write dossier.json there, the summary the
// judge reads (screenshots, first-load files and bytes, and source),
// using the vendored make.fun library. Leave
// vendor/makefun-frontend.ts untouched: the scorer expects
// dossier.json to match exactly what that library writes.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve it locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    total += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return total;
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps: only text_max_bytes shapes the bytes; the
// others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and
// directories in app/ or 16 MiB of app files).
const dossierPath = join(out, 'dossier.json');
writeFileSync(
  dossierPath,
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Short hand-in summary on stdout so a local run shows at a glance
// what actually went into the output folder.
const appFiles = countFiles(join(out, 'app'));
const shotDir = join(out, 'screenshots');
const shotFiles = existsSync(shotDir) ? readdirSync(shotDir).filter((name) => !name.startsWith('.')).length : 0;
const dossierBytes = statSync(dossierPath).size;
console.log(`household budget dossier: ${appFiles} app files, ${shotFiles} screenshots, dossier.json ${dossierBytes} bytes -> ${dossierPath}`);

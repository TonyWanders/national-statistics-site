// StatNaija: Nigeria in Numbers (Node 22, standard library only).
// The site is this directory's app/ folder: plain static files a browser
// opens at app/index.html (ES modules, CSS, no build step), its content
// held in its own files, with nothing it runs, styles or shows loading
// over the network. This program hands the site in: it copies app/ and
// screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads (the screenshots, the
// first load's files and bytes, and the source), with the vendored
// make.fun library. Leave vendor/makefun-frontend.ts as it is: the scorer
// requires dossier.json to be byte for byte what its own copy writes.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories
// in app/ or 16 MiB of app files: app/ counts beside /output's own
// 1000-entry cap, its screenshots/ and dossier.json).
const DOSSIER_TEXT_MAX_BYTES = 163840;
const DOSSIER_MAX_SCREENSHOTS = 4;
const DOSSIER_MAX_SCREENSHOT_BYTES = 262144;
const DOSSIER_APP_MAX_FILES = 993;
const DOSSIER_APP_MAX_BYTES = 16777216;

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: DOSSIER_TEXT_MAX_BYTES, screenshots: { max: DOSSIER_MAX_SCREENSHOTS, max_bytes: DOSSIER_MAX_SCREENSHOT_BYTES }, app_max_files: DOSSIER_APP_MAX_FILES, app_max_bytes: DOSSIER_APP_MAX_BYTES }),
);

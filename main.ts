// Nippon in Numbers — the hand-in program (Node 22, standard library only).
//
// The site itself is plain static files under app/: index.html, a stylesheet,
// ES modules and its own data. There is no build step and nothing is fetched
// over the network, so any static server can serve app/ as its root.
//
// This program hands the entry in. It copies app/ and screenshots/ from beside
// this file into the output directory and writes /output/dossier.json with the
// vendored make.fun library, exactly as the kit asks: the dossier is the
// summary the judge reads — the screenshots, the first load's files and bytes,
// and the site's own source. The vendored library file must stay unchanged,
// because the scorer rebuilds the dossier with its own copy and compares the
// two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the site, then the screenshots, then write the dossier from the copies
// so the dossier always describes exactly what was handed in.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps, as the starter states them: at most 4 screenshots,
// each at most 256 KiB; app/ at most 993 files and directories and 16 MiB;
// the dossier text at most 160 KiB. An entry past any cap is refused here
// with the library's own words, the same way the scorer would refuse it.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

// A one-line receipt on stdout (it never touches /output, so both grader runs
// still write identical bytes): what was handed in and how big the dossier is.
console.log(`handed in app/ and screenshots/ to ${out} (dossier.json: ${dossier.length} bytes)`);

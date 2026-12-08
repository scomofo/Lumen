# Lumen

Lumen is a visual atlas of cell biology: seven short lessons, and each one is built around a working model of the thing it teaches. You read a little, then you work the model — place things on a scale ruler, sort traits between two cell plans, decide which molecules may cross a membrane, trace a protein out of a cell, put the stages of respiration and of mitosis in order, build an mRNA strand base by base. Each lesson ends with a three-question check. Get all three right and the pass is saved in your browser.

It's React 19 + TanStack Start. All the lesson text, questions and model data live in `src/lib/course.ts` (and `src/lib/membrane.ts` for the membrane model). Progress is a small zustand store saved to `localStorage` (`lumen-progress-v1`) — no account, no database.

## Run it

```sh
npm ci
npm run dev   # Vite dev server, port 5173 by default
```

The dev server defaults to 5173 and the built preview to 4173, and each falls back to an available port if its first choice is taken. You can set the ports with `DEV_PORT` / `PORT` (dev), `PREVIEW_PORT` / `PORT` (preview), or `npm run dev -- --port 5300`. Use whichever URL Vite actually reports. The launch contract is in `AGENTS.project.md` and `docs/dev-launcher.md`.

## The seven stations

| # | Lesson | The station task |
| --- | --- | --- |
| 01 | **Scale** — how small a cell is | A logarithmic ruler from you (1.7 m) down to the DNA helix (2 nm): ten stops — heart, human egg, body cell, mitochondrion, bacterium, virus, ribosome, protein — each with its size and how many times shorter than you it is |
| 02 | **Two designs** — prokaryote and eukaryote | Sort eight traits (plasma membrane, ribosomes, nucleus, nucleoid, mitochondria, chromosome shapes, peptidoglycan wall) into Prokaryote / Eukaryote / Both, with a reason for each |
| 03 | **The membrane** — what may cross | Six molecules (oxygen, water, glucose, sodium ion, estrogen, starch) to place: crosses the lipids directly, needs a transport protein, or does not cross — over a drawn phospholipid bilayer |
| 04 | **Organelles** — rooms inside the cell | A clickable cell plate in animal and plant modes, covering 15 structures; in the lesson, a guided path traces a protein ribosome → rough ER → Golgi → membrane |
| 05 | **Energy** — from glucose to ATP | Put the stages of respiration in order from a scrambled pool, then say where each stage runs |
| 06 | **Information** — gene to protein | Build the mRNA from a template DNA strand (A–U, T–A, C–G, G–C), then choose the peptide it codes for from a codon table |
| 07 | **Division** — copying, then splitting | Order the phases of mitosis, matching phase drawings (chromosomes only) to the sentence that describes each |

The home page is the atlas itself: the organelle plate in free-explore mode, the station list with each check's status, a Continue link to the first unfinished station, and a reset for saved progress.

## How a lesson is put together

Every lesson has the same shape (`src/routes/lesson.$id.tsx`):

1. **Header** — the lede (what this is and why it matters) beside the body text (the actual biology, kept short and specific: 70S vs 80S ribosomes, cholesterol buffering membrane fluidity, surface-to-volume as the reason cells stay small).
2. **Station** — the interactive model described above, drawn with the lesson's own figures (`cell-art.tsx`, `cell-plate.tsx`, `membrane-plate.tsx`, `lesson-figures.tsx`).
3. **Knowledge check** — three multiple-choice questions, each with a "why" that explains the answer, right or wrong. All three correct passes the check; anything less tells you the plate and the bench are still there for another look. Passes are recorded per lesson in the browser.

The wording is careful about scope. Results are labelled *knowledge checks*, not demonstrated skill, and known simplifications are corrected in the text itself (water crosses directly *and* via aquaporins; mammalian mitochondrial ribosomes are 55S, not 70S). `docs/curriculum-corrections.md` records the October 2026 correction pass and the reasoning behind edits like these.

## Files

```
src/
├── routes/
│   ├── index.tsx           The atlas: explore plate + station list
│   └── lesson.$id.tsx      One route per lesson
├── lib/
│   ├── course.ts           Lessons, questions, organelles, scale data
│   ├── membrane.ts         Molecules and crossing rules for station 03
│   └── progress.ts         zustand progress store (persisted)
└── components/
    ├── stations/           One interactive model per lesson:
    │   scale-station.tsx     kinds-station.tsx    membrane-station.tsx
    │   organelle-station.tsx energy-station.tsx   dogma-station.tsx
    │   mitosis-station.tsx   phase-glyph.tsx (mitosis drawings)
    ├── cell-art.tsx / cell-plate.tsx   The clickable cell
    ├── membrane-plate.tsx    The bilayer figure
    ├── lesson-figures.tsx    Per-lesson figures, incl. the scale portraits
    ├── lesson-check.tsx      The three-question check
    ├── sequence-task.tsx     Shared ordering task (stations 05 and 07)
    └── top-bar.tsx / ui.tsx
docs/
├── curriculum-corrections.md   What the Oct 2026 correction pass changed, and how it was verified
├── lumen-visual-redesign.md
├── visual-style-pass.md
└── dev-launcher.md
scripts/                    Dev launcher, preview and check tools (shared scaffold)
```

The `src/lib/auth`, `src/lib/app-data` and most of `scripts/` are the shared App Builder scaffold the project was exported with; the atlas itself runs entirely in the browser.

## Quality checks

```sh
npm test            # node --test over scripts/**/*.test.mjs (includes
                    # scripts/curriculum.test.mjs), plus the app-data
                    # and auth TypeScript tests
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run check:auth  # auth-invariant check over the scaffold
```

The curriculum test runs the actual TypeScript course modules through the installed TypeScript compiler (`scripts/curriculum-loader.mjs`), so the lesson data is checked as shipped, not as a copy. The verification recorded for the correction pass — build, typecheck, lint, curriculum tests, and desktop/mobile render checks of both the dev server and the built output — is in `docs/curriculum-corrections.md`.

---

This project started as a Grok App Builder export.

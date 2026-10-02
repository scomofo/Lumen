# Lumen visual redesign

The atlas now uses layered, colored cell cutaways instead of monochrome outlines.
Shared organelle artwork also connects the atlas to the individual lessons.

## Changes

- Distinct nuclear envelopes and pores, chromatin, mitochondrial folds,
  chloroplast grana, Golgi cisternae, and ribosomes on rough ER.
- Plant cell wall and a large, clearly labeled central vacuole.
- A membrane cross-section with water-facing heads, inward-facing tails,
  cholesterol, a channel pore, and an outward-facing sugar chain.
- New diagrams for the two cell plans, respiration locations, and RNA export
  and translation; individual portraits for all ten scale examples.
- Mitosis previews show the same three chromosomes across all phases, with
  larger diagrams and colors that follow each chromosome into daughter cells.
- Wider desktop atlas, illustrated structure details, two-column lesson
  introductions and classification cards, and colored nucleotide tiles.
- Keyboard-selectable cell structures, visible selection states, reduced-motion
  support, and selection reset when a structure is absent from the other cell type.

The diagrams remain simplified and explicitly not to scale. Lesson content,
answers, grading, and flexible-port behavior are retained. Coordinates use stable
precision to avoid server/browser hydration differences. All illustration colors
are emitted as static CSS tokens, including colors referenced by gradient names.
The browser smoke check now reads branding from this repository's actual root.

## Validation

- Full `npm test`: 208 script tests and 55 application-data/auth tests pass.
- Typecheck and production build pass. Lint has no errors and retains one
  pre-existing warning in `src/lib/auth/use-current-user.ts`.
- Desktop browser checks at 1440 and 1280 pixels on dev and built output pass:
  cell keyboard selection, plant/animal switching, membrane toggles and all six
  classifications, eight cell-plan classifications, respiration and mitosis
  ordering, RNA transcription and peptide choice, secretory path, all ten scale
  portraits, SVG definitions, reduced motion, and horizontal overflow.
- Production smoke does not diverge from dev. Both have visible content,
  correct branding, matching auth configuration, and no app console/page errors.
- Playwright was used because `agent-browser` is unavailable. The environment
  blocks Google Fonts and the external Grok bridge; these two requests were
  fulfilled with empty CSS/JavaScript in the QA harness only. Screenshots use
  configured system font fallbacks. External font loading and Grok bridge
  behavior have not been verified here. No production requests are mocked.

This branch includes the pending share-card fixture isolation from PR #3 so the
complete test suite is green before that separate fix reaches main.

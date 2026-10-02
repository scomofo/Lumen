# Curriculum correction pass — 1 October 2026

## Summary of key revisions

Made the membrane activity ask about direct lipid permeability, with water accepted and aquaporins explained as an additional passive route. Conserved all three chromosome identities (using distinct lengths) from duplication through separation and cytokinesis. Corrected the universal organellar 70S claim, free-ribosome destinations, nuclear/bacterial chromosome scope and eukaryotic mRNA-processing scope. Clarified energy terms and ATP yields per glucose. Labelled saved results as knowledge checks rather than independently demonstrated skill.

All three repositories received a comment explaining the shared opaque-token fallback catch, removing its existing `no-empty` lint error without changing its behaviour.

## Edited curriculum

Edits are integrated into the learner-facing components and course data in this change. This is the correction pass approved after the review, not a new subject-matter expansion or certification of every scientific statement.

## Verification performed

- `npm run build`: passed. Database migration wrapper skipped because no external database is configured; these curricula run without a database.
- `npm run typecheck`: passed.
- `npm run lint`: no errors; pre-existing warnings remain.
- `node --test scripts/curriculum.test.mjs`: 3 focused checks passed, executing the actual TS/TSX source through the installed TypeScript compiler.
- Existing application-data and auth tests, run separately: 55 passed.
- Desktop (1280 × 800) and mobile (390 × 844) development and built-output render checks: visible content, no uncaught page errors or horizontal overflow. Screenshots visually inspected.
- Interactive acceptance used Playwright with a locally available Chromium binary because the repository’s expected browser download was unavailable and `agent-browser` was not installed. The Vite-only network-interface workaround was outside the repository and is not part of the change.

### Full-suite follow-up

At the original curriculum pass, eight share-card fixture tests failed in
`scripts/grok-pwa-plugin.test.mjs`. The same failures were reproduced in untouched
baseline source: generic fixtures accidentally read the app's real `site.json`
and `public/og.jpg`, replacing the expected fixture titles and placeholder cards.

The fixture-isolation follow-up resolves those failures by giving generic head
injection and streaming tests an empty temporary project directory. All existing
assertions remain. A separate integration check verifies the real app title and
custom card from both its workspace and its baked deployment snapshot.

`npm test` now passes: 208/208 script tests and 55/55
application-data/auth tests. The three share-card suites also pass from an
unrelated working directory (150/150 tests). Lint passes with existing warnings.
Production share-card code, site metadata, and images were unchanged by this fix.

## Scope and remaining questions

This pass is not an exhaustive accessibility audit, specialist scientific certification, or comprehensive source verification of every lesson. It does not establish independent learner mastery. Unsupported nuclides and ion configurations remain explicitly outside the verified model. The gold-foil model is qualitative and does not predict experimental percentages. Review the full curriculum again before adding new subject matter.

## Sources supporting substantive corrections

- KAERI [Argon-37 nuclide record](https://atom.kaeri.re.kr/cgi-bin/nuclide?nuc=Ar37): electron capture to chlorine-37.
- OpenStax [Bohr’s model of hydrogen](https://openstax.org/books/university-physics-volume-3/pages/6-4-bohrs-model-of-the-hydrogen-atom): simplified energy-level model and limitations.
- NCBI Bookshelf [Principles of Membrane Transport](https://www.ncbi.nlm.nih.gov/books/NBK26815/): the retrieved search extract states that water can diffuse through lipid bilayers; direct page retrieval was blocked by CAPTCHA.
- RCSB PDB [8OIN](https://www.rcsb.org/structure/8OIN): 55S mammalian mitochondrial ribosome.
- OpenStax [Cell Cycle](https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle): chromosome separation and daughter nuclei.
- KAERI [Carbon-14 nuclide record](https://atom.kaeri.re.kr/cgi-bin/nuclide?nuc=C14): beta-minus decay to nitrogen-14.
- OpenStax [Simple Machines](https://openstax.org/books/physics/pages/9-3-simple-machines): ideal force-distance trade and work conservation.

### Focused evidence

Source-data tests cover direct water permeability, transport-protein and blocked examples, all 21 question keys, and rendered chromosome shapes. Each pre-separation frame has three duplicated chromosomes of distinct lengths; each post-separation frame has two copies of every length. Browser acceptance visits all seven lesson routes and grades the six-molecule membrane activity 6/6 using the corrected water answer.

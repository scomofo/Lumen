import "./curriculum-loader.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
const { molecules } = await import("../src/lib/membrane.ts");
const { PhaseGlyph } = await import("../src/components/stations/phase-glyph.tsx");
const { lessons } = await import("../src/lib/course.ts");
test("direct membrane permeability accepts water without excluding aquaporins", () => {
  assert.equal(molecules.find((m) => m.id === "water").answer, "free");
  assert.match(molecules.find((m) => m.id === "water").why, /additional/);
  assert.equal(molecules.find((m) => m.id === "sodium").answer, "protein");
  assert.equal(molecules.find((m) => m.id === "starch").answer, "blocked");
});
test("all mitosis stages conserve the three chromosome identities", () => {
  for (const phase of ["prophase", "metaphase", "anaphase", "telophase", "cytokinesis"]) {
    const html = renderToStaticMarkup(React.createElement(PhaseGlyph, { phase }));
    const paths = [...html.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
    if (["prophase", "metaphase"].includes(phase)) {
      for (const length of [7, 5, 3])
        assert.equal(
          paths.filter((p) => p === `M-4 ${-length} L4 ${length} M4 ${-length} L-4 ${length}`)
            .length,
          1,
          phase,
        );
    } else {
      for (const length of [7, 5, 3])
        assert.equal(paths.filter((p) => p === `M0 ${-length} L0 ${length}`).length, 2, phase);
    }
  }
});
test("every lesson check has an in-range key and explained answer", () => {
  assert.equal(lessons.length, 7);
  assert.equal(lessons.flatMap((l) => l.questions).length, 21);
  for (const lesson of lessons)
    for (const q of lesson.questions) {
      assert.ok(q.answer >= 0 && q.answer < q.choices.length);
      assert.ok(q.why.length > 20);
    }
});

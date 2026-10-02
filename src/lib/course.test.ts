import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  lessons,
  organelles,
  scales,
  shorterThanYou,
  getLesson,
} from "./course.ts";
import { molecules, gates } from "./membrane.ts";

const nonEmpty = (value: string) => typeof value === "string" && value.trim().length > 0;

describe("lessons", () => {
  it("every lesson has complete metadata", () => {
    assert.ok(lessons.length > 0);
    for (const lesson of lessons) {
      for (const field of ["id", "n", "title", "kicker", "lede", "body"] as const) {
        assert.ok(nonEmpty(lesson[field]), `lesson ${lesson.id}: ${field} is empty`);
      }
    }
  });

  it("lesson ids are unique and getLesson resolves them all", () => {
    const ids = lessons.map((lesson) => lesson.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) {
      assert.equal(getLesson(id)?.id, id);
    }
  });
});

describe("questions", () => {
  it("every question is well-formed", () => {
    let count = 0;
    for (const lesson of lessons) {
      assert.ok(lesson.questions.length > 0, `lesson ${lesson.id} has no questions`);
      for (const question of lesson.questions) {
        count += 1;
        assert.ok(nonEmpty(question.prompt), `lesson ${lesson.id}: empty prompt`);
        assert.ok(question.choices.length >= 2, `lesson ${lesson.id}: fewer than 2 choices`);
        for (const choice of question.choices) {
          assert.ok(nonEmpty(choice), `lesson ${lesson.id}: empty choice`);
        }
        assert.ok(
          Number.isInteger(question.answer) &&
            question.answer >= 0 &&
            question.answer < question.choices.length,
          `lesson ${lesson.id}: answer index ${question.answer} out of range`,
        );
        assert.ok(nonEmpty(question.why), `lesson ${lesson.id}: empty explanation`);
        assert.equal(
          new Set(question.choices.map((c) => c.trim())).size,
          question.choices.length,
          `lesson ${lesson.id}: duplicate choices`,
        );
      }
    }
    assert.ok(count > 0);
  });
});

describe("organelles", () => {
  it("every organelle references a real lesson and is complete", () => {
    const lessonIds = new Set(lessons.map((lesson) => lesson.id));
    assert.ok(organelles.length > 0);
    for (const organelle of organelles) {
      assert.ok(nonEmpty(organelle.id));
      assert.ok(nonEmpty(organelle.name), `organelle ${organelle.id}: empty name`);
      assert.ok(
        lessonIds.has(organelle.lesson),
        `organelle ${organelle.id}: unknown lesson ${organelle.lesson}`,
      );
      assert.ok(nonEmpty(organelle.job), `organelle ${organelle.id}: empty job`);
      assert.ok(nonEmpty(organelle.note), `organelle ${organelle.id}: empty note`);
      assert.ok(organelle.modes.length > 0, `organelle ${organelle.id}: no modes`);
      for (const mode of organelle.modes) {
        assert.ok(mode === "animal" || mode === "plant", `organelle ${organelle.id}: bad mode`);
      }
    }
  });
});

describe("scales", () => {
  it("stops run from human to DNA, strictly descending", () => {
    assert.ok(scales.length >= 2);
    assert.equal(scales[0].id, "human");
    assert.equal(scales[scales.length - 1].id, "dna");
    for (const stop of scales) {
      assert.ok(nonEmpty(stop.id));
      assert.ok(nonEmpty(stop.label), `scale ${stop.id}: empty label`);
      assert.ok(nonEmpty(stop.size), `scale ${stop.id}: empty size`);
      assert.ok(stop.meters > 0, `scale ${stop.id}: non-positive meters`);
      assert.ok(nonEmpty(stop.note), `scale ${stop.id}: empty note`);
    }
    for (let i = 1; i < scales.length; i++) {
      assert.ok(
        scales[i].meters < scales[i - 1].meters,
        `scales not descending at ${scales[i].id}`,
      );
    }
  });

  it("shorterThanYou describes every stop", () => {
    for (const stop of scales) {
      assert.ok(nonEmpty(shorterThanYou(stop.meters)), `scale ${stop.id}: empty comparison`);
    }
    assert.equal(shorterThanYou(1.7), "This is you.");
  });
});

describe("membrane", () => {
  it("every molecule has a valid gate answer and hint", () => {
    const gateIds = new Set(gates.map((gate) => gate.id));
    assert.ok(molecules.length > 0);
    for (const molecule of molecules) {
      assert.ok(nonEmpty(molecule.name));
      assert.ok(nonEmpty(molecule.hint), `molecule ${molecule.id}: empty hint`);
      assert.ok(gateIds.has(molecule.answer), `molecule ${molecule.id}: bad gate`);
      assert.ok(nonEmpty(molecule.why), `molecule ${molecule.id}: empty explanation`);
    }
  });
});

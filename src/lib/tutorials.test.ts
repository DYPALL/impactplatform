import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { ASSESSMENT_TUTORIALS, tutorialStepIndex } from "./tutorials";

describe("Four-step tutorial navigation", () => {
  it("provides exactly four distinct tutorial entries", () => {
    assert.equal(ASSESSMENT_TUTORIALS.length, 4);
    assert.equal(new Set(ASSESSMENT_TUTORIALS.map((step) => step.id)).size, 4);
  });
  it("opens each card's own tutorial index", () => {
    for (const index of [0, 1, 2, 3]) assert.equal(tutorialStepIndex(index), index);
  });
  it("keeps navigation inside the four steps for stale or invalid entries", () => {
    assert.equal(tutorialStepIndex(4), 3);
    assert.equal(tutorialStepIndex(-1), 0);
    assert.equal(tutorialStepIndex(Number.NaN), 0);
  });
});
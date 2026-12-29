const assert = require("node:assert/strict");
const { test } = require("node:test");
const { canStartLesson, createQuizQueue, shuffle } = require("../js/quiz-utils.js");

test("shuffle returns a reordered copy without losing or mutating questions", () => {
  const questions = ["a", "b", "c", "d"];
  const shuffled = shuffle(questions, () => 0);

  assert.deepEqual(shuffled, ["b", "c", "d", "a"]);
  assert.deepEqual(questions, ["a", "b", "c", "d"]);
});

test("every quiz queue is shuffled before its questions are prepared", () => {
  const prepared = createQuizQueue([1, 2, 3], (question) => question * 10, () => 0);

  assert.deepEqual(prepared, [20, 30, 10]);
});

test("lessons cannot start without a remaining heart", () => {
  assert.equal(canStartLesson(0), false);
  assert.equal(canStartLesson(1), true);
  assert.equal(canStartLesson(Number.NaN), false);
});

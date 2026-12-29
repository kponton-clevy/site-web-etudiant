(function (root, factory) {
  const utils = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = utils;
  root.BinfoQuizUtils = utils;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function shuffle(items, random = Math.random) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function createQuizQueue(questions, prepareQuestion, random = Math.random) {
    return shuffle(questions, random).map(prepareQuestion);
  }

  function canStartLesson(hearts) {
    return Number.isFinite(hearts) && hearts > 0;
  }

  return { canStartLesson, createQuizQueue, shuffle };
});

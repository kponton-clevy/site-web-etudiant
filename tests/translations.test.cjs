const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

function loadData() {
  const context = {
    window: {
      BinfoData: {
        questions: { s1: {}, s2: {}, s3: {}, s4: {}, s5: {} }
      }
    }
  };
  for (const file of [
    "../data/registry.js",
    "../data/sem1.js",
    "../data/sem2.js",
    "../data/sem3.js",
    "../data/sem4.js",
    "../data/sem5.js",
    "../data/en.js"
  ]) {
    const source = fs.readFileSync(path.join(__dirname, file), "utf8");
    vm.runInNewContext(source, context);
  }
  return context.window;
}

const latexMath = /\$\$[\s\S]+?\$\$|\$(?:\\.|[^$])+\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g;
const htmlTags = /<\/?[A-Za-z][A-Za-z0-9]*(?:\s+[^<>]*?)?\s*\/?>/g;
const indexedMath = /[A-Za-zΑ-ω](?:_[A-Za-z0-9]+|\d+|[₀-₉](?:,[₀-₉]+)*|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)(?![A-Za-z0-9₀-₉]|,(?=\d))/g;
const numericSuperscripts = /\d+[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻´]+/g;
const mathSymbols = /[=<>≤≥≠≈≡≅∼∈∉⊂⊆⊃⊇∪∩∧∨¬⇒⇔∀∃∑∏∫√±∓+×÷−ℝℕℤℚℂℙ∅]|(?<=\s)-(?=\s)/g;
const mathNumbers = /\d+(?:[.,]\d+)?/g;

function mathNumberTokens(value, counterpart) {
  let normalized = value
    .replace(/\b\d{1,3}(?:[ ,.]\d{3})+(?!\d)\b/g, (number) => number.replace(/[ ,.]/g, ""))
    .replace(/(?<![-\p{L}])deux(?!\p{L})/giu, "2")
    .replace(/\bexactement un\b|\bune fois\b/gi, "1");
  if (/\b1\b|exactement un\b|\bune fois\b/i.test(counterpart)) {
    normalized = normalized.replace(/\bonce\b|\bexactly one\b/gi, "1");
  }
  if (/\b2\b/.test(counterpart)) {
    normalized = normalized.replace(/\b(?:twice|two)\b/gi, "2");
  }
  if (/(?<![-\p{L}])deux(?!\p{L})/iu.test(counterpart)) {
    normalized = normalized.replace(/\b(?:twice|two|both)\b/gi, "2");
  }
  if (/\bpar deux\b/i.test(counterpart)) {
    normalized = normalized.replace(/\b(?:halving|half)\b/gi, "2");
  }
  return normalized
    .match(mathNumbers)
    ?.map((number) => number.replace(",", ".")) || [];
}

function mathNotation(value, counterpart) {
  return {
    formulas: value.match(latexMath) || [],
    html: value.match(htmlTags) || [],
    indexedVariables: value.match(indexedMath) || [],
    numericSuperscripts: value.match(numericSuperscripts) || [],
    symbols: value.match(mathSymbols) || [],
    numbers: mathNumberTokens(value, counterpart)
  };
}

function assertMathPreserved(source, translated, location) {
  if (typeof source === "string") {
    assert.deepEqual(mathNotation(source, translated), mathNotation(translated, source), location);
    return;
  }
  if (Array.isArray(source)) {
    assert.ok(Array.isArray(translated), location);
    assert.equal(translated.length, source.length, location);
    source.forEach((value, index) => assertMathPreserved(value, translated[index], `${location}[${index}]`));
    return;
  }
  if (source && typeof source === "object") {
    assert.ok(translated && typeof translated === "object", location);
    for (const key of Object.keys(source)) {
      if (key !== "source" && key !== "unit" && key in translated) {
        assertMathPreserved(source[key], translated[key], `${location}.${key}`);
      }
    }
  }
}
test("English data covers every registry item and question field", () => {
  const { BinfoData, BinfoTranslations } = loadData();
  let total = 0;

  for (const semester of BinfoData.semesters) {
    const translatedSemester = BinfoTranslations.registry[semester.id];
    assert.ok(translatedSemester.name);
    assert.ok(translatedSemester.desc);

    for (const subject of semester.subjects) {
      const translatedSubject = translatedSemester.subjects[subject.id];
      assert.ok(translatedSubject.name);
      assert.ok(translatedSubject.desc);
      const questions = BinfoData.questions[semester.id][subject.id];
      const translations = BinfoTranslations.questions[semester.id][subject.id];
      assert.equal(translations.length, questions.length);

      questions.forEach((question, index) => {
        const translated = translations[index];
        assert.ok(translated.question, `${semester.id}/${subject.id}/${index} question`);
        assert.ok(translated.unit, `${semester.id}/${subject.id}/${index} unit`);
        assert.ok(translated.source, `${semester.id}/${subject.id}/${index} source`);

        for (const field of ["options", "answer", "pairs"]) {
          if (typeof question[field] === "string") {
            assert.equal(typeof translated[field], "string", `${semester.id}/${subject.id}/${index} ${field}`);
          }
          if (!Array.isArray(question[field]) || !question[field].some((item) => typeof item === "string")) continue;
          assert.ok(Array.isArray(translated[field]), `${semester.id}/${subject.id}/${index} ${field}`);
          assert.equal(translated[field].length, question[field].length);
        }
        for (const field of ["hint", "explanation"]) {
          if (question[field]) assert.ok(translated[field], `${semester.id}/${subject.id}/${index} ${field}`);
        }
        total++;
      });
    }
  }

  assert.ok(total > 0);
});

test("English translations preserve mathematical notation", () => {
  const { BinfoData, BinfoTranslations } = loadData();

  for (const semester of BinfoData.semesters) {
    for (const subject of semester.subjects) {
      const questions = BinfoData.questions[semester.id][subject.id];
      const translations = BinfoTranslations.questions[semester.id][subject.id];
      questions.forEach((question, index) => {
        assertMathPreserved(
          question,
          translations[index],
          `${semester.id}/${subject.id}/${index}`
        );
      });
    }
  }
});

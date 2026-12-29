const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

function createI18n() {
  const context = {
    window: {
      BinfoUiEnglish: {
        "Afficher toutes les questions": "Show all questions"
      }
    }
  };
  const source = fs.readFileSync(path.join(__dirname, "../js/i18n.js"), "utf8");
  vm.runInNewContext(source, context);
  return context.window.BinfoI18n;
}

test("UI translations cover exact phrases and dynamic counts", () => {
  const i18n = createI18n();

  assert.equal(i18n.translateText("Afficher toutes les questions"), "Show all questions");
  assert.equal(i18n.translateText("Encore 12 XP pour valider ta journée."), "Earn 12 more XP to reach today's goal.");
  assert.equal(i18n.translateText("Unité 3 • Calculus"), "Unit 3 • Calculus");
});

test("language choice labels remain unchanged", () => {
  const i18n = createI18n();

  assert.equal(i18n.translateText("🇫🇷 Français"), "🇫🇷 Français");
  assert.equal(i18n.translateText("🇬🇧 English"), "🇬🇧 English");
});

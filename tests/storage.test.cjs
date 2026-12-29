const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

function createStorage() {
  let saved = null;
  const context = {
    window: {},
    localStorage: {
      getItem: () => saved,
      setItem: (_key, value) => { saved = value; }
    },
    console,
    Date
  };
  const source = fs.readFileSync(path.join(__dirname, "../js/storage.js"), "utf8");
  vm.runInNewContext(source, context);
  return context.window.BinfoStorage;
}

test("language preference is saved and retained when resetting progress", () => {
  const storage = createStorage();

  assert.equal(storage.getState().language, null);
  storage.update({ language: "en", xp: 120 });
  storage.resetAll();

  assert.equal(storage.getState().language, "en");
  assert.equal(storage.getState().xp, 0);
});

test("importing a legacy backup preserves the current language choice", () => {
  const storage = createStorage();
  storage.update({ language: "en" });

  storage.importBackup({
    format: "binfolingo-progress",
    schemaVersion: 1,
    state: { xp: 20 }
  });

  assert.equal(storage.getState().language, "en");
  assert.equal(storage.getState().xp, 20);
});

test("lesson lives cannot underflow and training refills by two up to the cap", () => {
  const storage = createStorage();

  for (let count = 0; count < 7; count++) storage.loseHeart();
  assert.equal(storage.getState().hearts, 0);
  assert.equal(storage.refillHearts(), 2);
  assert.equal(storage.refillHearts(10), 5);
});

/* ==========================================================================
   BinfoLingo — Persistent Progress & Gamification Storage (localStorage)
   ========================================================================== */
(function () {
  const KEY = "binfolingo_state_v1";
  const SCHEMA_VERSION = 2;
  const REVIEW_INTERVALS = [1, 3, 7, 14, 30];
  const DAY_MS = 24 * 60 * 60 * 1000;

  function isRecord(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function validId(value) {
    return typeof value === "string" && value.length > 0 && value.length <= 256 &&
      value !== "__proto__" && value !== "constructor" && value !== "prototype";
  }

  function boundedNumber(value, fallback, min = 0, max = Number.MAX_SAFE_INTEGER) {
    return typeof value === "number" && Number.isFinite(value)
      ? Math.min(max, Math.max(min, value))
      : fallback;
  }

  function normalizeBooleanMap(value) {
    const result = {};
    if (!isRecord(value)) return result;
    for (const [id, enabled] of Object.entries(value)) {
      if (validId(id) && enabled === true) result[id] = true;
    }
    return result;
  }

  function normalizeCompletedLessons(value) {
    const result = {};
    if (!isRecord(value)) return result;
    for (const [id, entry] of Object.entries(value)) {
      if (!validId(id) || !isRecord(entry)) continue;
      result[id] = {
        bestAccuracy: boundedNumber(entry.bestAccuracy, 0, 0, 100),
        completions: Math.floor(boundedNumber(entry.completions, 0)),
        lastAt: boundedNumber(entry.lastAt, 0)
      };
    }
    return result;
  }

  function normalizeReviewSchedule(value) {
    const result = {};
    if (!isRecord(value)) return result;
    for (const [id, entry] of Object.entries(value)) {
      if (!validId(id) || !isRecord(entry)) continue;
      result[id] = {
        box: Math.floor(boundedNumber(entry.box, 0, 0, REVIEW_INTERVALS.length)),
        dueAt: boundedNumber(entry.dueAt, Date.now()),
        lastReviewedAt: boundedNumber(entry.lastReviewedAt, 0),
        intervalDays: boundedNumber(entry.intervalDays, 0, 0, REVIEW_INTERVALS[REVIEW_INTERVALS.length - 1])
      };
    }
    return result;
  }

  function normalizeMistakes(value) {
    if (!Array.isArray(value)) return [];
    return value
      .filter((item) => isRecord(item) && validId(item.id) && validId(item.subjectId) && validId(item.semesterId))
      .slice(0, 500)
      .map((item) => ({
        id: item.id,
        subjectId: item.subjectId,
        semesterId: item.semesterId,
        missedAt: boundedNumber(item.missedAt, Date.now())
      }));
  }

  function normalizeExamResults(value) {
    if (!Array.isArray(value)) return [];
    return value
      .filter((item) => isRecord(item))
      .slice(-50)
      .map((item) => ({
        accuracy: boundedNumber(item.accuracy, 0, 0, 100),
        correct: Math.floor(boundedNumber(item.correct, 0)),
        total: Math.floor(boundedNumber(item.total, 0)),
        durationMinutes: Math.floor(boundedNumber(item.durationMinutes, 0, 0, 1440)),
        completedAt: boundedNumber(item.completedAt, Date.now())
      }));
  }

  function normalizeState(candidate) {
    const defaults = defaultState();
    if (!isRecord(candidate)) return defaults;
    const semester = /^s[1-5]$/.test(candidate.activeSemester) ? candidate.activeSemester : defaults.activeSemester;
    const sourceFilter = ["all", "real", "generated"].includes(candidate.sourceFilter)
      ? candidate.sourceFilter
      : defaults.sourceFilter;
    return {
      ...defaults,
      schemaVersion: SCHEMA_VERSION,
      onboarded: typeof candidate.onboarded === "boolean" ? candidate.onboarded : defaults.onboarded,
      language: ["fr", "en"].includes(candidate.language) ? candidate.language : null,
      activeSemester: semester,
      activeSubject: validId(candidate.activeSubject) ? candidate.activeSubject : defaults.activeSubject,
      xp: Math.floor(boundedNumber(candidate.xp, defaults.xp)),
      dailyXp: Math.floor(boundedNumber(candidate.dailyXp, defaults.dailyXp)),
      dailyGoal: Math.floor(boundedNumber(candidate.dailyGoal, defaults.dailyGoal, 1, 10000)),
      lastStudyDate: typeof candidate.lastStudyDate === "string" ? candidate.lastStudyDate : null,
      streak: Math.floor(boundedNumber(candidate.streak, defaults.streak)),
      hearts: Math.floor(boundedNumber(candidate.hearts, defaults.hearts, 0, defaults.maxHearts)),
      maxHearts: defaults.maxHearts,
      sound: typeof candidate.sound === "boolean" ? candidate.sound : defaults.sound,
      theme: ["light", "dark"].includes(candidate.theme) ? candidate.theme : defaults.theme,
      sourceFilter,
      completedLessons: normalizeCompletedLessons(candidate.completedLessons),
      answeredCorrectIds: normalizeBooleanMap(candidate.answeredCorrectIds),
      answeredRealIds: normalizeBooleanMap(candidate.answeredRealIds),
      mistakes: normalizeMistakes(candidate.mistakes),
      unlockedBadges: normalizeBooleanMap(candidate.unlockedBadges),
      perfectLessons: Math.floor(boundedNumber(candidate.perfectLessons, defaults.perfectLessons)),
      totalAnswered: Math.floor(boundedNumber(candidate.totalAnswered, defaults.totalAnswered)),
      totalCorrect: Math.floor(boundedNumber(candidate.totalCorrect, defaults.totalCorrect)),
      lessonsCompletedCount: Math.floor(boundedNumber(candidate.lessonsCompletedCount, defaults.lessonsCompletedCount)),
      favoriteIds: normalizeBooleanMap(candidate.favoriteIds),
      reviewSchedule: normalizeReviewSchedule(candidate.reviewSchedule),
      examResults: normalizeExamResults(candidate.examResults)
    };
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function defaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      onboarded: false,
      language: null,
      activeSemester: "s1",
      activeSubject: "maths_discretes_1",
      xp: 0,
      dailyXp: 0,
      dailyGoal: 50,
      lastStudyDate: null,
      streak: 0,
      hearts: 5,
      maxHearts: 5,
      sound: true,
      theme: "light",
      sourceFilter: "all", // "all" | "real" | "generated"
      completedLessons: {}, // { lessonKey: { bestAccuracy, completions, lastAt } }
      answeredCorrectIds: {}, // { questionId: true }
      answeredRealIds: {}, // { questionId: true }
      mistakes: [], // [{ id, subjectId, semesterId, missedAt }]
      unlockedBadges: {}, // { badgeId: true }
      perfectLessons: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      lessonsCompletedCount: 0,
      favoriteIds: {},
      reviewSchedule: {},
      examResults: []
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = normalizeState(parsed);
      // Reset daily XP if new day
      const today = todayStr();
      if (merged.lastStudyDate !== today) {
        merged.dailyXp = 0;
        if (merged.lastStudyDate && merged.lastStudyDate !== yesterdayStr()) {
          merged.streak = 0;
        }
      }
      return merged;
    } catch (error) {
      console.error("Impossible de lire la progression locale :", error);
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Impossible d'enregistrer la progression locale :", error);
      throw error;
    }
  }

  function createBackup() {
    return {
      format: "binfolingo-progress",
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      state: JSON.parse(JSON.stringify(state))
    };
  }

  function validateBackup(payload) {
    if (
      !isRecord(payload) ||
      payload.format !== "binfolingo-progress" ||
      ![1, SCHEMA_VERSION].includes(payload.schemaVersion) ||
      !isRecord(payload.state)
    ) {
      throw new Error("Le fichier ne contient pas une sauvegarde BinfoLingo valide.");
    }
    return normalizeState(payload.state);
  }

  const BADGES = [
    { id: "first_lesson", icon: "🌱", title: "Premier pas", desc: "Termine ta première leçon" },
    { id: "xp_100", icon: "⚡", title: "Éclair de génie", desc: "Atteins 100 XP cumulés" },
    { id: "xp_500", icon: "🚀", title: "Fusée BINFO", desc: "Atteins 500 XP cumulés" },
    { id: "perfect", icon: "💎", title: "Sans faute", desc: "Réussis une leçon à 100 %" },
    { id: "streak_3", icon: "🔥", title: "Série en feu", desc: "Garde une série de 3 jours" },
    { id: "real_15", icon: "🎓", title: "Chasseur d'annales", desc: "Maîtrise 15 vraies questions d'examen" },
    { id: "real_50", icon: "🏆", title: "Archiviste d'or", desc: "Maîtrise 50 vraies questions d'examen" },
    { id: "multi_sem", icon: "🧭", title: "Explorateur", desc: "Complète des leçons dans 2 semestres différents" }
  ];

  function checkBadges() {
    const newly = [];
    const realCount = Object.keys(state.answeredRealIds).length;
    const semSet = new Set(
      Object.keys(state.completedLessons).map((k) => k.split("::")[0])
    );

    const rules = {
      first_lesson: state.lessonsCompletedCount >= 1,
      xp_100: state.xp >= 100,
      xp_500: state.xp >= 500,
      perfect: state.perfectLessons >= 1,
      streak_3: state.streak >= 3,
      real_15: realCount >= 15,
      real_50: realCount >= 50,
      multi_sem: semSet.size >= 2
    };

    BADGES.forEach((b) => {
      if (rules[b.id] && !state.unlockedBadges[b.id]) {
        state.unlockedBadges[b.id] = true;
        newly.push(b);
      }
    });
    if (newly.length) save();
    return newly;
  }

  function touchStudyDay() {
    const today = todayStr();
    if (state.lastStudyDate === today) return;
    if (state.lastStudyDate === yesterdayStr()) {
      state.streak += 1;
    } else {
      state.streak = Math.max(1, state.streak || 0);
      if (state.lastStudyDate !== yesterdayStr()) state.streak = 1;
    }
    state.lastStudyDate = today;
  }

  window.BinfoStorage = {
    BADGES,
    getState() {
      return state;
    },
    REVIEW_INTERVALS,
    update(patch) {
      Object.assign(state, patch);
      save();
      return state;
    },
    toggleFavorite(questionId) {
      if (!validId(questionId)) throw new Error("Identifiant de question invalide.");
      if (state.favoriteIds[questionId]) {
        delete state.favoriteIds[questionId];
      } else {
        state.favoriteIds[questionId] = true;
      }
      save();
      return Boolean(state.favoriteIds[questionId]);
    },
    getDueReviewIds(now = Date.now()) {
      return Object.entries(state.reviewSchedule)
        .filter(([, entry]) => entry.dueAt <= now)
        .map(([id]) => id);
    },
    createBackup,
    validateBackup,
    importBackup(payload) {
      const imported = validateBackup(payload);
      if (!imported.language) imported.language = state.language;
      if (imported.lastStudyDate !== todayStr()) {
        imported.dailyXp = 0;
        if (imported.lastStudyDate && imported.lastStudyDate !== yesterdayStr()) imported.streak = 0;
      }
      try {
        localStorage.setItem(KEY, JSON.stringify(imported));
      } catch (error) {
        console.error("Impossible d'importer la progression locale :", error);
        throw error;
      }
      state = imported;
      return state;
    },
    recordAnswer(q, isCorrect, semesterId, subjectId) {
      touchStudyDay();
      state.totalAnswered += 1;
      if (isCorrect) {
        state.totalCorrect += 1;
        state.answeredCorrectIds[q.id] = true;
        if (!q.isGenerated) state.answeredRealIds[q.id] = true;
        state.mistakes = state.mistakes.filter((m) => m.id !== q.id);
        const schedule = state.reviewSchedule[q.id];
        if (schedule) {
          schedule.box = Math.min(schedule.box + 1, REVIEW_INTERVALS.length);
          schedule.intervalDays = REVIEW_INTERVALS[schedule.box - 1];
          schedule.lastReviewedAt = Date.now();
          schedule.dueAt = schedule.lastReviewedAt + schedule.intervalDays * DAY_MS;
        }
      } else {
        if (!state.mistakes.some((m) => m.id === q.id)) {
          state.mistakes.unshift({
            id: q.id,
            subjectId,
            semesterId,
            missedAt: Date.now()
          });
        }
        state.reviewSchedule[q.id] = {
          box: 0,
          dueAt: Date.now(),
          lastReviewedAt: Date.now(),
          intervalDays: 0
        };
      }
      save();
    },
    completeExam(result) {
      state.examResults.push({
        accuracy: boundedNumber(result.accuracy, 0, 0, 100),
        correct: Math.floor(boundedNumber(result.correct, 0)),
        total: Math.floor(boundedNumber(result.total, 0)),
        durationMinutes: Math.floor(boundedNumber(result.durationMinutes, 0, 0, 1440)),
        completedAt: Date.now()
      });
      state.examResults = state.examResults.slice(-50);
      state.xp += Math.max(0, Math.floor(boundedNumber(result.xpEarned, 0)));
      state.dailyXp += Math.max(0, Math.floor(boundedNumber(result.xpEarned, 0)));
      touchStudyDay();
      const newBadges = checkBadges();
      save();
      return newBadges;
    },
    loseHeart() {
      state.hearts = Math.max(0, state.hearts - 1);
      save();
      return state.hearts;
    },
    refillHearts(amount = 2) {
      const refill = Number.isFinite(amount) ? Math.max(0, Math.floor(amount)) : 0;
      state.hearts = Math.min(state.maxHearts, state.hearts + refill);
      save();
      return state.hearts;
    },
    completeLesson(lessonKey, xpEarned, accuracy, isPerfect) {
      touchStudyDay();
      state.xp += xpEarned;
      state.dailyXp += xpEarned;
      state.lessonsCompletedCount += 1;
      if (isPerfect) state.perfectLessons += 1;
      if (lessonKey) {
        const prev = state.completedLessons[lessonKey] || { bestAccuracy: 0, completions: 0 };
        state.completedLessons[lessonKey] = {
          bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
          completions: prev.completions + 1,
          lastAt: Date.now()
        };
      }
      const newBadges = checkBadges();
      save();
      return newBadges;
    },
    removeMistake(qId) {
      state.mistakes = state.mistakes.filter((m) => m.id !== qId);
      save();
    },
    resetAll() {
      const language = state.language;
      state = { ...defaultState(), language };
      save();
      return state;
    }
  };
})();

/* ==========================================================================
   BinfoLingo — Persistent Progress & Gamification Storage (localStorage)
   ========================================================================== */
(function () {
  const KEY = "binfolingo_state_v1";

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
      onboarded: false,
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
      lessonsCompletedCount: 0
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaultState(), parsed);
      // Reset daily XP if new day
      const today = todayStr();
      if (merged.lastStudyDate !== today) {
        merged.dailyXp = 0;
        if (merged.lastStudyDate && merged.lastStudyDate !== yesterdayStr()) {
          merged.streak = 0;
        }
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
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
    update(patch) {
      Object.assign(state, patch);
      save();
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
      } else {
        if (!state.mistakes.some((m) => m.id === q.id)) {
          state.mistakes.unshift({
            id: q.id,
            subjectId,
            semesterId,
            missedAt: Date.now()
          });
        }
      }
      save();
    },
    loseHeart() {
      state.hearts = Math.max(0, state.hearts - 1);
      save();
      return state.hearts;
    },
    refillHearts(amount = 5) {
      state.hearts = Math.min(state.maxHearts, state.hearts + amount);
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
      // Small heart bonus on finishing a practice/review lesson
      const newBadges = checkBadges();
      save();
      return newBadges;
    },
    removeMistake(qId) {
      state.mistakes = state.mistakes.filter((m) => m.id !== qId);
      save();
    },
    resetAll() {
      state = defaultState();
      save();
      return state;
    }
  };
})();

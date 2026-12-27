/* ==========================================================================
   BinfoLingo — Main Application & Duolingo Quiz Engine
   ========================================================================== */
(function () {
  const appEl = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastRoot = document.getElementById("toast-root");

  const PRAISE = ["Bravo !", "Excellent !", "Impeccable !", "Bien joué !", "Tu gères !", "Parfait !", "Génie !"];
  const ENCOURAGE = ["Pas tout à fait…", "Presque !", "Oups, bonne tentative !", "Retiens bien celle-ci !"];
  const LESSON_SIZE = 5;
  const PATH_OFFSETS = ["offset-center", "offset-mid-left", "offset-left", "offset-mid-left", "offset-center", "offset-mid-right", "offset-right", "offset-mid-right"];
  const UNIT_COLORS = [
    ["#58CC02", "#46A302"],
    ["#1CB0F6", "#1899D6"],
    ["#CE82FF", "#A552DB"],
    ["#FF9600", "#DC7F00"],
    ["#00CD9C", "#00A37C"],
    ["#FF86D0", "#E062AD"]
  ];

  // Runtime UI state
  let ui = {
    view: "learn", // "learn" | "subjects" | "practice" | "badges" | "quiz" | "complete"
    catalogSemester: null,
    quiz: null,
    lastResult: null,
    modal: null
  };

  /* ----------------------------------------------------------------------
     Helpers & Data Indexing
     ---------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeText(s) {
    return String(s ?? "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/,/g, ".")
      .replace(/\s+/g, " ")
      .replace(/[.!?]+$/, "");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showToast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    toastRoot.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  function getSemester(semId) {
    return window.BinfoData.semesters.find((s) => s.id === semId) || window.BinfoData.semesters[0];
  }

  function getSubject(semId, subjId) {
    const sem = getSemester(semId);
    return sem.subjects.find((s) => s.id === subjId) || sem.subjects[0];
  }

  function getRawQuestions(semId, subjId) {
    const list = (window.BinfoData.questions[semId] && window.BinfoData.questions[semId][subjId]) || [];
    return list.map((q, idx) => ({
      ...q,
      id: q.id || `${semId}_${subjId}_${idx}`,
      semesterId: semId,
      subjectId: subjId,
      unit: q.unit || "Révisions clés",
      difficulty: q.difficulty || 1,
      isGenerated: Boolean(q.isGenerated)
    }));
  }

  function ensureSemesterLoaded(semId) {
    if (window.BinfoData.questions[semId] && Object.keys(window.BinfoData.questions[semId]).length) {
      return Promise.resolve(true);
    }
    if (typeof window.loadSemester !== "function") return Promise.resolve(false);
    return window.loadSemester(semId.replace(/^s/, "")).catch(() => {
      showToast("Ce semestre n'est pas encore disponible hors connexion.");
      return false;
    });
  }

  function getAllQuestions() {
    const out = [];
    for (const sem of window.BinfoData.semesters) {
      for (const subj of sem.subjects) {
        out.push(...getRawQuestions(sem.id, subj.id));
      }
    }
    return out;
  }

  function findQuestionById(id) {
    return getAllQuestions().find((q) => q.id === id) || null;
  }

  function getSubjectStats(semId, subjId) {
    const state = window.BinfoStorage.getState();
    const qs = getRawQuestions(semId, subjId);
    const realCount = qs.filter((q) => !q.isGenerated).length;
    const genCount = qs.filter((q) => q.isGenerated).length;
    const mastered = qs.filter((q) => state.answeredCorrectIds[q.id]).length;
    const pct = qs.length ? Math.round((mastered / qs.length) * 100) : 0;
    return { total: qs.length, realCount, genCount, mastered, pct };
  }

  function buildUnitsAndLessons(semId, subjId, sourceFilter) {
    let qs = getRawQuestions(semId, subjId);
    if (sourceFilter === "real") qs = qs.filter((q) => !q.isGenerated);
    else if (sourceFilter === "generated") qs = qs.filter((q) => q.isGenerated);

    if (!qs.length) return [];

    // Group by unit preserving order of appearance
    const unitMap = new Map();
    for (const q of qs) {
      if (!unitMap.has(q.unit)) unitMap.set(q.unit, []);
      unitMap.get(q.unit).push(q);
    }

    const units = [];
    let uIdx = 0;
    for (const [unitTitle, unitQs] of unitMap.entries()) {
      const [color, colorDark] = UNIT_COLORS[uIdx % UNIT_COLORS.length];
      const lessons = [];
      for (let i = 0; i < unitQs.length; i += LESSON_SIZE) {
        const chunk = unitQs.slice(i, i + LESSON_SIZE);
        const lNum = lessons.length + 1;
        const lessonKey = `${semId}::${subjId}::${sourceFilter}::u${uIdx}_l${lNum}`;
        const realN = chunk.filter((q) => !q.isGenerated).length;
        lessons.push({
          key: lessonKey,
          title: unitQs.length <= LESSON_SIZE ? unitTitle : `${unitTitle} — Partie ${lNum}`,
          unitTitle,
          questions: chunk,
          realCount: realN,
          genCount: chunk.length - realN,
          isBoss: false,
          icon: realN > 0 ? "⭐" : "✨",
          color,
          colorDark
        });
      }
      units.push({
        index: uIdx + 1,
        title: unitTitle,
        color,
        colorDark,
        total: unitQs.length,
        realCount: unitQs.filter((q) => !q.isGenerated).length,
        genCount: unitQs.filter((q) => q.isGenerated).length,
        lessons
      });
      uIdx++;
    }

    // Add a Boss Exam Challenge at the end if >= 4 questions
    if (qs.length >= 4) {
      const bossKey = `${semId}::${subjId}::${sourceFilter}::boss`;
      const bossQs = shuffle(qs).slice(0, Math.min(8, qs.length));
      units[units.length - 1].lessons.push({
        key: bossKey,
        title: "Défi d'examen blanc",
        unitTitle: "Synthèse finale",
        questions: bossQs,
        realCount: bossQs.filter((q) => !q.isGenerated).length,
        genCount: bossQs.filter((q) => q.isGenerated).length,
        isBoss: true,
        icon: "🏆",
        color: "#CE82FF",
        colorDark: "#A552DB"
      });
    }

    return units;
  }

  function applyTheme() {
    const theme = window.BinfoStorage.getState().theme || "light";
    document.documentElement.setAttribute("data-theme", theme);
  }

  function renderMath(root) {
    if (!root || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
    } catch {
      // ignore math rendering errors offline
    }
  }

  /* ----------------------------------------------------------------------
     Quiz Engine
     ---------------------------------------------------------------------- */
  function prepareQuestion(q) {
    // Prepare shuffled indices for matching questions
    const copy = { ...q };
    if (q.type === "match" && Array.isArray(q.pairs)) {
      copy._leftOrder = shuffle(q.pairs.map((_, i) => i));
      copy._rightOrder = shuffle(q.pairs.map((_, i) => i));
    }
    return copy;
  }

  function startQuiz(config) {
    // config: { title, lessonKey, questions, mode: "lesson"|"review"|"practice"|"quick", semesterId, subjectId }
    const qs = config.questions.map((q) => prepareQuestion(q));
    if (!qs.length) {
      showToast("Aucune question disponible pour ce filtre.");
      return;
    }

    ui.quiz = {
      title: config.title,
      lessonKey: config.lessonKey || null,
      mode: config.mode || "lesson",
      semesterId: config.semesterId,
      subjectId: config.subjectId,
      queue: qs,
      initialTotal: qs.length,
      answeredSteps: 0,
      firstTryCorrect: 0,
      firstTrySeen: new Set(),
      retryIds: new Set(),
      combo: 0,
      maxCombo: 0,
      realCorrect: 0,
      startedAt: Date.now(),
      // Current question interactive state
      selectedOption: null, // mcq / tf
      selectedMulti: new Set(), // multi
      inputValue: "", // input
      showHint: false,
      matchSelectedLeft: null,
      matchSelectedRight: null,
      matchedPairs: new Set(), // pair indices matched
      matchWrongFlash: null, // { left, right }
      matchMistakes: 0,
      status: "answering", // "answering" | "correct" | "wrong"
      feedbackTitle: "",
      feedbackAnswerText: ""
    };
    ui.view = "quiz";
    window.BinfoSound.click();
    render();
    focusInputIfNeeded();
  }

  function startLessonByKey(lessonKey) {
    const state = window.BinfoStorage.getState();
    const units = buildUnitsAndLessons(state.activeSemester, state.activeSubject, state.sourceFilter);
    let found = null;
    for (const u of units) {
      for (const l of u.lessons) {
        if (l.key === lessonKey) found = l;
      }
    }
    if (!found) return;
    startQuiz({
      title: found.title,
      lessonKey: found.key,
      mode: "lesson",
      questions: found.isBoss ? shuffle(getRawQuestions(state.activeSemester, state.activeSubject).filter((q) => state.sourceFilter === "all" || (state.sourceFilter === "real" ? !q.isGenerated : q.isGenerated))).slice(0, 8) : found.questions,
      semesterId: state.activeSemester,
      subjectId: state.activeSubject
    });
  }

  function startMistakesReview() {
    const state = window.BinfoStorage.getState();
    const qs = state.mistakes.map((m) => findQuestionById(m.id)).filter(Boolean).slice(0, 10);
    if (!qs.length) {
      showToast("Tu n'as aucune erreur en attente !");
      return;
    }
    startQuiz({
      title: "Révision des erreurs",
      lessonKey: null,
      mode: "review",
      questions: qs,
      semesterId: state.activeSemester,
      subjectId: state.activeSubject
    });
  }

  function startQuickMix(realOnly = false) {
    const state = window.BinfoStorage.getState();
    let pool = getRawQuestions(state.activeSemester, state.activeSubject);
    if (realOnly) pool = pool.filter((q) => !q.isGenerated);
    if (!pool.length) {
      showToast("Aucune question disponible ici.");
      return;
    }
    startQuiz({
      title: realOnly ? "Sprint Annales" : "Session rapide",
      lessonKey: null,
      mode: "practice",
      questions: shuffle(pool).slice(0, Math.min(7, pool.length)),
      semesterId: state.activeSemester,
      subjectId: state.activeSubject
    });
  }

  function startSemesterMix(semId) {
    const sem = getSemester(semId);
    ensureSemesterLoaded(semId).then(() => {
      const pool = [];
      for (const s of sem.subjects) pool.push(...getRawQuestions(semId, s.id));
      if (!pool.length) {
        showToast("Aucune question disponible pour ce semestre.");
        return;
      }
      startQuiz({
        title: `Mix ${sem.name}`,
        lessonKey: null,
        mode: "practice",
        questions: shuffle(pool).slice(0, Math.min(8, pool.length)),
        semesterId: semId,
        subjectId: sem.subjects[0].id
      });
    });
  }

  function currentQ() {
    return ui.quiz && ui.quiz.queue.length ? ui.quiz.queue[0] : null;
  }

  function canCheckCurrent() {
    const qz = ui.quiz;
    const q = currentQ();
    if (!qz || !q || qz.status !== "answering") return false;
    if (q.type === "mcq" || q.type === "tf") return qz.selectedOption !== null;
    if (q.type === "multi") return qz.selectedMulti.size > 0;
    if (q.type === "input") return qz.inputValue.trim().length > 0;
    if (q.type === "match") return qz.matchedPairs.size === q.pairs.length;
    return false;
  }

  function formatCorrectAnswer(q) {
    if (q.type === "mcq") return q.options[q.answer];
    if (q.type === "tf") return q.answer ? "Vrai" : "Faux";
    if (q.type === "multi") return q.answer.map((i) => q.options[i]).join(" • ");
    if (q.type === "input") return Array.isArray(q.answer) ? q.answer[0] : q.answer;
    if (q.type === "match") return q.pairs.map((p) => `${p[0]} → ${p[1]}`).join(" ; ");
    return "";
  }

  function evaluateAnswer() {
    const qz = ui.quiz;
    const q = currentQ();
    if (!qz || !q || qz.status !== "answering") return;

    let isCorrect = false;
    if (q.type === "mcq" || q.type === "tf") {
      isCorrect = qz.selectedOption === q.answer;
    } else if (q.type === "multi") {
      const expected = [...q.answer].sort((a, b) => a - b);
      const got = [...qz.selectedMulti].sort((a, b) => a - b);
      isCorrect = expected.length === got.length && expected.every((v, i) => v === got[i]);
    } else if (q.type === "input") {
      const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
      const userNorm = normalizeText(qz.inputValue);
      isCorrect = accepted.some((ans) => normalizeText(ans) === userNorm);
    } else if (q.type === "match") {
      isCorrect = qz.matchedPairs.size === q.pairs.length;
    }

    finalizeCurrent(isCorrect);
  }

  function finalizeCurrent(isCorrect) {
    const qz = ui.quiz;
    const q = currentQ();
    const isRetry = qz.retryIds.has(q.id);

    if (!qz.firstTrySeen.has(q.id)) {
      qz.firstTrySeen.add(q.id);
      if (isCorrect) {
        qz.firstTryCorrect += 1;
        if (!q.isGenerated) qz.realCorrect += 1;
      }
    }

    window.BinfoStorage.recordAnswer(q, isCorrect, q.semesterId || qz.semesterId, q.subjectId || qz.subjectId);

    if (isCorrect) {
      qz.status = "correct";
      qz.combo += 1;
      qz.maxCombo = Math.max(qz.maxCombo, qz.combo);
      qz.feedbackTitle = PRAISE[Math.floor(Math.random() * PRAISE.length)];
      qz.feedbackAnswerText = "";
      window.BinfoSound.correct();
    } else {
      qz.status = "wrong";
      qz.combo = 0;
      qz.feedbackTitle = ENCOURAGE[Math.floor(Math.random() * ENCOURAGE.length)];
      qz.feedbackAnswerText = formatCorrectAnswer(q);
      // Only deduct hearts in normal lessons, not review/practice refill mode
      if (qz.mode === "lesson") {
        window.BinfoStorage.loseHeart();
      }
      window.BinfoSound.wrong();
      if (!isRetry) {
        qz.retryIds.add(q.id);
      }
    }

    render();
  }

  function skipQuestion() {
    const qz = ui.quiz;
    const q = currentQ();
    if (!qz || !q || qz.status !== "answering") return;
    qz.status = "wrong";
    qz.combo = 0;
    qz.feedbackTitle = "Question passée";
    qz.feedbackAnswerText = formatCorrectAnswer(q);
    if (!qz.firstTrySeen.has(q.id)) qz.firstTrySeen.add(q.id);
    if (!qz.retryIds.has(q.id)) qz.retryIds.add(q.id);
    window.BinfoSound.wrong();
    render();
  }

  function nextStep() {
    const qz = ui.quiz;
    const q = currentQ();
    if (!qz || !q) return;

    const wasWrong = qz.status === "wrong";
    qz.queue.shift();

    if (wasWrong && qz.mode !== "quick") {
      // Put back at end of queue to reinforce mastery, just like Duolingo!
      const retryCopy = prepareQuestion(q);
      retryCopy._isRetry = true;
      qz.queue.push(retryCopy);
    } else {
      qz.answeredSteps += 1;
    }

    // Reset per-question state
    qz.selectedOption = null;
    qz.selectedMulti = new Set();
    qz.inputValue = "";
    qz.showHint = false;
    qz.matchSelectedLeft = null;
    qz.matchSelectedRight = null;
    qz.matchedPairs = new Set();
    qz.matchWrongFlash = null;
    qz.matchMistakes = 0;
    qz.status = "answering";
    qz.feedbackTitle = "";
    qz.feedbackAnswerText = "";

    if (qz.queue.length === 0) {
      finishQuiz();
      return;
    }

    render();
    focusInputIfNeeded();
  }

  function finishQuiz() {
    const qz = ui.quiz;
    const elapsedSec = Math.max(1, Math.round((Date.now() - qz.startedAt) / 1000));
    const accuracy = Math.round((qz.firstTryCorrect / Math.max(1, qz.initialTotal)) * 100);
    const isPerfect = accuracy === 100;
    const xpBase = qz.initialTotal * 5;
    const xpBonus = isPerfect ? 15 : qz.maxCombo >= 3 ? 8 : 0;
    const xpEarned = xpBase + xpBonus;

    // Practice / review mode restores hearts!
    if (qz.mode === "review" || qz.mode === "practice") {
      window.BinfoStorage.refillHearts(2);
    }

    const newBadges = window.BinfoStorage.completeLesson(qz.lessonKey, xpEarned, accuracy, isPerfect);

    ui.lastResult = {
      title: qz.title,
      xpEarned,
      accuracy,
      isPerfect,
      elapsedSec,
      realCorrect: qz.realCorrect,
      total: qz.initialTotal,
      mode: qz.mode,
      newBadges
    };
    ui.quiz = null;
    ui.view = "complete";

    window.BinfoSound.complete();
    window.BinfoMascot.fireConfetti();
    if (newBadges.length) {
      setTimeout(() => {
        window.BinfoSound.badge();
        newBadges.forEach((b) => showToast(`🏅 Badge débloqué : ${b.title} !`));
      }, 650);
    }
    render();
  }

  function handleMatchTap(side, pairIdx) {
    const qz = ui.quiz;
    const q = currentQ();
    if (!qz || !q || qz.status !== "answering" || qz.matchedPairs.has(pairIdx)) return;

    window.BinfoSound.click();
    if (side === "left") {
      qz.matchSelectedLeft = qz.matchSelectedLeft === pairIdx ? null : pairIdx;
    } else {
      qz.matchSelectedRight = qz.matchSelectedRight === pairIdx ? null : pairIdx;
    }

    if (qz.matchSelectedLeft !== null && qz.matchSelectedRight !== null) {
      const l = qz.matchSelectedLeft;
      const r = qz.matchSelectedRight;
      if (l === r) {
        qz.matchedPairs.add(l);
        qz.matchSelectedLeft = null;
        qz.matchSelectedRight = null;
        window.BinfoSound.match();
        render();
        // Auto-complete when every pair is matched!
        if (qz.matchedPairs.size === q.pairs.length) {
          setTimeout(() => {
            if (ui.quiz && ui.quiz.status === "answering") {
              finalizeCurrent(qz.matchMistakes === 0);
            }
          }, 260);
        }
        return;
      } else {
        qz.matchMistakes += 1;
        qz.matchWrongFlash = { left: l, right: r };
        qz.matchSelectedLeft = null;
        qz.matchSelectedRight = null;
        window.BinfoSound.wrong();
        render();
        setTimeout(() => {
          if (ui.quiz) {
            ui.quiz.matchWrongFlash = null;
            render();
          }
        }, 420);
        return;
      }
    }

    render();
  }

  function focusInputIfNeeded() {
    setTimeout(() => {
      const inp = document.getElementById("quiz-text-input");
      if (inp) inp.focus();
    }, 30);
  }

  /* ----------------------------------------------------------------------
     Rendering Helpers
     ---------------------------------------------------------------------- */
  function renderHeartsIcons(hearts, max) {
    return `❤️ ${hearts}/${max}`;
  }

  function renderSidebar() {
    const state = window.BinfoStorage.getState();
    const mistakesCount = state.mistakes.length;
    const navItems = [
      { id: "learn", icon: "🗺️", label: "Apprendre" },
      { id: "subjects", icon: "📚", label: "Matières" },
      { id: "practice", icon: "🔁", label: "Révision", badge: mistakesCount || null },
      { id: "badges", icon: "🏅", label: "Badges" }
    ];

    return `
      <aside class="sidebar">
        <div class="brand" data-action="go-view" data-view="learn">
          ${window.BinfoMascot.brandMarkSvg()}
          <div class="brand-text">
            <span class="brand-name">BinfoLingo</span>
            <span class="brand-tag">Annales BINFO</span>
          </div>
        </div>

        ${navItems
          .map(
            (n) => `
          <button class="nav-item ${ui.view === n.id ? "active" : ""}" data-action="go-view" data-view="${n.id}">
            <span class="nav-icon">${n.icon}</span>
            <span class="nav-label-text">${n.label}</span>
            ${n.badge ? `<span class="nav-badge">${n.badge}</span>` : ""}
          </button>`
          )
          .join("")}

        <div class="sidebar-footer">
          <button class="icon-toggle" data-action="toggle-sound" title="Activer/couper le son">
            <span>${state.sound ? "🔊" : "🔇"}</span>
            <span class="btn-label">${state.sound ? "Son" : "Muet"}</span>
          </button>
          <button class="icon-toggle" data-action="toggle-theme" title="Changer le thème">
            <span>${state.theme === "dark" ? "☀️" : "🌙"}</span>
            <span class="btn-label">${state.theme === "dark" ? "Clair" : "Sombre"}</span>
          </button>
        </div>
      </aside>
    `;
  }

  function renderMobileChrome() {
    const state = window.BinfoStorage.getState();
    const mistakesCount = state.mistakes.length;
    const navItems = [
      { id: "learn", icon: "🗺️", label: "Parcours" },
      { id: "subjects", icon: "📚", label: "Matières" },
      { id: "practice", icon: "🔁", label: "Révision", badge: mistakesCount || null },
      { id: "badges", icon: "🏅", label: "Badges" }
    ];

    return `
      <header class="mobile-topbar">
        <div class="brand" style="padding:0;" data-action="go-view" data-view="learn">
          ${window.BinfoMascot.brandMarkSvg()}
          <span class="brand-name" style="font-size:1.25rem;">BinfoLingo</span>
        </div>
        <div class="mobile-stats">
          <span class="stat-pill streak" style="padding:4px 6px;">🔥 ${state.streak}</span>
          <span class="stat-pill xp" style="padding:4px 6px;">⚡ ${state.xp}</span>
          <span class="stat-pill hearts" style="padding:4px 6px;">❤️ ${state.hearts}</span>
        </div>
      </header>
      <nav class="mobile-nav">
        ${navItems
          .map(
            (n) => `
          <button class="mobile-nav-btn ${ui.view === n.id ? "active" : ""}" data-action="go-view" data-view="${n.id}">
            <span class="nav-icon">${n.icon}</span>
            <span>${n.label}</span>
            ${n.badge ? `<span class="mobile-nav-dot">${n.badge}</span>` : ""}
          </button>`
          )
          .join("")}
      </nav>
    `;
  }

  function renderRightbar() {
    const state = window.BinfoStorage.getState();
    const dailyPct = Math.min(100, Math.round((state.dailyXp / state.dailyGoal) * 100));
    const stats = getSubjectStats(state.activeSemester, state.activeSubject);
    const subj = getSubject(state.activeSemester, state.activeSubject);
    const sem = getSemester(state.activeSemester);
    const realMastered = Object.keys(state.answeredRealIds).length;

    return `
      <aside class="rightbar">
        <div class="stats-strip">
          <span class="stat-pill streak" title="Série de jours">🔥 ${state.streak}</span>
          <span class="stat-pill xp" title="Points XP">⚡ ${state.xp} XP</span>
          <button class="stat-pill hearts" data-action="open-hearts-modal" title="Vies restantes">
            ${renderHeartsIcons(state.hearts, state.maxHearts)}
          </button>
        </div>

        <div class="panel-card">
          <h3>🎯 Objectif du jour <span>${state.dailyXp}/${state.dailyGoal} XP</span></h3>
          <div class="progress-track">
            <div class="progress-fill gold" style="width:${dailyPct}%"></div>
          </div>
          <p class="panel-sub" style="margin:10px 0 0;">
            ${dailyPct >= 100 ? "Bravo, objectif atteint aujourd'hui ! 🎉" : `Encore ${state.dailyGoal - state.dailyXp} XP pour valider ta journée.`}
          </p>
        </div>

        <div class="panel-card">
          <h3>${subj.emoji} ${escapeHtml(subj.name)} <span style="font-size:0.78rem;color:var(--text-muted);">${sem.short}</span></h3>
          <div class="progress-track" style="margin-bottom:10px;">
            <div class="progress-fill" style="width:${stats.pct}%;background:${subj.color};"></div>
          </div>
          <p class="panel-sub" style="margin-bottom:12px;">
            <strong>${stats.mastered}/${stats.total}</strong> questions maîtrisées •
            <strong>${stats.realCount}</strong> annales
          </p>
          <button class="btn btn-blue btn-sm btn-block" data-action="go-view" data-view="subjects">
            Changer de matière
          </button>
        </div>

        <div class="panel-card">
          <h3>🎓 Annales maîtrisées</h3>
          <p class="panel-sub" style="margin-bottom:10px;">
            Tu as réussi <strong style="color:var(--blue-text);">${realMastered}</strong> vraies questions issues des examens précédents.
          </p>
          ${
            state.mistakes.length > 0
              ? `<button class="btn btn-red btn-sm btn-block" data-action="start-mistakes">
                  Revoir ${state.mistakes.length} erreur${state.mistakes.length > 1 ? "s" : ""}
                </button>`
              : `<button class="btn btn-outline btn-sm btn-block" data-action="start-quick-real">
                  ⚡ Sprint annales
                </button>`
          }
        </div>
      </aside>
    `;
  }

  /* ----------------------------------------------------------------------
     Views
     ---------------------------------------------------------------------- */
  function renderOnboarding() {
    const allQs = getAllQuestions();
    const realQs = allQs.filter((q) => !q.isGenerated).length;
    const semCards = window.BinfoData.semesters
      .map((sem) => {
        let total = 0;
        let real = 0;
        for (const s of sem.subjects) {
          const st = getSubjectStats(sem.id, s.id);
          total += st.total;
          real += st.realCount;
        }
        return `
          <button class="sem-card" data-action="pick-semester" data-sem="${sem.id}">
            <span class="sem-card-emoji">${sem.emoji}</span>
            <div class="sem-card-name">${sem.name}</div>
            <div class="sem-card-meta">${sem.subjects.length} matières • ${total} questions</div>
            <div class="sem-card-meta" style="color:var(--blue-text);margin-top:3px;">${real} issues d'annales</div>
          </button>`;
      })
      .join("");

    return `
      <div class="hero-page">
        <header class="hero-header">
          <div class="brand" style="padding:0;">
            ${window.BinfoMascot.brandMarkSvg()}
            <div>
              <span class="brand-name">BinfoLingo</span>
              <span class="brand-tag">Révision gamifiée BINFO</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="icon-toggle" style="flex:none;" data-action="toggle-theme">
              ${window.BinfoStorage.getState().theme === "dark" ? "☀️ Clair" : "🌙 Sombre"}
            </button>
          </div>
        </header>

        <section class="hero-grid">
          <div class="hero-mascot">
            ${window.BinfoMascot.owlSvg("happy", 210)}
          </div>
          <div>
            <h1 class="hero-title">Révise tes examens BINFO comme sur Duolingo.</h1>
            <p class="hero-desc">
              Choisis ton semestre et ta matière, puis enchaîne des leçons courtes construites
              à partir des <strong>vraies annales des années précédentes</strong> (avec explications détaillées, XP, séries et suivi de tes erreurs).
            </p>
            <div class="hero-pills">
              <span class="info-chip green">🎓 ${realQs} questions d'annales</span>
              <span class="info-chip blue">📚 ${allQs.length} exercices au total</span>
              <span class="info-chip purple">✨ 5 formats interactifs</span>
            </div>
          </div>
        </section>

        <h2 class="sem-picker-title">De quel semestre es-tu ?</h2>
        <div class="sem-cards-grid">
          ${semCards}
        </div>
      </div>
    `;
  }

  function renderLearnView() {
    const state = window.BinfoStorage.getState();
    const sem = getSemester(state.activeSemester);
    const subj = getSubject(state.activeSemester, state.activeSubject);
    const stats = getSubjectStats(state.activeSemester, state.activeSubject);
    const units = buildUnitsAndLessons(state.activeSemester, state.activeSubject, state.sourceFilter);

    // Find first incomplete lesson to place pulsing "COMMENCER" bubble
    let firstIncompleteKey = null;
    for (const u of units) {
      for (const l of u.lessons) {
        if (!state.completedLessons[l.key]) {
          firstIncompleteKey = l.key;
          break;
        }
      }
      if (firstIncompleteKey) break;
    }

    const filterBtns = [
      { id: "all", label: `Toutes (${stats.total})` },
      { id: "real", label: `🎓 Annales (${stats.realCount})` },
      { id: "generated", label: `✨ Générées (${stats.genCount})` }
    ];

    let nodeCounter = 0;
    const unitsHtml = units.length
      ? units
          .map(
            (u) => `
          <section class="unit-section">
            <div class="unit-banner" style="background:${u.color};">
              <div>
                <div class="unit-banner-kicker">Unité ${u.index} • ${escapeHtml(subj.name)}</div>
                <h2 class="unit-banner-title">${escapeHtml(u.title)}</h2>
              </div>
              <div class="unit-banner-stats">
                ${u.realCount > 0 ? `🎓 ${u.realCount}` : ""}${u.realCount > 0 && u.genCount > 0 ? " • " : ""}${u.genCount > 0 ? `✨ ${u.genCount}` : ""}
              </div>
            </div>

            <div class="path-nodes">
              ${u.lessons
                .map((l) => {
                  const done = state.completedLessons[l.key];
                  const isCurrent = l.key === firstIncompleteKey;
                  const offset = l.isBoss ? "offset-center" : PATH_OFFSETS[nodeCounter++ % PATH_OFFSETS.length];
                  return `
                    <div class="path-node-wrap ${offset}">
                      ${isCurrent ? `<div class="start-bubble">Commencer</div>` : ""}
                      <button
                        class="path-node ${done ? "completed" : ""} ${isCurrent ? "current" : ""} ${l.isBoss ? "boss" : ""}"
                        style="--node-color:${l.color};--node-shadow:${l.colorDark};"
                        data-action="start-lesson"
                        data-key="${escapeHtml(l.key)}"
                        title="${escapeHtml(l.title)}"
                      >
                        <span>${done ? "✓" : l.icon}</span>
                        ${done ? `<span class="node-crown-stars">★ ${done.bestAccuracy}%</span>` : ""}
                      </button>
                      <div class="node-label">
                        <div class="node-title">${escapeHtml(l.isBoss ? "Défi d'examen" : l.title)}</div>
                        <div class="node-meta">${l.questions.length} q. • ${l.realCount > 0 ? `${l.realCount} annale${l.realCount > 1 ? "s" : ""}` : "générées"}</div>
                      </div>
                    </div>`;
                })
                .join("")}
            </div>
          </section>`
          )
          .join("")
      : `
        <div class="empty-state">
          ${window.BinfoMascot.owlSvg("think", 84)}
          <h3>Aucune question avec ce filtre</h3>
          <p>Cette matière contient ${stats.realCount} question${stats.realCount > 1 ? "s" : ""} d'annale et ${stats.genCount} générée${stats.genCount > 1 ? "s" : ""}.</p>
          <button class="btn btn-blue btn-sm" data-action="set-filter" data-filter="all">Afficher toutes les questions</button>
        </div>`;

    return `
      <div class="learn-topbar">
        <button class="subject-switcher" data-action="go-view" data-view="subjects">
          <span class="subject-switcher-emoji">${subj.emoji}</span>
          <span>${sem.short} • ${escapeHtml(subj.name)}</span>
          <span style="color:var(--text-soft);">▾</span>
        </button>

        <div class="filter-pills">
          ${filterBtns
            .map(
              (f) => `
            <button class="filter-pill ${state.sourceFilter === f.id ? "active" : ""}" data-action="set-filter" data-filter="${f.id}">
              ${f.label}
            </button>`
            )
            .join("")}
        </div>
      </div>

      <div class="subject-hero" style="background:${subj.color};">
        <div>
          <div class="subject-hero-label">${sem.name} • Parcours guidé</div>
          <h1 class="subject-hero-title">${subj.emoji} ${escapeHtml(subj.name)}</h1>
          <div class="subject-hero-meta">
            <span>${escapeHtml(subj.desc)}</span>
            <span class="hero-tag">${stats.pct}% maîtrisé</span>
          </div>
        </div>
        <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.2);border-color:rgba(255,255,255,0.45);color:#fff;box-shadow:none;" data-action="start-quick">
          ⚡ Aléatoire
        </button>
      </div>

      ${unitsHtml}
    `;
  }

  function renderSubjectsView() {
    const state = window.BinfoStorage.getState();
    const activeCatSem = ui.catalogSemester || state.activeSemester;
    const sem = getSemester(activeCatSem);

    return `
      <div class="page-header">
        <h1 class="page-title">Choisis ton semestre & ta matière</h1>
        <p class="page-subtitle">Toutes les questions sont issues prioritairement des annales BINFO. Les exercices créés sur le thème pour compléter sont clairement badgés.</p>
      </div>

      <div class="sem-tabs">
        ${window.BinfoData.semesters
          .map((s) => {
            const count = s.subjects.reduce((acc, sub) => acc + getSubjectStats(s.id, sub.id).total, 0);
            return `
              <button class="sem-tab ${s.id === activeCatSem ? "active" : ""}" data-action="select-catalog-sem" data-sem="${s.id}">
                <span>${s.emoji} ${s.short}</span>
                <span class="sem-tab-count">${count}</span>
              </button>`;
          })
          .join("")}
      </div>

      <div class="subjects-grid">
        ${sem.subjects
          .map((sub) => {
            const st = getSubjectStats(sem.id, sub.id);
            const isSelected = state.activeSemester === sem.id && state.activeSubject === sub.id;
            const realPct = st.total ? Math.round((st.realCount / st.total) * 100) : 0;
            return `
              <button class="subject-card ${isSelected ? "selected" : ""}" data-action="choose-subject" data-sem="${sem.id}" data-subj="${sub.id}">
                <div class="subject-card-top">
                  <div class="subject-icon-box" style="background:${sub.color};">${sub.emoji}</div>
                  <div>
                    <h3 class="subject-card-title">${escapeHtml(sub.name)}</h3>
                    <p class="subject-card-desc">${escapeHtml(sub.desc)}</p>
                  </div>
                </div>
                <div class="subject-card-chips">
                  <span class="source-badge real">🎓 ${st.realCount} annales (${realPct}%)</span>
                  ${st.genCount > 0 ? `<span class="source-badge generated">✨ ${st.genCount} générées</span>` : ""}
                </div>
                <div class="subject-card-progress">
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${st.pct}%;background:${sub.color};"></div>
                  </div>
                  <span>${st.mastered}/${st.total}</span>
                </div>
              </button>`;
          })
          .join("")}
      </div>

      <div style="margin-top:22px;display:flex;justify-content:flex-end;">
        <button class="btn btn-purple btn-sm" data-action="start-sem-mix" data-sem="${sem.id}">
          🎲 Mix aléatoire du ${sem.short}
        </button>
      </div>
    `;
  }

  function renderPracticeView() {
    const state = window.BinfoStorage.getState();
    const subj = getSubject(state.activeSemester, state.activeSubject);
    const sem = getSemester(state.activeSemester);
    const mistakeItems = state.mistakes
      .map((m) => ({ m, q: findQuestionById(m.id) }))
      .filter((x) => x.q);

    return `
      <div class="page-header">
        <h1 class="page-title">Centre de révision</h1>
        <p class="page-subtitle">Cible tes erreurs, recharge tes vies et entraîne-toi sur les vraies questions d'examen.</p>
      </div>

      <div class="practice-cards">
        <div class="practice-card">
          <div class="practice-card-icon">🩹</div>
          <h3>Revoir mes erreurs (${mistakeItems.length})</h3>
          <p>Retente exactement les questions que tu as manquées. Chaque session rend jusqu'à <strong>+2 ❤️</strong>.</p>
          <button class="btn btn-red btn-block" data-action="start-mistakes" ${mistakeItems.length === 0 ? "disabled" : ""}>
            ${mistakeItems.length ? "Corriger mes erreurs" : "Aucune erreur !"}
          </button>
        </div>

        <div class="practice-card">
          <div class="practice-card-icon">🎓</div>
          <h3>Sprint Annales (${escapeHtml(subj.name)})</h3>
          <p>Uniquement des questions déjà tombées les années précédentes en ${escapeHtml(subj.name)} (${sem.short}).</p>
          <button class="btn btn-blue btn-block" data-action="start-quick-real">
            Lancer le sprint
          </button>
        </div>

        <div class="practice-card">
          <div class="practice-card-icon">🎲</div>
          <h3>Mix ${sem.name}</h3>
          <p>Mélange toutes les matières de ton semestre actif pour te tester en conditions d'examen.</p>
          <button class="btn btn-purple btn-block" data-action="start-sem-mix" data-sem="${sem.id}">
            Lancer le mix
          </button>
        </div>
      </div>

      <h2 style="font-size:1.2rem;font-weight:900;margin:8px 0 12px;">Questions à revoir</h2>
      ${
        mistakeItems.length
          ? `<div class="mistake-list">
              ${mistakeItems
                .slice(0, 20)
                .map(({ q }) => {
                  const sub = getSubject(q.semesterId, q.subjectId);
                  return `
                    <div class="mistake-row">
                      <div>
                        <p class="mistake-q">${escapeHtml(q.question)}</p>
                        <div class="mistake-meta">${sub.emoji} ${escapeHtml(sub.name)} • ${escapeHtml(q.source)}</div>
                      </div>
                      <button class="btn btn-outline btn-sm" data-action="dismiss-mistake" data-id="${escapeHtml(q.id)}">✓</button>
                    </div>`;
                })
                .join("")}
            </div>`
          : `<div class="empty-state">
              ${window.BinfoMascot.owlSvg("happy", 82)}
              <h3>Ton carnet d'erreurs est vide !</h3>
              <p>Continue ton parcours — toute question ratée apparaîtra ici automatiquement.</p>
            </div>`
      }
    `;
  }

  function renderBadgesView() {
    const state = window.BinfoStorage.getState();
    const globalAcc = state.totalAnswered ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    const realMastered = Object.keys(state.answeredRealIds).length;
    const allQs = getAllQuestions();
    const totalReal = allQs.filter((q) => !q.isGenerated).length;

    return `
      <div class="page-header">
        <h1 class="page-title">Tes statistiques & badges</h1>
        <p class="page-subtitle">Ta progression est sauvegardée automatiquement sur cet appareil.</p>
      </div>

      <div class="stats-kpi-grid">
        <div class="kpi-card">
          <div class="kpi-icon">⚡</div>
          <div><div class="kpi-val">${state.xp}</div><div class="kpi-label">XP cumulés</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon">🔥</div>
          <div><div class="kpi-val">${state.streak} j</div><div class="kpi-label">Série active</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon">🎯</div>
          <div><div class="kpi-val">${globalAcc}%</div><div class="kpi-label">Précision</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon">🎓</div>
          <div><div class="kpi-val">${realMastered}/${totalReal}</div><div class="kpi-label">Annales réussies</div></div>
        </div>
      </div>

      <h2 style="font-size:1.2rem;font-weight:900;margin:0 0 12px;">Badges</h2>
      <div class="badges-grid">
        ${window.BinfoStorage.BADGES.map(
          (b) => `
          <div class="badge-card ${state.unlockedBadges[b.id] ? "unlocked" : ""}">
            <div class="badge-icon">${b.icon}</div>
            <div>
              <h3 class="badge-title">${b.title}</h3>
              <p class="badge-desc">${b.desc}</p>
            </div>
          </div>`
        ).join("")}
      </div>

      <div class="panel-card" style="margin-top:26px;">
        <h3>⚙️ Paramètres</h3>
        <p class="panel-sub">Objectif quotidien : <strong>${state.dailyGoal} XP / jour</strong></p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          ${[30, 50, 100, 150]
            .map(
              (g) => `
            <button class="filter-pill ${state.dailyGoal === g ? "active" : ""}" data-action="set-goal" data-goal="${g}">
              ${g} XP
            </button>`
            )
            .join("")}
        </div>
        <button class="btn btn-outline btn-sm" data-action="confirm-reset">
          Réinitialiser ma progression
        </button>
      </div>
    `;
  }

  function renderQuizView() {
    const qz = ui.quiz;
    const q = currentQ();
    const state = window.BinfoStorage.getState();
    if (!qz || !q) return "";

    const pct = Math.round((qz.answeredSteps / Math.max(1, qz.initialTotal)) * 100);
    const typeLabels = {
      mcq: "Choisis la bonne réponse",
      tf: "Vrai ou Faux ?",
      input: "Écris ta réponse",
      multi: "Sélectionne toutes les bonnes réponses",
      match: "Associe chaque paire"
    };

    const mood = qz.status === "correct" ? "happy" : qz.status === "wrong" ? "sad" : "think";
    const diffDots = [1, 2, 3].map((d) => `<span class="difficulty-dot ${d <= q.difficulty ? "on" : ""}"></span>`).join("");

    let interactionHtml = "";

    if (q.type === "mcq") {
      const longOpts = q.options.some((o) => String(o).length > 36);
      interactionHtml = `
        <div class="options-grid ${longOpts ? "" : "cols-2"}">
          ${q.options
            .map((opt, idx) => {
              let cls = "";
              if (qz.status === "answering" && qz.selectedOption === idx) cls = "selected";
              if (qz.status !== "answering") {
                if (idx === q.answer) cls = "correct";
                else if (qz.selectedOption === idx) cls = "wrong";
              }
              return `
                <button class="option-card ${cls}" data-action="select-mcq" data-idx="${idx}" ${qz.status !== "answering" ? "disabled" : ""}>
                  <span class="option-key">${idx + 1}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>`;
    } else if (q.type === "multi") {
      interactionHtml = `
        <div class="options-grid">
          ${q.options
            .map((opt, idx) => {
              let cls = "";
              const picked = qz.selectedMulti.has(idx);
              if (qz.status === "answering" && picked) cls = "selected";
              if (qz.status !== "answering") {
                if (q.answer.includes(idx)) cls = "correct";
                else if (picked) cls = "wrong";
              }
              return `
                <button class="option-card ${cls}" data-action="toggle-multi" data-idx="${idx}" ${qz.status !== "answering" ? "disabled" : ""}>
                  <span class="option-key">${picked ? "✓" : idx + 1}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>`;
    } else if (q.type === "tf") {
      interactionHtml = `
        <div class="tf-grid">
          ${[
            { val: true, label: "Vrai", emoji: "✅", key: "1" },
            { val: false, label: "Faux", emoji: "❌", key: "2" }
          ]
            .map((o) => {
              let cls = "";
              if (qz.status === "answering" && qz.selectedOption === o.val) cls = "selected";
              if (qz.status !== "answering") {
                if (q.answer === o.val) cls = "correct";
                else if (qz.selectedOption === o.val) cls = "wrong";
              }
              return `
                <button class="option-card tf-card ${cls}" data-action="select-tf" data-val="${o.val}" ${qz.status !== "answering" ? "disabled" : ""}>
                  <span class="tf-emoji">${o.emoji}</span>
                  <span>${o.label}</span>
                </button>`;
            })
            .join("")}
        </div>`;
    } else if (q.type === "input") {
      const inpCls = qz.status === "correct" ? "correct" : qz.status === "wrong" ? "wrong" : "";
      interactionHtml = `
        <div class="input-answer-wrap">
          <input
            id="quiz-text-input"
            type="text"
            class="answer-input ${inpCls}"
            placeholder="Tape ta réponse ici…"
            value="${escapeHtml(qz.inputValue)}"
            ${qz.status !== "answering" ? "disabled" : ""}
            autocomplete="off"
          />
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">Appuie sur Entrée pour vérifier</span>
            ${
              q.hint && qz.status === "answering"
                ? `<button class="btn btn-ghost btn-sm" data-action="toggle-hint">💡 Indice</button>`
                : ""
            }
          </div>
          ${qz.showHint && q.hint ? `<div class="hint-box">💡 ${escapeHtml(q.hint)}</div>` : ""}
        </div>`;
    } else if (q.type === "match") {
      const leftOrder = q._leftOrder || q.pairs.map((_, i) => i);
      const rightOrder = q._rightOrder || q.pairs.map((_, i) => i);
      interactionHtml = `
        <div class="match-grid">
          <div class="match-col">
            ${leftOrder
              .map((pIdx) => {
                const isMatched = qz.matchedPairs.has(pIdx);
                const isSel = qz.matchSelectedLeft === pIdx;
                const isWrong = qz.matchWrongFlash && qz.matchWrongFlash.left === pIdx;
                return `
                  <button
                    class="match-tile ${isMatched ? "matched" : ""} ${isSel ? "selected" : ""} ${isWrong ? "wrong-flash" : ""}"
                    data-action="match-tap"
                    data-side="left"
                    data-idx="${pIdx}"
                    ${isMatched || qz.status !== "answering" ? "disabled" : ""}
                  >
                    ${escapeHtml(q.pairs[pIdx][0])}
                  </button>`;
              })
              .join("")}
          </div>
          <div class="match-col">
            ${rightOrder
              .map((pIdx) => {
                const isMatched = qz.matchedPairs.has(pIdx);
                const isSel = qz.matchSelectedRight === pIdx;
                const isWrong = qz.matchWrongFlash && qz.matchWrongFlash.right === pIdx;
                return `
                  <button
                    class="match-tile ${isMatched ? "matched" : ""} ${isSel ? "selected" : ""} ${isWrong ? "wrong-flash" : ""}"
                    data-action="match-tap"
                    data-side="right"
                    data-idx="${pIdx}"
                    ${isMatched || qz.status !== "answering" ? "disabled" : ""}
                  >
                    ${escapeHtml(q.pairs[pIdx][1])}
                  </button>`;
              })
              .join("")}
          </div>
        </div>`;
    }

    let footerHtml = "";
    if (qz.status === "answering") {
      const ready = canCheckCurrent();
      footerHtml = `
        <footer class="quiz-footer">
          <div class="quiz-footer-inner">
            <button class="btn btn-outline" data-action="skip-question">Passer</button>
            <button id="quiz-check-btn" class="btn ${ready ? "btn-green" : "btn-disabled"}" data-action="check-answer" ${ready ? "" : "disabled"}>
              Vérifier
            </button>
          </div>
        </footer>`;
    } else {
      const ok = qz.status === "correct";
      footerHtml = `
        <footer class="quiz-footer ${ok ? "correct" : "wrong"}">
          <div class="quiz-footer-inner">
            <div class="feedback-content">
              <div class="feedback-circle">${ok ? "✓" : "✕"}</div>
              <div>
                <h3 class="feedback-title">${escapeHtml(qz.feedbackTitle)}${ok && qz.combo >= 3 ? ` (Combo ×${qz.combo} 🔥)` : ""}</h3>
                ${!ok ? `<p class="feedback-answer">Bonne réponse : ${escapeHtml(qz.feedbackAnswerText)}</p>` : ""}
                <p class="feedback-explain">${escapeHtml(q.explanation || "")}</p>
              </div>
            </div>
            <button class="btn ${ok ? "btn-green" : "btn-red"}" data-action="next-question">
              ${ok ? "Continuer" : "Compris"}
            </button>
          </div>
        </footer>`;
    }

    return `
      <div class="quiz-shell">
        <header class="quiz-header">
          <button class="quiz-close-btn" data-action="confirm-quit-quiz" title="Quitter la leçon">×</button>
          <div class="quiz-progress-wrap">
            <div class="progress-track">
              <div class="progress-fill" style="width:${Math.max(4, pct)}%"></div>
            </div>
          </div>
          ${qz.combo >= 2 ? `<span class="quiz-combo">🔥 ×${qz.combo}</span>` : ""}
          <div class="quiz-hearts ${qz.status === "wrong" && qz.mode === "lesson" ? "shake" : ""}">
            ${qz.mode === "lesson" ? renderHeartsIcons(state.hearts, state.maxHearts) : "∞"}
          </div>
        </header>

        <main class="quiz-body">
          <div class="quiz-meta-row">
            <span class="type-label">${typeLabels[q.type] || "Question"}</span>
            <span class="source-badge ${q.isGenerated ? "generated" : "real"}">
              ${q.isGenerated ? "✨ Exercice généré" : "🎓 Annale"} • ${escapeHtml(q.source)}
            </span>
            <span class="difficulty-dots" title="Difficulté ${q.difficulty}/3">${diffDots}</span>
          </div>

          ${q._isRetry ? `<div class="retry-banner">🔁 On réessaie celle-ci !</div>` : ""}

          <div class="question-hero">
            <div class="question-mascot">${window.BinfoMascot.owlSvg(mood, 74)}</div>
            <div class="question-bubble">${escapeHtml(q.question)}</div>
          </div>

          ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ""}

          ${interactionHtml}
        </main>

        ${footerHtml}
      </div>
    `;
  }

  function renderCompleteView() {
    const r = ui.lastResult;
    if (!r) return "";
    const mins = Math.floor(r.elapsedSec / 60);
    const secs = r.elapsedSec % 60;
    const timeLabel = mins > 0 ? `${mins}m ${String(secs).padStart(2, "0")}s` : `${secs}s`;

    return `
      <div class="complete-screen">
        ${window.BinfoMascot.owlSvg("happy", 150)}
        <h1 class="complete-title">${r.isPerfect ? "Leçon parfaite ! 💎" : "Leçon terminée ! 🎉"}</h1>
        <p class="complete-sub">
          ${escapeHtml(r.title)} • <strong>${r.realCorrect}</strong> vraie${r.realCorrect > 1 ? "s" : ""} annale${r.realCorrect > 1 ? "s" : ""} maîtrisée${r.realCorrect > 1 ? "s" : ""}
        </p>

        <div class="complete-stats">
          <div class="complete-stat gold">
            <div class="complete-stat-label">XP gagnés</div>
            <div class="complete-stat-val">+${r.xpEarned}</div>
          </div>
          <div class="complete-stat green">
            <div class="complete-stat-label">Précision</div>
            <div class="complete-stat-val">${r.accuracy}%</div>
          </div>
          <div class="complete-stat blue">
            <div class="complete-stat-label">Temps</div>
            <div class="complete-stat-val">${timeLabel}</div>
          </div>
        </div>

        <div class="complete-actions">
          <button class="btn btn-green btn-lg" data-action="go-view" data-view="learn">
            Continuer le parcours
          </button>
          ${
            window.BinfoStorage.getState().mistakes.length > 0
              ? `<button class="btn btn-outline btn-lg" data-action="start-mistakes">
                  Revoir les erreurs
                </button>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function renderModal() {
    if (!ui.modal) {
      modalRoot.innerHTML = "";
      return;
    }
    const m = ui.modal;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card">
          ${window.BinfoMascot.owlSvg(m.mood || "think", 88)}
          <h2>${escapeHtml(m.title)}</h2>
          <p>${escapeHtml(m.body)}</p>
          <div class="modal-actions">
            ${m.buttons
              .map(
                (b) => `
              <button class="btn ${b.cls || "btn-blue"} btn-block" data-action="${b.action}">
                ${escapeHtml(b.label)}
              </button>`
              )
              .join("")}
          </div>
        </div>
      </div>`;
  }

  function render() {
    applyTheme();
    const state = window.BinfoStorage.getState();

    if (!state.onboarded) {
      appEl.innerHTML = renderOnboarding();
      renderModal();
      return;
    }

    if (ui.view === "quiz") {
      appEl.innerHTML = renderQuizView();
      renderModal();
      renderMath(appEl);
      const inp = document.getElementById("quiz-text-input");
      if (inp) {
        inp.addEventListener("input", (e) => {
          ui.quiz.inputValue = e.target.value;
          const btn = document.getElementById("quiz-check-btn");
          if (btn) {
            const ok = ui.quiz.inputValue.trim().length > 0;
            btn.disabled = !ok;
            btn.className = `btn ${ok ? "btn-green" : "btn-disabled"}`;
          }
        });
      }
      return;
    }

    if (ui.view === "complete") {
      appEl.innerHTML = renderCompleteView();
      renderModal();
      return;
    }

    let mainContent = "";
    if (ui.view === "learn") mainContent = renderLearnView();
    else if (ui.view === "subjects") mainContent = renderSubjectsView();
    else if (ui.view === "practice") mainContent = renderPracticeView();
    else if (ui.view === "badges") mainContent = renderBadgesView();

    appEl.innerHTML = `
      ${renderMobileChrome()}
      <div class="shell-layout">
        ${renderSidebar()}
        <main class="main-col">${mainContent}</main>
        ${renderRightbar()}
      </div>
    `;
    renderModal();
    renderMath(appEl);
  }

  /* ----------------------------------------------------------------------
     Event Delegation & Keyboard Shortcuts
     ---------------------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    if (el.classList.contains("modal-backdrop") && e.target.closest(".modal-card")) return;
    const action = el.dataset.action;

    switch (action) {
      case "pick-semester": {
        const semId = el.dataset.sem;
        const sem = getSemester(semId);
        window.BinfoStorage.update({
          onboarded: true,
          activeSemester: semId,
          activeSubject: sem.subjects[0].id
        });
        ui.catalogSemester = semId;
        ui.view = "subjects";
        window.BinfoSound.click();
        ensureSemesterLoaded(semId).then(() => render());
        break;
      }
      case "go-view": {
        ui.view = el.dataset.view;
        if (ui.view === "subjects") ui.catalogSemester = window.BinfoStorage.getState().activeSemester;
        window.BinfoSound.click();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      }
      case "select-catalog-sem": {
        ui.catalogSemester = el.dataset.sem;
        window.BinfoSound.click();
        ensureSemesterLoaded(ui.catalogSemester).then(() => render());
        break;
      }
      case "choose-subject": {
        const semId = el.dataset.sem;
        const subjId = el.dataset.subj;
        window.BinfoStorage.update({ activeSemester: semId, activeSubject: subjId });
        ui.view = "learn";
        window.BinfoSound.click();
        ensureSemesterLoaded(semId).then(() => {
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        break;
      }
      case "set-filter": {
        window.BinfoStorage.update({ sourceFilter: el.dataset.filter });
        window.BinfoSound.click();
        render();
        break;
      }
      case "set-goal": {
        window.BinfoStorage.update({ dailyGoal: Number(el.dataset.goal) });
        window.BinfoSound.click();
        render();
        break;
      }
      case "toggle-sound": {
        const s = window.BinfoStorage.getState();
        window.BinfoStorage.update({ sound: !s.sound });
        render();
        break;
      }
      case "toggle-theme": {
        const s = window.BinfoStorage.getState();
        window.BinfoStorage.update({ theme: s.theme === "dark" ? "light" : "dark" });
        render();
        break;
      }
      case "start-lesson":
        startLessonByKey(el.dataset.key);
        break;
      case "start-quick":
        startQuickMix(false);
        break;
      case "start-quick-real":
        startQuickMix(true);
        break;
      case "start-mistakes":
        startMistakesReview();
        break;
      case "start-sem-mix":
        startSemesterMix(el.dataset.sem);
        break;
      case "dismiss-mistake":
        window.BinfoStorage.removeMistake(el.dataset.id);
        window.BinfoSound.click();
        render();
        break;
      case "select-mcq": {
        if (!ui.quiz || ui.quiz.status !== "answering") return;
        ui.quiz.selectedOption = Number(el.dataset.idx);
        window.BinfoSound.click();
        render();
        break;
      }
      case "select-tf": {
        if (!ui.quiz || ui.quiz.status !== "answering") return;
        ui.quiz.selectedOption = el.dataset.val === "true";
        window.BinfoSound.click();
        render();
        break;
      }
      case "toggle-multi": {
        if (!ui.quiz || ui.quiz.status !== "answering") return;
        const idx = Number(el.dataset.idx);
        if (ui.quiz.selectedMulti.has(idx)) ui.quiz.selectedMulti.delete(idx);
        else ui.quiz.selectedMulti.add(idx);
        window.BinfoSound.click();
        render();
        break;
      }
      case "match-tap":
        handleMatchTap(el.dataset.side, Number(el.dataset.idx));
        break;
      case "toggle-hint":
        if (ui.quiz) {
          ui.quiz.showHint = !ui.quiz.showHint;
          render();
        }
        break;
      case "check-answer":
        evaluateAnswer();
        break;
      case "skip-question":
        skipQuestion();
        break;
      case "next-question":
        nextStep();
        break;
      case "open-hearts-modal": {
        const s = window.BinfoStorage.getState();
        ui.modal = {
          mood: s.hearts === 0 ? "sad" : "idle",
          title: `Vies : ${s.hearts}/${s.maxHearts} ❤️`,
          body: "Chaque erreur en leçon retire 1 vie — mais tu peux continuer à réviser librement ou recharger tes vies grâce au mode Entraînement / Révision des erreurs !",
          buttons: [
            { label: "🔁 Réviser pour recharger (+2 ❤️)", cls: "btn-green", action: "modal-refill-hearts" },
            { label: "Fermer", cls: "btn-outline", action: "close-modal" }
          ]
        };
        renderModal();
        break;
      }
      case "modal-refill-hearts":
        ui.modal = null;
        window.BinfoStorage.refillHearts(5);
        showToast("❤️ Vies rechargées à 5/5 !");
        window.BinfoSound.match();
        render();
        break;
      case "confirm-quit-quiz":
        ui.modal = {
          mood: "sad",
          title: "Quitter cette leçon ?",
          body: "Ta progression sur cette session ne sera pas comptabilisée en XP.",
          buttons: [
            { label: "Continuer la leçon", cls: "btn-blue", action: "close-modal" },
            { label: "Quitter", cls: "btn-red", action: "quit-quiz" }
          ]
        };
        renderModal();
        break;
      case "quit-quiz":
        ui.modal = null;
        ui.quiz = null;
        ui.view = "learn";
        render();
        break;
      case "confirm-reset":
        ui.modal = {
          mood: "think",
          title: "Réinitialiser toute ta progression ?",
          body: "Ton XP, ta série, tes leçons validées et tes badges seront remis à zéro.",
          buttons: [
            { label: "Annuler", cls: "btn-blue", action: "close-modal" },
            { label: "Oui, tout effacer", cls: "btn-red", action: "do-reset" }
          ]
        };
        renderModal();
        break;
      case "do-reset":
        ui.modal = null;
        window.BinfoStorage.resetAll();
        showToast("Progression réinitialisée.");
        render();
        break;
      case "close-modal":
        ui.modal = null;
        renderModal();
        break;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (ui.view !== "quiz" || !ui.quiz || ui.modal) return;
    const qz = ui.quiz;
    const q = currentQ();
    if (!q) return;

    if (e.key === "Enter") {
      if (qz.status === "answering") {
        if (canCheckCurrent()) {
          e.preventDefault();
          evaluateAnswer();
        }
      } else {
        e.preventDefault();
        nextStep();
      }
      return;
    }

    if (qz.status !== "answering") return;
    const num = Number(e.key);
    if (num >= 1 && num <= 4) {
      if (q.type === "mcq" && q.options[num - 1] !== undefined) {
        qz.selectedOption = num - 1;
        window.BinfoSound.click();
        render();
      } else if (q.type === "multi" && q.options[num - 1] !== undefined) {
        if (qz.selectedMulti.has(num - 1)) qz.selectedMulti.delete(num - 1);
        else qz.selectedMulti.add(num - 1);
        window.BinfoSound.click();
        render();
      } else if (q.type === "tf" && (num === 1 || num === 2)) {
        qz.selectedOption = num === 1;
        window.BinfoSound.click();
        render();
      }
    }
  });

  // Boot!
  render();
  window.addEventListener("load", () => renderMath(appEl));
})();

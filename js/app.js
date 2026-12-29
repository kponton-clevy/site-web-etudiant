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
    modal: null,
    searchFilters: { query: "", semester: "all", subject: "all", difficulty: "all", source: "all", year: "" },
    searchResults: null,
    flashcardIndex: 0,
    flashcardOrder: null,
    flashcardRevealed: false,
    pendingImport: null
  };
  let examTimerId = null;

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
    return window.BinfoQuizUtils.shuffle(arr);
  }

  function showToast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    toastRoot.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  function getSemester(semId) {
    const semester = window.BinfoData.semesters.find((s) => s.id === semId) || window.BinfoData.semesters[0];
    const translated = window.BinfoStorage.getState().language === "en"
      ? window.BinfoTranslations?.registry?.[semester.id]
      : null;
    return translated ? { ...semester, ...translated } : semester;
  }

  function getSubject(semId, subjId) {
    const sem = getSemester(semId);
    const subject = sem.subjects.find((s) => s.id === subjId) || sem.subjects[0];
    const translated = window.BinfoStorage.getState().language === "en"
      ? window.BinfoTranslations?.registry?.[semId]?.subjects?.[subject.id]
      : null;
    return translated ? { ...subject, ...translated } : subject;
  }

  function getRawQuestions(semId, subjId) {
    const list = (window.BinfoData.questions[semId] && window.BinfoData.questions[semId][subjId]) || [];
    const translations = window.BinfoStorage.getState().language === "en"
      ? window.BinfoTranslations?.questions?.[semId]?.[subjId]
      : null;
    return list.map((q, idx) => {
      const localized = translations?.[idx] || {};
      return {
        ...q,
        ...localized,
        id: q.id || `${semId}_${subjId}_${idx}`,
        semesterId: semId,
        subjectId: subjId,
        unit: localized.unit || q.unit || "Révisions clés",
        _groupUnit: q.unit || "Révisions clés",
        difficulty: q.difficulty || 1,
        isGenerated: Boolean(q.isGenerated),
        isBonus: Boolean(q.isBonus)
      };
    });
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

  function ensureAllSemestersLoaded() {
    return Promise.all(window.BinfoData.semesters.map((sem) => ensureSemesterLoaded(sem.id)))
      .then((results) => results.every(Boolean));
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
      if (!unitMap.has(q._groupUnit)) unitMap.set(q._groupUnit, []);
      unitMap.get(q._groupUnit).push(q);
    }

    const units = [];
    let uIdx = 0;
    for (const [, unitQs] of unitMap.entries()) {
      const unitTitle = unitQs[0].unit;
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
    const state = window.BinfoStorage.getState();
    const theme = state.theme || "light";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.lang = state.language === "en" ? "en" : "fr";
    document.title = state.language === "en"
      ? "BinfoLingo — Study for your BINFO exams"
      : "BinfoLingo — Révise tes examens BINFO comme sur Duolingo";
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      state.language === "en"
        ? "Interactive BINFO exam revision app for semesters 1 to 5."
        : "Plateforme de révision interactive de type Duolingo basée sur les annales BINFO (Semestres 1 à 5)."
    );
  }

  function localizeRenderedUi() {
    const language = window.BinfoStorage.getState().language;
    if (window.BinfoI18n) {
      window.BinfoI18n.translate(appEl, language);
      window.BinfoI18n.translate(modalRoot, language);
    }
  }

  function renderLanguagePicker() {
    return `
      <div class="hero-page">
        <section class="panel-card" style="max-width:560px;margin:12vh auto;text-align:center;">
          ${window.BinfoMascot.owlSvg("happy", 110)}
          <h1 class="page-title">Choose your language / Choisis ta langue</h1>
          <p class="page-subtitle">You can change it later in Settings. / Tu pourras la modifier dans les paramètres.</p>
          <div class="backup-actions" style="justify-content:center;">
            <button class="btn btn-blue btn-lg" data-action="choose-language" data-language="fr">🇫🇷 Français</button>
            <button class="btn btn-green btn-lg" data-action="choose-language" data-language="en">🇬🇧 English</button>
          </div>
        </section>
      </div>
    `;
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

  function formatTimer(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  function stopExamTimer() {
    if (examTimerId !== null) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function tickExamTimer() {
    const qz = ui.quiz;
    if (!qz || qz.mode !== "exam") {
      stopExamTimer();
      return;
    }
    const remaining = Math.max(0, Math.ceil((qz.deadlineAt - Date.now()) / 1000));
    const timer = document.getElementById("quiz-timer");
    if (timer) {
      timer.textContent = formatTimer(remaining);
      timer.classList.toggle("is-low", remaining <= 60);
    }
    if (remaining === 0) {
      stopExamTimer();
      finishQuiz(true);
    }
  }

  function startQuiz(config) {
    // config: { title, lessonKey, questions, mode, semesterId, subjectId, durationMinutes }
    stopExamTimer();
    const mode = config.mode || "lesson";
    if (mode === "lesson" && !window.BinfoQuizUtils.canStartLesson(window.BinfoStorage.getState().hearts)) {
      showNoHeartsModal();
      return;
    }
    const qs = window.BinfoQuizUtils.createQuizQueue(config.questions, prepareQuestion);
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
      durationMinutes: config.durationMinutes || 0,
      deadlineAt: config.mode === "exam" ? Date.now() + config.durationMinutes * 60 * 1000 : null,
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
    if (ui.quiz.mode === "exam") {
      examTimerId = setInterval(tickExamTimer, 250);
    }
  }

  function showNoHeartsModal(question) {
    const answer = question ? ` Réponse attendue : ${formatCorrectAnswer(question)}.` : "";
    ui.modal = {
      mood: "sad",
      title: "Plus de vies",
      body: `Tu as utilisé ta dernière vie.${answer} Les réponses données sont conservées, mais cette leçon ne sera pas créditée. Lance un entraînement gratuit pour récupérer jusqu'à 2 vies.`,
      buttons: [
        { label: "🎲 Lancer un entraînement (+2 vies)", cls: "btn-green", action: "start-heart-refill" },
        { label: "Fermer", cls: "btn-outline", action: "close-modal" }
      ]
    };
    render();
  }

  function stopLessonAtZeroHearts(question) {
    ui.quiz = null;
    ui.view = "learn";
    showNoHeartsModal(question);
  }

  function startLessonByKey(lessonKey) {
    const state = window.BinfoStorage.getState();
    if (!window.BinfoQuizUtils.canStartLesson(state.hearts)) {
      showNoHeartsModal();
      return;
    }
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
    const qs = shuffle(state.mistakes.map((m) => findQuestionById(m.id)).filter(Boolean)).slice(0, 10);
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

  function startScheduledReview() {
    showToast("Chargement des questions à réviser…");
    ensureAllSemestersLoaded().then((loaded) => {
      if (!loaded) {
        showToast("Certaines banques de questions n'ont pas pu être chargées.");
        return;
      }
      const dueIds = new Set(window.BinfoStorage.getDueReviewIds());
      const questions = getAllQuestions().filter((q) => dueIds.has(q.id));
      if (!questions.length) {
        showToast("Aucune question à réviser aujourd'hui.");
        render();
        return;
      }
      startQuiz({
        title: "Révision espacée",
        mode: "review",
        questions: shuffle(questions).slice(0, 20),
        semesterId: window.BinfoStorage.getState().activeSemester,
        subjectId: window.BinfoStorage.getState().activeSubject
      });
    });
  }

  function getFavoriteQuestions() {
    const favoriteIds = window.BinfoStorage.getState().favoriteIds;
    return getAllQuestions().filter((q) => favoriteIds[q.id]);
  }

  function getFlashcardQuestions() {
    const questions = getFavoriteQuestions();
    if (!ui.flashcardOrder) return questions;
    const byId = new Map(questions.map((question) => [question.id, question]));
    return ui.flashcardOrder.map((id) => byId.get(id)).filter(Boolean);
  }

  function loadFavoritesAndRun(callback) {
    showToast("Chargement des banques de questions…");
    ensureAllSemestersLoaded().then((loaded) => {
      if (!loaded) {
        showToast("Certaines banques de questions n'ont pas pu être chargées.");
        return;
      }
      callback();
    });
  }

  function startFavoriteQuiz() {
    loadFavoritesAndRun(() => {
      const questions = getFavoriteQuestions();
      if (!questions.length) {
        showToast("Ajoute d'abord des questions à tes favoris.");
        return;
      }
      startQuiz({
        title: "Quiz de mes favoris",
        mode: "practice",
        questions: shuffle(questions).slice(0, 20),
        semesterId: window.BinfoStorage.getState().activeSemester,
        subjectId: window.BinfoStorage.getState().activeSubject
      });
    });
  }

  function startExam() {
    const state = window.BinfoStorage.getState();
    const sem = getSemester(state.activeSemester);
    const subject = getSubject(state.activeSemester, state.activeSubject);
    const durationMinutes = Number(document.getElementById("exam-duration")?.value || 30);
    if (![10, 20, 30, 45, 60].includes(durationMinutes)) {
      showToast("Choisis une durée d'examen valide.");
      return;
    }
    ensureSemesterLoaded(state.activeSemester).then((loaded) => {
      if (!loaded) {
        showToast("La banque de questions n'a pas pu être chargée.");
        return;
      }
      const pool = getRawQuestions(state.activeSemester, state.activeSubject)
        .filter((q) => state.sourceFilter === "all" ||
          (state.sourceFilter === "real" ? !q.isGenerated : q.isGenerated));
      if (!pool.length) {
        showToast("Aucune question disponible pour cet examen.");
        return;
      }
      startQuiz({
        title: `Examen blanc · ${subject.name}`,
        mode: "exam",
        questions: shuffle(pool).slice(0, Math.min(20, pool.length)),
        semesterId: sem.id,
        subjectId: subject.id,
        durationMinutes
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
        if (window.BinfoStorage.getState().hearts === 0) {
          stopLessonAtZeroHearts(q);
          return;
        }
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
    if (qz.mode === "lesson") {
      window.BinfoStorage.recordAnswer(q, false, q.semesterId || qz.semesterId, q.subjectId || qz.subjectId);
      window.BinfoStorage.loseHeart();
      if (window.BinfoStorage.getState().hearts === 0) {
        stopLessonAtZeroHearts(q);
        return;
      }
    } else if (qz.mode === "exam") {
      window.BinfoStorage.recordAnswer(q, false, q.semesterId || qz.semesterId, q.subjectId || qz.subjectId);
    }
    window.BinfoSound.wrong();
    render();
  }

  function nextStep() {
    const qz = ui.quiz;
    const q = currentQ();
    if (!qz || !q) return;
    if (qz.mode === "lesson" && !window.BinfoQuizUtils.canStartLesson(window.BinfoStorage.getState().hearts)) {
      stopLessonAtZeroHearts(q);
      return;
    }

    const wasWrong = qz.status === "wrong";
    qz.queue.shift();

    if (wasWrong && qz.mode !== "quick" && qz.mode !== "exam") {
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

  function finishQuiz(timeExpired = false) {
    const qz = ui.quiz;
    if (!qz) return;
    stopExamTimer();
    ui.modal = null;
    const elapsedSec = Math.max(1, Math.round((Date.now() - qz.startedAt) / 1000));
    const accuracy = Math.round((qz.firstTryCorrect / Math.max(1, qz.initialTotal)) * 100);
    const isPerfect = accuracy === 100;
    const xpBase = qz.mode === "exam" ? qz.firstTryCorrect * 5 : qz.initialTotal * 5;
    const xpBonus = qz.mode === "exam" ? 0 : isPerfect ? 15 : qz.maxCombo >= 3 ? 8 : 0;
    const xpEarned = xpBase + xpBonus;

    // Practice / review mode restores hearts!
    if (qz.mode === "review" || qz.mode === "practice") {
      window.BinfoStorage.refillHearts(2);
    }

    const newBadges = qz.mode === "exam"
      ? window.BinfoStorage.completeExam({
        accuracy,
        correct: qz.firstTryCorrect,
        total: qz.initialTotal,
        durationMinutes: qz.durationMinutes,
        xpEarned
      })
      : window.BinfoStorage.completeLesson(qz.lessonKey, xpEarned, accuracy, isPerfect);

    ui.lastResult = {
      title: qz.title,
      xpEarned,
      accuracy,
      isPerfect,
      elapsedSec,
      realCorrect: qz.realCorrect,
      firstTryCorrect: qz.firstTryCorrect,
      total: qz.initialTotal,
      mode: qz.mode,
      timeExpired,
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
    const activeView = ["search", "flashcards"].includes(ui.view) ? "practice" : ui.view;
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
          <button class="nav-item ${activeView === n.id ? "active" : ""}" data-action="go-view" data-view="${n.id}">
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
    const activeView = ["search", "flashcards"].includes(ui.view) ? "practice" : ui.view;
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
          <button class="mobile-nav-btn ${activeView === n.id ? "active" : ""}" data-action="go-view" data-view="${n.id}">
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
    const dueCount = window.BinfoStorage.getDueReviewIds().length;
    const favoriteCount = Object.keys(state.favoriteIds).length;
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
          <div class="practice-card-icon">⏱️</div>
          <h3>Examen blanc</h3>
          <p>Un test chronométré sur ${escapeHtml(subj.name)} (${sem.short}), avec jusqu'à 20 questions.</p>
          <label class="practice-control-label" for="exam-duration">Durée</label>
          <select id="exam-duration" class="form-select">
            ${[10, 20, 30, 45, 60].map((minutes) => `<option value="${minutes}" ${minutes === 30 ? "selected" : ""}>${minutes} minutes</option>`).join("")}
          </select>
          <button class="btn btn-green btn-block" data-action="start-exam">Démarrer l'examen</button>
        </div>

        <div class="practice-card">
          <div class="practice-card-icon">🧠</div>
          <h3>Révision espacée (${dueCount})</h3>
          <p>Retrouve les questions dues aujourd'hui grâce aux rappels de mémorisation.</p>
          <button class="btn btn-purple btn-block" data-action="start-scheduled-review" ${dueCount === 0 ? "disabled" : ""}>
            ${dueCount ? "Réviser maintenant" : "À jour !"}
          </button>
        </div>

        <div class="practice-card">
          <div class="practice-card-icon">🩹</div>
          <h3>Revoir mes erreurs (${mistakeItems.length})</h3>
          <p>Retente exactement les questions que tu as manquées. Chaque session rend jusqu'à <strong>+2 ❤️</strong>.</p>
          <button class="btn btn-red btn-block" data-action="start-mistakes" ${mistakeItems.length === 0 ? "disabled" : ""}>
            ${mistakeItems.length ? "Corriger mes erreurs" : "Aucune erreur !"}
          </button>
        </div>

        <div class="practice-card">
          <div class="practice-card-icon">⭐</div>
          <h3>Mes favoris (${favoriteCount})</h3>
          <p>Retrouve tes questions enregistrées et révise-les en quiz ou en fiches.</p>
          <div class="practice-card-actions">
            <button class="btn btn-blue btn-block" data-action="start-favorite-quiz" ${favoriteCount === 0 ? "disabled" : ""}>Quiz favoris</button>
            <button class="btn btn-outline btn-block" data-action="open-flashcards">Fiches</button>
          </div>
        </div>

        <div class="practice-card">
          <div class="practice-card-icon">🔎</div>
          <h3>Rechercher une question</h3>
          <p>Filtre les questions par semestre, matière, difficulté, origine ou année.</p>
          <button class="btn btn-blue btn-block" data-action="open-search">Ouvrir la recherche</button>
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

  function renderSearchView() {
    const filters = ui.searchFilters;
    const subjectOptions = window.BinfoData.semesters.flatMap((sem) =>
      sem.subjects.map((subject) => ({
        value: `${sem.id}|${subject.id}`,
        label: `${sem.short} · ${subject.name}`
      }))
    );
    const results = ui.searchResults === null
      ? null
      : ui.searchResults.map((id) => findQuestionById(id)).filter(Boolean);

    return `
      <div class="page-header">
        <h1 class="page-title">Recherche de questions</h1>
        <p class="page-subtitle">Explore toutes les banques chargées localement et lance un quiz ciblé.</p>
      </div>
      <form class="panel-card search-form" data-form="question-search">
        <label class="search-field search-query-field">
          <span>Mots-clés</span>
          <input name="query" type="search" value="${escapeHtml(filters.query)}" placeholder="Ex. intégrale, graphe, mémoire…" />
        </label>
        <label class="search-field">
          <span>Semestre</span>
          <select name="semester" class="form-select">
            <option value="all">Tous</option>
            ${window.BinfoData.semesters.map((sem) => `<option value="${sem.id}" ${filters.semester === sem.id ? "selected" : ""}>${sem.name}</option>`).join("")}
          </select>
        </label>
        <label class="search-field">
          <span>Matière</span>
          <select name="subject" class="form-select">
            <option value="all">Toutes</option>
            ${subjectOptions.map((subject) => `<option value="${escapeHtml(subject.value)}" ${filters.subject === subject.value ? "selected" : ""}>${escapeHtml(subject.label)}</option>`).join("")}
          </select>
        </label>
        <label class="search-field">
          <span>Difficulté</span>
          <select name="difficulty" class="form-select">
            <option value="all" ${filters.difficulty === "all" ? "selected" : ""}>Toutes</option>
            ${[1, 2, 3].map((level) => `<option value="${level}" ${filters.difficulty === String(level) ? "selected" : ""}>${level}/3</option>`).join("")}
          </select>
        </label>
        <label class="search-field">
          <span>Origine</span>
          <select name="source" class="form-select">
            <option value="all" ${filters.source === "all" ? "selected" : ""}>Toutes</option>
            <option value="real" ${filters.source === "real" ? "selected" : ""}>Annales</option>
            <option value="generated" ${filters.source === "generated" ? "selected" : ""}>Exercices générés</option>
          </select>
        </label>
        <label class="search-field">
          <span>Année</span>
          <input name="year" type="number" min="2000" max="2100" value="${escapeHtml(filters.year)}" placeholder="Toutes" />
        </label>
        <button class="btn btn-blue search-submit" type="submit">Rechercher</button>
      </form>
      ${results === null ? "" : `
        <div class="search-results-heading">
          <h2>${results.length} résultat${results.length > 1 ? "s" : ""}</h2>
          <button class="btn btn-green btn-sm" data-action="start-search-quiz" ${results.length === 0 ? "disabled" : ""}>Quiz (${Math.min(results.length, 20)} questions)</button>
        </div>
        ${results.length ? `<div class="search-results-list">
          ${results.slice(0, 50).map((q) => `
            <article class="search-result-card">
              <div>
                <p class="search-result-question">${escapeHtml(q.question)}</p>
                <p class="search-result-meta">${escapeHtml(getSemester(q.semesterId).short)} · ${escapeHtml(getSubject(q.semesterId, q.subjectId).name)} · ${escapeHtml(q.unit)} · ${escapeHtml(q.source)}</p>
              </div>
              <button class="favorite-button ${window.BinfoStorage.getState().favoriteIds[q.id] ? "is-favorite" : ""}" data-action="toggle-favorite" data-id="${escapeHtml(q.id)}" aria-label="${window.BinfoStorage.getState().favoriteIds[q.id] ? "Retirer des favoris" : "Ajouter aux favoris"}" aria-pressed="${Boolean(window.BinfoStorage.getState().favoriteIds[q.id])}">${window.BinfoStorage.getState().favoriteIds[q.id] ? "★" : "☆"}</button>
            </article>
          `).join("")}
        </div>${results.length > 50 ? `<p class="panel-sub">Affichage des 50 premières questions. Affine les filtres pour réduire les résultats.</p>` : ""}`
        : `<div class="empty-state"><h3>Aucune question trouvée</h3><p>Essaie d'élargir tes filtres ou de modifier les mots-clés.</p></div>`}
      `}
      <button class="btn btn-outline btn-sm" data-action="go-view" data-view="practice">← Retour aux révisions</button>
    `;
  }

  function renderFlashcardsView() {
    const questions = getFlashcardQuestions();
    const q = questions[ui.flashcardIndex] || null;
    if (!q) {
      return `
        <div class="page-header">
          <h1 class="page-title">Fiches de révision</h1>
          <p class="page-subtitle">Les questions mises en favori deviennent des fiches à mémoriser.</p>
        </div>
        <div class="empty-state">
          <h3>Aucun favori pour le moment</h3>
          <p>Ajoute des questions avec l'étoile pendant un quiz ou dans la recherche.</p>
          <button class="btn btn-blue" data-action="go-view" data-view="practice">Retour aux révisions</button>
        </div>
      `;
    }

    const subject = getSubject(q.semesterId, q.subjectId);
    return `
      <div class="page-header">
        <h1 class="page-title">Fiches de révision</h1>
        <p class="page-subtitle">${ui.flashcardIndex + 1} / ${questions.length} · ${escapeHtml(subject.name)} · ${escapeHtml(q.unit)}</p>
      </div>
      <article class="flashcard">
        <div class="flashcard-label">${q.isBonus ? "🎁 Campagne bonus" : q.isGenerated ? "Exercice généré" : "Annale"} · ${escapeHtml(q.source)}</div>
        <div class="flashcard-question">${escapeHtml(q.question)}</div>
        ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ""}
        ${ui.flashcardRevealed
          ? `<div class="flashcard-answer"><strong>Réponse</strong><p>${escapeHtml(formatCorrectAnswer(q))}</p>${q.explanation ? `<p class="flashcard-explanation">${escapeHtml(q.explanation)}</p>` : ""}</div>`
          : `<button class="btn btn-blue" data-action="reveal-flashcard">Afficher la réponse</button>`}
        <button class="favorite-button is-favorite flashcard-favorite" data-action="toggle-favorite" data-id="${escapeHtml(q.id)}" aria-label="Retirer des favoris" aria-pressed="true">★</button>
      </article>
      <div class="flashcard-controls">
        <button class="btn btn-outline" data-action="flashcard-previous" ${ui.flashcardIndex === 0 ? "disabled" : ""}>← Précédente</button>
        <button class="btn btn-green" data-action="flashcard-next" ${ui.flashcardIndex >= questions.length - 1 ? "disabled" : ""}>Suivante →</button>
      </div>
      <button class="btn btn-outline btn-sm" data-action="go-view" data-view="practice">← Retour aux révisions</button>
    `;
  }

  function runQuestionSearch(form) {
    const data = new FormData(form);
    ui.searchFilters = {
      query: String(data.get("query") || "").trim(),
      semester: String(data.get("semester") || "all"),
      subject: String(data.get("subject") || "all"),
      difficulty: String(data.get("difficulty") || "all"),
      source: String(data.get("source") || "all"),
      year: String(data.get("year") || "").trim()
    };
    showToast("Recherche dans les banques de questions…");
    ensureAllSemestersLoaded().then((loaded) => {
      if (!loaded) {
        showToast("Certaines banques de questions n'ont pas pu être chargées.");
        return;
      }
      const normalize = (text) => String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      const query = normalize(ui.searchFilters.query);
      ui.searchResults = getAllQuestions()
        .filter((q) => {
          const semMatches = ui.searchFilters.semester === "all" || q.semesterId === ui.searchFilters.semester;
          const subjectMatches = ui.searchFilters.subject === "all" || `${q.semesterId}|${q.subjectId}` === ui.searchFilters.subject;
          const difficultyMatches = ui.searchFilters.difficulty === "all" || String(q.difficulty) === ui.searchFilters.difficulty;
          const sourceMatches = ui.searchFilters.source === "all" ||
            (ui.searchFilters.source === "generated" ? q.isGenerated : !q.isGenerated);
          const yearMatches = !ui.searchFilters.year || String(q.source).includes(ui.searchFilters.year);
          const searchable = normalize([q.question, q.unit, q.source, q.explanation, ...(q.options || [])].join(" "));
          return semMatches && subjectMatches && difficultyMatches && sourceMatches && yearMatches && (!query || searchable.includes(query));
        })
        .map((q) => q.id);
      render();
    });
  }

  function renderBadgesView() {
    const state = window.BinfoStorage.getState();
    const globalAcc = state.totalAnswered ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    const realMastered = Object.keys(state.answeredRealIds).length;
    const allQs = getAllQuestions();
    const totalReal = allQs.filter((q) => !q.isGenerated).length;
    const subjectProgress = window.BinfoData.semesters.flatMap((sem) =>
      sem.subjects.map((subject) => ({
        semester: sem.short,
        subject,
        stats: getSubjectStats(sem.id, subject.id)
      }))
    );
    const weakTopics = state.mistakes.reduce((topics, mistake) => {
      const q = findQuestionById(mistake.id);
      if (!q) return topics;
      const key = `${q.semesterId}|${q.subjectId}|${q.unit}`;
      if (!topics[key]) topics[key] = { semesterId: q.semesterId, subjectId: q.subjectId, unit: q.unit, count: 0 };
      topics[key].count += 1;
      return topics;
    }, {});
    const topWeakTopics = Object.values(weakTopics).sort((a, b) => b.count - a.count).slice(0, 5);
    const recentExams = state.examResults.slice(-5).reverse();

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

      <div class="analytics-grid">
        <section class="panel-card">
          <h3>📚 Maîtrise par matière</h3>
          <div class="subject-progress-list">
            ${subjectProgress.map(({ semester, subject, stats }) => `
              <div class="subject-progress-row">
                <div class="subject-progress-label">
                  <span>${subject.emoji} ${escapeHtml(subject.name)} <small>${escapeHtml(semester)}</small></span>
                  <strong>${stats.mastered}/${stats.total}</strong>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${stats.pct}%;background:${subject.color};"></div></div>
              </div>
            `).join("")}
          </div>
        </section>
        <div class="analytics-side">
          <section class="panel-card">
            <h3>🎯 À retravailler</h3>
            ${topWeakTopics.length ? `<ol class="weak-topic-list">${topWeakTopics.map((topic) => `
              <li><span>${escapeHtml(getSemester(topic.semesterId).short)} · ${escapeHtml(getSubject(topic.semesterId, topic.subjectId).name)}<br /><strong>${escapeHtml(topic.unit)}</strong></span><b>${topic.count}</b></li>
            `).join("")}</ol>` : `<p class="panel-sub">Aucune erreur enregistrée pour le moment.</p>`}
          </section>
          <section class="panel-card">
            <h3>⏱️ Examens blancs (${state.examResults.length})</h3>
            ${recentExams.length ? `<ol class="exam-history-list">${recentExams.map((exam) => `
              <li><span>${new Date(exam.completedAt).toLocaleDateString(state.language === "en" ? "en-US" : "fr-FR")} · ${exam.correct}/${exam.total} · ${exam.durationMinutes} min</span><strong>${exam.accuracy}%</strong></li>
            `).join("")}</ol>` : `<p class="panel-sub">Tes résultats d'examen apparaîtront ici.</p>`}
          </section>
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
        <p class="panel-sub">Langue de l’application</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <button class="filter-pill ${state.language === "fr" ? "active" : ""}" data-action="choose-language" data-language="fr">🇫🇷 Français</button>
          <button class="filter-pill ${state.language === "en" ? "active" : ""}" data-action="choose-language" data-language="en">🇬🇧 English</button>
        </div>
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
        <p class="panel-sub">Cette action efface définitivement ta progression enregistrée sur cet appareil.</p>
        <button class="btn btn-red btn-sm" data-action="confirm-reset">
          Réinitialiser toute ma progression
        </button>
        <hr class="settings-divider" />
        <h3>💾 Sauvegarde</h3>
        <p class="panel-sub">Exporte tes données ou importe une sauvegarde en remplaçant la progression actuelle.</p>
        <div class="backup-actions">
          <button class="btn btn-outline btn-sm" data-action="export-progress">Exporter ma progression</button>
          <button class="btn btn-blue btn-sm" data-action="choose-import">Importer une sauvegarde</button>
          <input id="progress-import-file" type="file" accept="application/json,.json" hidden />
        </div>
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
          ${qz.mode === "exam" ? `<span class="quiz-timer" id="quiz-timer" role="timer" aria-label="Temps restant" aria-live="off">${formatTimer(Math.max(0, Math.ceil((qz.deadlineAt - Date.now()) / 1000)))}</span>` : ""}
          <div class="quiz-hearts ${qz.status === "wrong" && qz.mode === "lesson" ? "shake" : ""}">
            ${qz.mode === "lesson" ? renderHeartsIcons(state.hearts, state.maxHearts) : qz.mode === "exam" ? "EXAMEN" : "∞"}
          </div>
        </header>

        <main class="quiz-body">
          <div class="quiz-meta-row">
            <span class="type-label">${typeLabels[q.type] || "Question"}</span>
            <span class="source-badge ${q.isGenerated ? "generated" : "real"}">
              ${q.isBonus ? "🎁 Campagne bonus" : q.isGenerated ? "✨ Exercice généré" : "🎓 Annale"} • ${escapeHtml(q.source)}
            </span>
            <span class="difficulty-dots" title="Difficulté ${q.difficulty}/3">${diffDots}</span>
            <button class="favorite-button ${state.favoriteIds[q.id] ? "is-favorite" : ""}" data-action="toggle-favorite" data-id="${escapeHtml(q.id)}" aria-label="${state.favoriteIds[q.id] ? "Retirer des favoris" : "Ajouter aux favoris"}" aria-pressed="${Boolean(state.favoriteIds[q.id])}">${state.favoriteIds[q.id] ? "★" : "☆"}</button>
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
        <h1 class="complete-title">${r.mode === "exam" ? (r.timeExpired ? "Temps écoulé !" : "Examen terminé !") : r.isPerfect ? "Leçon parfaite ! 💎" : "Leçon terminée ! 🎉"}</h1>
        <p class="complete-sub">
          ${escapeHtml(r.title)} • ${r.mode === "exam" ? `<strong>${r.firstTryCorrect || 0}/${r.total}</strong> bonnes réponses${r.timeExpired ? " · examen interrompu par le chronomètre" : ""}` : `<strong>${r.realCorrect}</strong> vraie${r.realCorrect > 1 ? "s" : ""} annale${r.realCorrect > 1 ? "s" : ""} maîtrisée${r.realCorrect > 1 ? "s" : ""}`}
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
    localizeRenderedUi();
  }

  function render() {
    applyTheme();
    const state = window.BinfoStorage.getState();

    if (!state.language) {
      appEl.innerHTML = renderLanguagePicker();
      renderModal();
      return;
    }

    if (!state.onboarded) {
      appEl.innerHTML = renderOnboarding();
      renderModal();
      localizeRenderedUi();
      return;
    }

    if (ui.view === "quiz") {
      appEl.innerHTML = renderQuizView();
      renderModal();
      localizeRenderedUi();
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
      localizeRenderedUi();
      return;
    }

    let mainContent = "";
    if (ui.view === "learn") mainContent = renderLearnView();
    else if (ui.view === "subjects") mainContent = renderSubjectsView();
    else if (ui.view === "practice") mainContent = renderPracticeView();
    else if (ui.view === "badges") mainContent = renderBadgesView();
    else if (ui.view === "search") mainContent = renderSearchView();
    else if (ui.view === "flashcards") mainContent = renderFlashcardsView();

    appEl.innerHTML = `
      ${renderMobileChrome()}
      <div class="shell-layout">
        ${renderSidebar()}
        <main class="main-col">${mainContent}</main>
        ${renderRightbar()}
      </div>
    `;
    renderModal();
    localizeRenderedUi();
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
      case "choose-language": {
        window.BinfoStorage.update({ language: el.dataset.language });
        window.BinfoSound.click();
        render();
        break;
      }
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
        if (ui.view === "practice" || ui.view === "badges") {
          ensureAllSemestersLoaded().then((loaded) => {
            if (!loaded) showToast("Certaines banques de questions n'ont pas pu être chargées.");
            render();
          });
        }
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
      case "start-exam":
        startExam();
        break;
      case "start-scheduled-review":
        startScheduledReview();
        break;
      case "start-favorite-quiz":
        startFavoriteQuiz();
        break;
      case "open-search":
        ui.view = "search";
        ui.searchResults = null;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      case "open-flashcards":
        loadFavoritesAndRun(() => {
          ui.view = "flashcards";
          ui.flashcardIndex = 0;
          ui.flashcardOrder = shuffle(getFavoriteQuestions().map((question) => question.id));
          ui.flashcardRevealed = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        break;
      case "start-search-quiz": {
        const questions = shuffle((ui.searchResults || [])
          .map((id) => findQuestionById(id))
          .filter(Boolean)
        ).slice(0, 20);
        startQuiz({
          title: "Quiz de recherche",
          mode: "practice",
          questions,
          semesterId: window.BinfoStorage.getState().activeSemester,
          subjectId: window.BinfoStorage.getState().activeSubject
        });
        break;
      }
      case "toggle-favorite": {
        const isFavorite = window.BinfoStorage.toggleFavorite(el.dataset.id);
        if (ui.view === "flashcards") {
          if (isFavorite && !ui.flashcardOrder.includes(el.dataset.id)) ui.flashcardOrder.push(el.dataset.id);
          if (!isFavorite) ui.flashcardOrder = ui.flashcardOrder.filter((id) => id !== el.dataset.id);
        }
        if (ui.view === "flashcards" && !isFavorite) {
          ui.flashcardIndex = Math.max(0, Math.min(ui.flashcardIndex, getFlashcardQuestions().length - 1));
          ui.flashcardRevealed = false;
        }
        render();
        break;
      }
      case "reveal-flashcard":
        ui.flashcardRevealed = true;
        render();
        break;
      case "flashcard-previous":
        ui.flashcardIndex = Math.max(0, ui.flashcardIndex - 1);
        ui.flashcardRevealed = false;
        render();
        break;
      case "flashcard-next":
        ui.flashcardIndex = Math.min(getFlashcardQuestions().length - 1, ui.flashcardIndex + 1);
        ui.flashcardRevealed = false;
        render();
        break;
      case "export-progress": {
        const blob = new Blob([JSON.stringify(window.BinfoStorage.createBackup(), null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `binfolingo-progression-${new Date().toISOString().slice(0, 10)}.json`;
        link.style.display = "none";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("Sauvegarde exportée.");
        break;
      }
      case "choose-import":
        document.getElementById("progress-import-file")?.click();
        break;
      case "cancel-import":
        ui.pendingImport = null;
        ui.modal = null;
        renderModal();
        break;
      case "confirm-import":
        try {
          window.BinfoStorage.importBackup(ui.pendingImport);
          ui.pendingImport = null;
          ui.modal = null;
          ui.quiz = null;
          ui.view = "learn";
          showToast("Progression importée.");
          render();
        } catch (error) {
          console.error("Impossible d'importer la sauvegarde :", error);
          showToast(error.message || "La sauvegarde n'a pas pu être importée.");
        }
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
          body: "Chaque erreur ou question passée en leçon retire une vie. Termine un entraînement ou une révision pour récupérer jusqu'à 2 vies.",
          buttons: [
            { label: "🎲 Lancer un entraînement (+2 ❤️)", cls: "btn-green", action: "start-heart-refill" },
            { label: "Fermer", cls: "btn-outline", action: "close-modal" }
          ]
        };
        renderModal();
        break;
      }
      case "start-heart-refill":
        ui.modal = null;
        startQuickMix(false);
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
        stopExamTimer();
        ui.modal = null;
        ui.quiz = null;
        ui.view = "learn";
        render();
        break;
      case "confirm-reset":
        ui.modal = {
          mood: "think",
          title: "Réinitialiser toute ta progression ?",
          body: "Ton XP, ta série, tes favoris, tes révisions programmées, ton historique d'examens, tes erreurs, tes leçons et tes badges seront effacés.",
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
        ui.pendingImport = null;
        renderModal();
        break;
    }
  });

  document.addEventListener("submit", (e) => {
    const form = e.target.closest('[data-form="question-search"]');
    if (!form) return;
    e.preventDefault();
    runQuestionSearch(form);
  });

  document.addEventListener("change", async (e) => {
    if (e.target.id !== "progress-import-file") return;
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      window.BinfoStorage.validateBackup(payload);
      ui.pendingImport = payload;
      ui.modal = {
        mood: "think",
        title: "Remplacer la progression actuelle ?",
        body: "Cette sauvegarde remplacera toutes les données de progression actuellement enregistrées sur cet appareil. Cette action ne peut pas être annulée.",
        buttons: [
          { label: "Annuler", cls: "btn-outline", action: "cancel-import" },
          { label: "Remplacer ma progression", cls: "btn-blue", action: "confirm-import" }
        ]
      };
      renderModal();
    } catch (error) {
      console.error("Fichier de sauvegarde invalide :", error);
      showToast(error.message || "Impossible de lire ce fichier de sauvegarde.");
    } finally {
      e.target.value = "";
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

(function () {
  const phraseMap = {
    ...(window.BinfoUiEnglish || {}),
    "Apprendre": "Learn",
    "Parcours": "Learning path",
    "Matières": "Subjects",
    "Révision": "Practice",
    "Réviser": "Review",
    "Parcours guidé": "Guided learning path",
    "Vies :": "Lives:",
    "Plus de vies": "Out of hearts",
    "Chaque erreur ou question passée en leçon retire une vie.": "Each wrong or skipped lesson question costs one heart.",
    "Tu as utilisé ta dernière vie.": "You used your last heart.",
    "Réponse attendue :": "Expected answer:",
    "Les réponses données sont conservées, mais cette leçon ne sera pas créditée.": "Your answers are saved, but this lesson will not count as complete.",
    "Lance un entraînement gratuit pour récupérer jusqu'à 2 vies.": "Start a free practice session to earn up to 2 hearts.",
    "🎲 Lancer un entraînement (+2 vies)": "🎲 Start free practice (+2 hearts)",
    "🎲 Lancer un entraînement (+2 ❤️)": "🎲 Start free practice (+2 ❤️)",
    "Chaque erreur ou question passée en leçon retire une vie. Termine un entraînement ou une révision pour récupérer jusqu'à 2 vies.": "Each wrong or skipped lesson question costs one heart. Complete a practice or review session to earn up to 2 hearts.",
    "Lance un entraînement": "Start practice",
    "Annale": "Past exam",
    "Annales": "Past exams",
    "annale": "past exam",
    "annales": "past exams",
    "Annales réussies": "Successful past exams",
    "Tu as réussi": "You have answered",
    "Ex. intégrale, graphe, mémoire…": "e.g. integral, graph, memory...",
    "Générées": "Generated",
    "générées": "generated",
    "Erreur": "Mistake",
    "erreur": "mistake",
    "erreurs": "mistakes",
    "Unité": "Unit",
    "unité": "unit",
    "vraie": "real",
    "vraies": "real",
    "maîtrisée": "mastered",
    "maîtrisées": "mastered"
  };
  const phrases = Object.entries(phraseMap).sort((a, b) => b[0].length - a[0].length);
  const dynamicPatterns = [
    [/^(\d+) matières • (\d+) questions$/i, "$1 subjects • $2 questions"],
    [/^(\d+) issues d'annales$/i, "$1 from past exams"],
    [/^(\d+) questions maîtrisées •$/i, "$1 mastered questions •"],
    [/^Unité (\d+) •/i, "Unit $1 •"],
    [/^(\d+) q\. • (\d+) annales$/i, "$1 Q • $2 past exams"],
    [/^(\d+) q\. • générées$/i, "$1 Q • generated"],
    [/^Révision espacée \((\d+)\)$/i, "Spaced review ($1)"],
    [/^Revoir mes erreurs \((\d+)\)$/i, "Review my mistakes ($1)"],
    [/^Mes favoris \((\d+)\)$/i, "My favorites ($1)"],
    [/^Quiz \((\d+) questions\)$/i, "Quiz ($1 questions)"],
    [/^(\d+) résultat(s?)$/i, "$1 result$2"],
    [/^(\d+) bonnes réponses$/i, "$1 correct answers"],
    [/^(\d+) vraie?s? annale?s? maîtrisée?s?$/i, "$1 real past exam questions mastered"],
    [/^Encore (\d+) XP pour valider ta journée\.$/i, "Earn $1 more XP to reach today's goal."],
    [/^(\d+) m(?:atières)? • (\d+) questions$/i, "$1 subjects • $2 questions"]
  ];

  function translateText(value) {
    const trimmed = value.trim();
    if (!trimmed) return value;
    if (trimmed.includes("Choose your language") || trimmed.includes("You can change it later")) return value;
    if (trimmed === "Français" || trimmed === "🇫🇷 Français" || trimmed === "English" || trimmed === "🇬🇧 English") {
      return value;
    }
    const exact = phraseMap[trimmed];
    if (exact) return value.replace(trimmed, exact);
    for (const [pattern, replacement] of dynamicPatterns) {
      if (pattern.test(trimmed)) return value.replace(trimmed, trimmed.replace(pattern, replacement));
    }

    return phrases.reduce((text, [source, target]) => {
      if (source.length < 4 || source.includes("Français") || source.includes("English")) return text;
      const escaped = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return text.replace(new RegExp(escaped, "gi"), target);
    }, value);
  }

  function translate(root, language) {
    if (!root || language !== "en") return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement?.closest("script, style, code, pre, .katex")
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      walker.currentNode.nodeValue = translateText(walker.currentNode.nodeValue);
    }

    root.querySelectorAll("[title], [placeholder], [aria-label]").forEach((element) => {
      for (const attribute of ["title", "placeholder", "aria-label"]) {
        if (element.hasAttribute(attribute)) {
          element.setAttribute(attribute, translateText(element.getAttribute(attribute)));
        }
      }
    });
  }

  window.BinfoI18n = { translate, translateText };
})();

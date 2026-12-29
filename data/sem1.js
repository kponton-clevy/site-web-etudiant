/* ==========================================================================
   BinfoLingo — Semestre 1 Question Bank (100% authentic past exams)
   ========================================================================== */
window.BinfoData.questions.s1 = {
  calculus: [
    {
      type: "input",
      unit: "Suites numériques",
      question: "La suite $a_k = 11e^{-5^k} + \\log 3$ est-elle convergente ? Si oui, quelle est sa limite ?",
      answer: ["log 3", "log(3)", "ln 3", "ln(3)"],
      hint: "Que vaut $e^{-5^k}$ quand $k \\to +\\infty$ ?",
      explanation: "Comme $5^k \\to +\\infty$, on a $-5^k \\to -\\infty$, donc $e^{-5^k} \\to 0$. Ainsi $\\lim_{k\\to\\infty} a_k = \\log 3$.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Suites numériques",
      question: "Calculer la limite lorsque $k \\to +\\infty$ de la suite $a_k = 22 + \\frac{(-1)^k}{5k^7}$.",
      answer: "22",
      explanation: "On a $\\left|\\frac{(-1)^k}{5k^7}\\right| = \\frac{1}{5k^7} \\to 0$, donc $a_k \\to 22$.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Suites numériques",
      question: "Quel est le comportement de la suite $a_k = 5 + \\frac{18k^3}{2k}$ lorsque $k \\to +\\infty$ ?",
      options: ["Converge vers 5", "Converge vers 14", "Diverge vers +∞", "Converge vers 0"],
      answer: 2,
      explanation: "$a_k = 5 + 9k^2 \\to +\\infty$, la suite est donc divergente.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Suites numériques",
      question: "Calculer la limite de la suite $a_k = \\frac{7k^7 - 5k^4 + 3k^3 - 7k - 5}{3k^7 + 21k^4 - 71k^3 + 2k - 19}$.",
      answer: ["7/3", "7 / 3"],
      hint: "Compare les degrés du numérateur et du dénominateur.",
      explanation: "Quotient de deux polynômes de même degré 7 : la limite vaut le rapport des coefficients dominants, soit $7/3$.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Suites numériques",
      question: "La suite $a_k = \\frac{112k^3 + 23k + 20}{7k^5 + (\\log 7)k - 11}$ est-elle convergente ? Si oui, vers quelle limite ?",
      options: ["Converge vers 16", "Converge vers 0", "Diverge vers +∞", "Converge vers 112/7"],
      answer: 1,
      explanation: "Le degré du numérateur (3) est strictement inférieur à celui du dénominateur (5), donc $a_k \\to 0$.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Suites numériques",
      question: "Calculer la limite lorsque $k \\to +\\infty$ de $a_k = -17 - \\frac{(-1)^k}{11k^2}$.",
      answer: "-17",
      explanation: "Comme $\\lim_{k\\to\\infty} \\frac{(-1)^k}{11k^2} = 0$, la suite converge vers $-17$.",
      source: "Calculus Exam — Janvier 2021",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Suites numériques",
      question: "Calculer la limite de la suite $a_k = \\log\\left(1 + \\frac{1}{k}\\right)$ lorsque $k \\to +\\infty$.",
      answer: "0",
      explanation: "Par continuité de $\\log(1+x)$ en $0$, $\\lim_{k\\to\\infty} \\log(1 + 1/k) = \\log(1) = 0$.",
      source: "Calculus I Exam — Janvier 2019",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "tf",
      unit: "Séries numériques",
      question: "La série $\\sum_{k=0}^{\\infty} \\left(\\frac{1}{7} + \\frac{(-1)^k}{13^k}\\right)$ est convergente.",
      answer: false,
      explanation: "Le terme général $u_k = \\frac{1}{7} + \\frac{(-1)^k}{13^k}$ converge vers $\\frac{1}{7} \\neq 0$, donc la série diverge grossièrement.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Séries numériques",
      question: "Calculer la somme de la série convergente $\\sum_{k=0}^{\\infty} 60\\left(-\\frac{5}{7}\\right)^k$.",
      answer: "35",
      hint: "Formule géométrique : $\\frac{a}{1 - q}$.",
      explanation: "Série géométrique de raison $q = -5/7$ ($|q|<1$) : $\\frac{60}{1 - (-5/7)} = \\frac{60}{12/7} = 35$.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Séries numériques",
      question: "Calculer la somme de la série $\\sum_{k=2}^{\\infty} 84\\left(-\\frac{5}{7}\\right)^k$.",
      answer: "25",
      hint: "N'oublie pas que la somme démarre à $k = 2$ !",
      explanation: "Le premier terme ($k=2$) vaut $84\\cdot\\frac{25}{49} = \\frac{300}{7}$. La somme vaut $\\frac{300/7}{1 + 5/7} = \\frac{300}{12} = 25$.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Séries numériques",
      question: "Calculer la somme de la série $\\sum_{k=2}^{\\infty} (-66)\\left(\\frac{5}{11}\\right)^k$.",
      answer: "-25",
      explanation: "Série géométrique démarrant à $k=2$ : $-66 \\cdot \\frac{(5/11)^2}{1 - 5/11} = -66 \\cdot \\frac{25/121}{6/11} = -25$.",
      source: "Calculus Exam — Janvier 2021",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Séries numériques",
      question: "Calculer la somme de la série $\\sum_{k=0}^{\\infty} 10\\left(-\\frac{3}{7}\\right)^k$.",
      answer: "7",
      explanation: "Série géométrique de raison $-3/7$ ($|-3/7|<1$) : $10 \\cdot \\frac{1}{1 - (-3/7)} = \\frac{10}{10/7} = 7$.",
      source: "Calculus I Exam — Janvier 2020",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Séries numériques",
      question: "Calculer la valeur de $\\sum_{k=2}^{\\infty} (-1)^{2-3k}\\left(-\\frac{5}{7}\\right)^k$ (fraction irréductible).",
      answer: "25/14",
      explanation: "Comme $(-1)^{2-3k} = (-1)^k$, le terme général devient $(5/7)^k$. La somme vaut $\\frac{(5/7)^2}{1 - 5/7} = \\frac{25/49}{2/7} = \\frac{25}{14}$.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 3
    },
    {
      type: "input",
      unit: "Séries numériques",
      question: "Calculer la valeur exacte de la série $\\sum_{k=2}^{\\infty} (-3)^{2-k}\\left(\\frac{3}{5}\\right)^{k+1}$ (fraction irréductible).",
      answer: "9/50",
      explanation: "$(-3)^{2-k}(3/5)^{k+1} = \\frac{27}{5}(-1/5)^k$. La somme vaut $\\frac{27}{5}\\left(\\frac{5}{6} - 1 + \\frac{1}{5}\\right) = \\frac{27}{5}\\cdot\\frac{1}{30} = \\frac{9}{50}$.",
      source: "Calculus I Exam — Janvier 2020",
      isGenerated: false,
      difficulty: 3
    },
    {
      type: "mcq",
      unit: "Primitives et Intégrales",
      question: "Quelle est une primitive de $f(x) = 2x e^{4x^2}$ ?",
      options: ["$\\frac{1}{4}e^{4x^2}$", "$\\frac{1}{2}e^{4x^2}$", "$8x^2 e^{4x^2}$", "$\\frac{1}{8}e^{4x^2}$"],
      answer: 0,
      explanation: "En posant $u = 4x^2$, $du = 8x\\,dx$, donc $\\int 2x e^{4x^2}dx = \\frac{1}{4}\\int e^u du = \\frac{1}{4}e^{4x^2} + C$.",
      source: "Calculus Exam — Janvier 2022",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Primitives et Intégrales",
      question: "Calculer la valeur de l'intégrale $\\int_{0}^{1} (13x^{12} - 7x^6 + 18x^2 - 21)\\,dx$.",
      answer: "-15",
      explanation: "Une primitive est $F(x) = x^{13} - x^7 + 6x^3 - 21x$. D'où $F(1) - F(0) = 1 - 1 + 6 - 21 = -15$.",
      source: "Calculus Exam — Janvier 2021",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Primitives et Intégrales",
      question: "On écrit $\\int (2x^2 - 3)\\sin x\\,dx = C(x)\\cos x + D(x)\\sin x$. Que valent $C(x)$ et $D(x)$ ?",
      options: [
        "$C(x) = -2x^2 + 7$ et $D(x) = 4x$",
        "$C(x) = 2x^2 - 7$ et $D(x) = -4x$",
        "$C(x) = -2x^2 + 3$ et $D(x) = 4x$",
        "$C(x) = 4x$ et $D(x) = -2x^2 + 7$"
      ],
      answer: 0,
      explanation: "Par intégrations par parties successives, on obtient $(-2x^2 + 7)\\cos x + 4x\\sin x$.",
      source: "Calculus I Exam — Janvier 2020",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Primitives et Intégrales",
      question: "Quelle est la valeur de l'intégrale $\\int_{0}^{\\pi} (x^3 + 5x^2 + 1)\\cos x\\,dx$ ?",
      options: [
        "$12 - 3\\pi^2 - 10\\pi$",
        "$\\pi^3 + 5\\pi^2 - 6\\pi - 18$",
        "$3\\pi^2 + 10\\pi - 12$",
        "$12 + 3\\pi^2 + 10\\pi$"
      ],
      answer: 0,
      explanation: "La primitive vaut $(3x^2+10x-6)\\cos x + (x^3+5x^2-6x-9)\\sin x$. En évaluant entre $0$ et $\\pi$, on obtient $-(3\\pi^2+10\\pi-6) - (-6) = 12 - 3\\pi^2 - 10\\pi$.",
      source: "Calculus I Exam — Janvier 2019",
      isGenerated: false,
      difficulty: 3
    }
  ],

  maths_discretes_1: [
    {
      type: "mcq",
      unit: "Logique et Tables de vérité",
      question: "Quelle est la contraposée de l'assertion $\\neg\\varphi \\Rightarrow (\\varphi \\Rightarrow \\neg\\psi)$ ?",
      options: [
        "$\\neg\\varphi \\Rightarrow \\neg(\\varphi \\Rightarrow \\neg\\psi)$",
        "$(\\varphi \\wedge \\neg\\psi) \\Rightarrow \\varphi$",
        "$(\\neg\\varphi \\wedge \\neg\\psi) \\Rightarrow \\neg\\varphi$",
        "$(\\varphi \\wedge \\psi) \\Rightarrow \\varphi$"
      ],
      answer: 3,
      explanation: "La contraposée de $P \\Rightarrow Q$ est $\\neg Q \\Rightarrow \\neg P$. Or $\\neg(\\varphi \\Rightarrow \\neg\\psi) \\equiv \\varphi \\wedge \\psi$ et $\\neg(\\neg\\varphi) \\equiv \\varphi$, d'où $(\\varphi \\wedge \\psi) \\Rightarrow \\varphi$.",
      source: "Quiz 01 — 30 septembre 2024",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "tf",
      unit: "Logique et Tables de vérité",
      question: "Si $\\varphi$ et $\\psi$ sont vrais et que $\\rho$ est faux, l'assertion $(\\varphi \\vee \\neg\\psi) \\Rightarrow (\\varphi \\Rightarrow \\rho)$ est vraie.",
      answer: false,
      explanation: "$\\varphi \\vee \\neg\\psi$ est vrai, tandis que $\\varphi \\Rightarrow \\rho$ est $V \\Rightarrow F$, donc faux. Ainsi $V \\Rightarrow F$ est faux.",
      source: "Quiz 01 — 30 septembre 2024",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "tf",
      unit: "Logique et Tables de vérité",
      question: "L'énoncé « Si $x$ est un nombre réel tel que $x^2 + 1 = 0$ alors $x$ est un entier » est vrai.",
      answer: true,
      explanation: "Pour tout $x \\in \\mathbb{R}$, $x^2 + 1 \\ge 1 \\neq 0$. L'hypothèse étant toujours fausse, l'implication est vraie.",
      source: "Quiz 01 — 30 septembre 2024",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Logique et Tables de vérité",
      question: "Soit $\\rho$ l'assertion de table de vérité : $(0,0)\\to 1$, $(0,1)\\to 0$, $(1,0)\\to 1$, $(1,1)\\to 1$ pour $(\\varphi, \\psi)$. À quoi $\\rho$ est-elle équivalente ?",
      options: [
        "$\\neg\\varphi \\Rightarrow \\neg\\psi$",
        "$\\neg\\psi \\Rightarrow \\neg\\varphi$",
        "$\\neg(\\varphi \\Rightarrow \\psi)$",
        "$\\neg(\\psi \\Rightarrow \\varphi)$"
      ],
      answer: 0,
      explanation: "$\\rho$ est faux uniquement lorsque $\\varphi = 0$ et $\\psi = 1$, c'est-à-dire quand $\\neg\\varphi$ est vrai et $\\neg\\psi$ est faux, soit $\\neg\\varphi \\Rightarrow \\neg\\psi$.",
      source: "Quiz 01 — 30 septembre 2024",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Logique et Tables de vérité",
      question: "Quelle est la négation de $(\\neg A \\vee B) \\Rightarrow ((C \\wedge D) \\vee \\neg B)$ (avec $\\neg$ uniquement devant les variables) ?",
      options: [
        "$(\\neg A \\vee B) \\wedge (\\neg C \\vee \\neg D) \\wedge B$",
        "$(A \\wedge \\neg B) \\vee ((C \\wedge D) \\vee \\neg B)$",
        "$(\\neg A \\vee B) \\wedge (\\neg C \\wedge \\neg D) \\wedge B$",
        "$(A \\vee \\neg B) \\wedge (\\neg C \\vee \\neg D) \\wedge \\neg B$"
      ],
      answer: 0,
      explanation: "$\\neg(P \\Rightarrow Q) \\equiv P \\wedge \\neg Q$. Ici $\\neg((C \\wedge D) \\vee \\neg B) \\equiv (\\neg C \\vee \\neg D) \\wedge B$.",
      source: "Contrôle continu — 6 novembre 2025",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "multi",
      unit: "Ensembles et Quantificateurs",
      question: "On considère $A = \\mathcal{P}(\\{\\emptyset, \\{\\emptyset\\}\\})$. Cocher toutes les assertions vraies.",
      options: ["$\\emptyset \\in A$", "$\\emptyset \\subseteq A$", "$\\{\\emptyset\\} \\in A$", "$\\{\\emptyset\\} \\subseteq A$"],
      answer: [0, 1, 2, 3],
      explanation: "$\\emptyset$ est élément et sous-ensemble de tout ensemble des parties $A$. Comme $\\emptyset \\in \\{\\emptyset, \\{\\emptyset\\}\\}$, le singleton $\\{\\emptyset\\}$ appartient aussi à $A$, donc $\\{\\emptyset\\} \\subseteq A$ et $\\{\\emptyset\\} \\in A$.",
      source: "Quiz 02 — 16 octobre 2025",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "multi",
      unit: "Ensembles et Quantificateurs",
      question: "On considère une assertion $P(x)$ définie sur l'ensemble vide $\\emptyset$. Cocher toutes les assertions vraies.",
      options: ["$\\exists x\\, P(x)$", "$\\forall x\\, P(x)$", "$\\forall x\\, \\neg P(x)$", "Aucune de ces réponses"],
      answer: [1, 2],
      explanation: "Sur l'ensemble vide, toute quantification universelle ($\\forall x\\, P(x)$ comme $\\forall x\\, \\neg P(x)$) est vraie par vacuité, tandis que $\\exists x\\, P(x)$ est faux.",
      source: "Quiz 02 — 16 octobre 2025",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Ensembles et Quantificateurs",
      question: "Que vaut l'intersection $\\mathcal{P}(\\{\\emptyset, \\{\\emptyset\\}\\}) \\cap \\mathcal{P}(\\{\\{\\emptyset\\}\\})$ ?",
      options: [
        "$\\{\\emptyset, \\{\\{\\emptyset\\}\\}\\}$",
        "$\\{\\emptyset\\}$",
        "$\\emptyset$",
        "$\\{\\{\\emptyset\\}\\}$"
      ],
      answer: 0,
      explanation: "$\\mathcal{P}(X) \\cap \\mathcal{P}(Y) = \\mathcal{P}(X \\cap Y) = \\mathcal{P}(\\{\\{\\emptyset\\}\\}) = \\{\\emptyset, \\{\\{\\emptyset\\}\\}\\}$.",
      source: "Examen — Juin 2023",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Fonctions et Relations",
      question: "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^3 + 1$. Déterminer $f^{-1}([0, 1[)$.",
      answer: ["[-1, 0[", "[-1,0[", "[-1,0)", "[-1, 0)"],
      explanation: "$x \\in f^{-1}([0,1[) \\iff 0 \\le x^3 + 1 < 1 \\iff -1 \\le x^3 < 0 \\iff x \\in [-1, 0[$.",
      source: "Quiz 02 — 16 octobre 2025",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Fonctions et Relations",
      question: "Soient $f : A \\to B$ et $g : B \\to A$ tels que $g \\circ f$ est surjectif. Laquelle de ces assertions est nécessairement vraie ?",
      options: ["$f$ est injectif", "$f$ est surjectif", "$g$ est injectif", "$g$ est surjectif"],
      answer: 3,
      explanation: "Si $g \\circ f$ est surjectif, tout $a \\in A$ a un antécédent $f(a') \\in B$ par $g$, donc $g$ est nécessairement surjectif.",
      source: "Quiz 02 — 16 octobre 2025",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "multi",
      unit: "Fonctions et Relations",
      question: "Soit $A = \\{1, 2, \\dots, 10\\}$ et $\\varphi : A \\to A$ définie par $\\varphi(n) = \\min(n, 11-n)$. Cocher les propriétés vraies.",
      options: ["$\\varphi$ est injective", "$\\varphi$ est surjective", "$\\varphi^{-1}(\\{1\\}) = \\{1, 10\\}$", "$6 \\in \\varphi(A)$"],
      answer: [2],
      explanation: "$\\varphi(1) = \\varphi(10) = 1$, donc $\\varphi$ n'est pas injective et $\\varphi^{-1}(\\{1\\}) = \\{1, 10\\}$. De plus $\\varphi(A) = \\{1,2,3,4,5\\}$, donc $6 \\notin \\varphi(A)$.",
      source: "Contrôle continu — 6 novembre 2025",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "tf",
      unit: "Fonctions et Relations",
      question: "Soit $A = \\mathcal{P}(\\mathbb{N})$ ordonné par inclusion $\\subseteq$. Dans $A \\times A$ muni de l'ordre produit, a-t-on $(\\emptyset, \\{1\\}) \\le (\\emptyset, \\{2\\})$ ?",
      answer: false,
      explanation: "Pour l'ordre produit, il faut $\\emptyset \\subseteq \\emptyset$ ET $\\{1\\} \\subseteq \\{2\\}$, ce qui est faux car $1 \\notin \\{2\\}$.",
      source: "Examen — 13 janvier 2024",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "tf",
      unit: "Fonctions et Relations",
      question: "Soit $A = \\mathcal{P}(\\mathbb{N})$ ordonné par inclusion $\\subseteq$. Dans $A \\times A$ muni de l'ordre lexicographique, a-t-on $(\\emptyset, \\{1\\}) \\le (\\mathbb{N}, \\{2\\})$ ?",
      answer: true,
      explanation: "Comme $\\emptyset \\subsetneq \\mathbb{N}$ (inégalité stricte sur la première composante), on a bien $(\\emptyset, \\{1\\}) \\le_{\\text{lex}} (\\mathbb{N}, \\{2\\})$.",
      source: "Examen — 13 janvier 2024",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Dénombrement",
      question: "Dans un groupe de 120 étudiants, 55 étudient le français, 48 étudient l'allemand et 18 étudient les deux langues. Combien d'étudiants n'étudient aucune de ces deux langues ?",
      answer: "35",
      hint: "Utilise la formule d'inclusion-exclusion.",
      explanation: "Par inclusion-exclusion, $|F \\cup A| = 55 + 48 - 18 = 85$. Il reste donc $120 - 85 = 35$ étudiants.",
      source: "Contrôle continu — 6 novembre 2025",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Dénombrement",
      question: "Un café propose 3 types de pain, 4 types de garniture (avec la possibilité de ne prendre aucune garniture) et 2 types de boissons. Combien de formules petit-déjeuner différentes sont possibles ?",
      answer: "30",
      explanation: "Il y a 3 choix de pain, $4 + 1 = 5$ choix pour la garniture (en comptant l'absence de garniture) et 2 choix de boisson : $3 \\times 5 \\times 2 = 30$.",
      source: "Examen — 13 janvier 2024",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Dénombrement",
      question: "Une société d'entretien doit choisir 5 employés parmi 15 personnes pour former une équipe : 2 nettoient le sol, 1 les vitres, 1 les frigos et 1 les sanitaires. Combien d'équipes différentes peut-on créer ?",
      answer: ["180180", "180 180"],
      explanation: "$\\binom{15}{2} \\times 13 \\times 12 \\times 11 = 105 \\times 1716 = 180\\,180$.",
      source: "Examen — Janvier 2023",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Arithmétique et Bases",
      question: "Calculer $\\gcd(85, 119)$ à l'aide de l'algorithme d'Euclide.",
      answer: "17",
      explanation: "$119 = 85 \\times 1 + 34$, $85 = 34 \\times 2 + 17$, $34 = 17 \\times 2 + 0$. Donc $\\gcd(85, 119) = 17$.",
      source: "Contrôle continu — 6 novembre 2025",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Arithmétique et Bases",
      question: "51 est-il inversible dans $\\mathbb{Z}_{98}$ ? Si oui, calculer son inverse modulo 98 (entier entre 0 et 97).",
      answer: "25",
      explanation: "$\\gcd(51, 98) = 1$. Par Euclide étendu, $25 \\times 51 - 13 \\times 98 = 1275 - 1274 = 1$, donc $51^{-1} \\equiv 25 \\pmod{98}$.",
      source: "Examen — 13 janvier 2024",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Arithmétique et Bases",
      question: "Quelles sont toutes les solutions dans $\\mathbb{Z}/99\\mathbb{Z}$ de l'équation $6x \\equiv 33 \\pmod{99}$ ?",
      options: ["$\\{22, 55, 88\\}$", "$\\{11, 44, 77\\}$", "$\\{22\\}$", "Aucune solution"],
      answer: 0,
      explanation: "$\\gcd(6,99) = 3$ divise $33$. En divisant par 3 : $2x \\equiv 11 \\equiv 44 \\pmod{33} \\implies x \\equiv 22 \\pmod{33}$, soit $22, 55, 88$ modulo 99.",
      source: "Examen — Juin 2023",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Arithmétique et Bases",
      question: "Calculer l'inverse de $48$ dans $\\mathbb{Z}/103\\mathbb{Z}$ (entier entre $0$ et $102$).",
      answer: "88",
      explanation: "Euclide étendu : $7\\times 103 - 15\\times 48 = 1$, donc $48^{-1} \\equiv -15 \\equiv 88 \\pmod{103}$.",
      source: "Examen — Juin 2023",
      isGenerated: false,
      difficulty: 3
    },
    {
      type: "input",
      unit: "Arithmétique et Bases",
      question: "Effectuer la multiplication suivante écrite en base 7 : $3254_7 \\times 42_7$ (résultat en base 7).",
      answer: "203661",
      explanation: "$3254_7 \\times 2 = 6541_7$ et $3254_7 \\times 40_7 = 164120_7$. En additionnant en base 7, on obtient $203661_7$.",
      source: "Contrôle continu — 6 novembre 2025",
      isGenerated: false,
      difficulty: 3
    },
    {
      type: "input",
      unit: "Arithmétique et Bases",
      question: "Avec l'alphabet `_, A, B, ..., Z` codant $0, 1, 2, \\dots, 26$ en base 27 par blocs de 3 lettres, quelle chaîne correspond au codage $[5523, 2926, 10989]$ ?",
      answer: ["GOOD JOB_", "GOOD JOB", "GOOD_JOB_"],
      explanation: "$5523 = 7\\cdot 27^2 + 15\\cdot 27 + 15$ (GOO), $2926 = 4\\cdot 27^2 + 0\\cdot 27 + 10$ (D\\_J), $10989 = 15\\cdot 27^2 + 2\\cdot 27 + 0$ (OB\\_). Soit `GOOD JOB_`.",
      source: "Examen — 4 juillet 2022",
      isGenerated: false,
      difficulty: 3
    }
  ],

  operating_systems_1: [
    {
      type: "mcq",
      unit: "Processus et Threads",
      question: "Quel état d'un processus signifie qu'il a terminé son exécution mais attend encore d'être nettoyé (libération de son entrée dans la table des processus) ?",
      options: ["Ready", "Sleeping", "Zombie", "Stopped"],
      answer: 2,
      explanation: "Un processus Zombie a terminé son exécution mais son code de retour n'a pas encore été récupéré par son processus parent.",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Processus et Threads",
      question: "Qu'est-ce qu'un changement de contexte (context switch) ?",
      options: [
        "Changer d'utilisateur avec su/sudo",
        "Changer de répertoire courant",
        "Le CPU sauvegarde l'état du processus/thread actif et charge celui d'un autre pour l'exécuter",
        "Modifier les permissions d'un fichier"
      ],
      answer: 2,
      explanation: "Lors d'un context switch, le noyau retire la tâche en cours du CPU, sauvegarde son contexte et charge celui de la tâche suivante.",
      source: "OS1 2024 Exam Q&A",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Processus et Threads",
      question: "Quel signal est envoyé lorsqu'on appuie sur Ctrl+C dans un terminal, et lequel ne peut pas être ignoré ni bloqué ?",
      options: [
        "Ctrl+C : SIGINT ; non ignorable : SIGKILL",
        "Ctrl+C : SIGTERM ; non ignorable : SIGINT",
        "Ctrl+C : SIGTSTP ; non ignorable : SIGTERM",
        "Ctrl+C : SIGSTOP ; non ignorable : SIGCONT"
      ],
      answer: 0,
      explanation: "Ctrl+C envoie SIGINT (interruption). SIGKILL (et SIGSTOP) ne peuvent jamais être interceptés ou ignorés par un processus.",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "tf",
      unit: "Processus et Threads",
      question: "Sous Linux, une valeur de `nice` positive augmente la priorité d'un processus.",
      answer: false,
      explanation: "Une valeur `nice` positive diminue la priorité (le processus est plus « gentil » envers les autres). Une valeur négative l'augmente.",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Processus et Threads",
      question: "Qu'est-ce qu'un démon (daemon) et qu'est-ce que l'IPC ?",
      options: [
        "Daemon : processus de service en arrière-plan ; IPC : mécanisme de communication et synchronisation entre processus",
        "Daemon : erreur fatale du noyau ; IPC : protocole réseau Internet",
        "Daemon : processus zombie ; IPC : gestionnaire de partitions disque",
        "Daemon : interface graphique ; IPC : table d'inodes"
      ],
      answer: 0,
      explanation: "Un daemon tourne en arrière-plan pour fournir des services système. L'IPC (Inter-Process Communication) permet aux processus d'échanger des données et de se synchroniser.",
      source: "OS1 2024 Exam Q&A",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Droits et Permissions",
      question: "Que permet la permission de lecture (`r`) lorsqu'elle est appliquée à un répertoire (dossier) UNIX ?",
      options: [
        "Entrer dans le répertoire avec cd",
        "Lister les noms des fichiers contenus dans le répertoire",
        "Lire le contenu de tous les fichiers à l'intérieur",
        "Supprimer ou renommer des fichiers"
      ],
      answer: 1,
      explanation: "Sur un répertoire, `r` permet de lister les noms de fichiers, `x` permet d'entrer/accéder aux fichiers, et `w` permet de créer/renommer/supprimer des entrées.",
      source: "OS1 2024 Exam Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Droits et Permissions",
      question: "Si les permissions demandées lors de la création d'un fichier sont `666` et que le `umask` vaut `027`, quelles sont les permissions finales en octal ?",
      answer: "640",
      explanation: "666 (rw-rw-rw-) moins le masque 027 (----w-rwx) donne 640 (rw-r-----).",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Droits et Permissions",
      question: "Quel est le rôle du bit spécial SetUID sur un exécutable UNIX ?",
      options: [
        "Il supprime les permissions du propriétaire",
        "Il exécute le programme avec les privilèges du propriétaire du fichier (Effective UID = propriétaire)",
        "Il empêche la suppression du fichier",
        "Il force l'exécution en arrière-plan"
      ],
      answer: 1,
      explanation: "Avec SetUID, le processus conserve le Real UID de l'utilisateur mais prend temporairement l'Effective UID du propriétaire du fichier (ex : `sudo`).",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Droits et Permissions",
      question: "Un fichier appartient à `homer` (groupe `simpsons`) avec les permissions `rw-r-----`. Quels accès ont `homer`, `bart` (membre de `simpsons`) et `lisa` (hors `simpsons`) ?",
      options: [
        "homer : lecture/écriture ; bart : lecture seule ; lisa : aucun accès",
        "homer : lecture/écriture ; bart : lecture/écriture ; lisa : lecture seule",
        "homer : lecture seule ; bart : aucun accès ; lisa : aucun accès",
        "Tous ont accès en lecture"
      ],
      answer: 0,
      explanation: "L'OS vérifie dans l'ordre Propriétaire (`rw-`), puis Groupe (`r--`), puis Autres (`---`).",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Droits et Permissions",
      question: "Quel problème les Listes de Contrôle d'Accès (ACL) permettent-elles de résoudre ?",
      options: [
        "L'ordonnancement des processus",
        "La fragmentation mémoire",
        "L'explosion du nombre de groupes en offrant des permissions fines par utilisateur/groupe",
        "La gestion des périphériques blocs"
      ],
      answer: 2,
      explanation: "Les permissions UNIX classiques n'offrent qu'un propriétaire, un groupe et les autres ; les ACL attribuent des droits précis à plusieurs utilisateurs et groupes.",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "match",
      unit: "Flux et Périphériques",
      question: "Associer chaque élément d'E/S UNIX à son rôle.",
      pairs: [
        ["stdin", "Entrée standard (clavier par défaut)"],
        ["stderr", "Sortie des messages d'erreur"],
        ["pipe (|)", "Connecte stdout d'un processus à stdin d'un autre"],
        ["tee", "Affiche la sortie tout en l'enregistrant dans un fichier"]
      ],
      explanation: "Les 3 flux standards sont stdin, stdout et stderr ; le pipe chaîne les processus en RAM et `tee` duplique le flux.",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Flux et Périphériques",
      question: "Lequel de ces périphériques est un périphérique bloc (block device) et dans quel répertoire Linux se trouvent les fichiers de périphériques ?",
      options: ["SSD, dans /dev", "Clavier, dans /dev", "Souris, dans /tmp", "Terminal, dans /usr"],
      answer: 0,
      explanation: "Les disques (HDD, SSD, USB) transfèrent des données par blocs (block devices) et sont représentés dans `/dev`.",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "multi",
      unit: "Système de fichiers et Inodes",
      question: "Parmi les éléments suivants, lesquels sont stockés dans un inode UNIX ?",
      options: ["Les permissions", "Le nom du fichier", "La taille du fichier", "Les emplacements des blocs de données"],
      answer: [0, 2, 3],
      explanation: "L'inode stocke les métadonnées (permissions, propriétaire, taille, horodatages, pointeurs de blocs), mais PAS le nom du fichier (qui est stocké dans le répertoire).",
      source: "OS1 2024 Exam Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Système de fichiers et Inodes",
      question: "Pourquoi le nom du fichier n'est-il pas stocké dans l'inode ?",
      options: [
        "Pour économiser de l'espace disque dans la table d'inodes",
        "Pour permettre les liens physiques (hard links) où plusieurs noms pointent vers le même inode",
        "Parce que Linux chiffre les noms de fichiers séparément",
        "Pour accélérer la pagination swap"
      ],
      answer: 1,
      explanation: "Les noms sont stockés dans les répertoires qui associent un nom à un numéro d'inode, permettant ainsi à plusieurs liens physiques de partager un même inode.",
      source: "OS1 2024 Exam Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "tf",
      unit: "Système de fichiers et Inodes",
      question: "Un lien physique (hard link) peut pointer vers un fichier situé sur une autre partition.",
      answer: false,
      explanation: "Les numéros d'inode sont propres à chaque partition ; un lien physique ne peut donc pas traverser les partitions (contrairement à un lien symbolique).",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Système de fichiers et Inodes",
      question: "Que se passe-t-il lorsqu'on exécute `rm` sur un fichier possédant encore un autre lien physique (link count = 2 avant suppression) ?",
      options: [
        "Les blocs de données et l'inode sont immédiatement effacés",
        "Le link count passe à 1 et l'inode/les données restent accessibles via l'autre lien",
        "L'autre lien devient un lien symbolique cassé",
        "La commande échoue avec une erreur de permission"
      ],
      answer: 1,
      explanation: "`rm` appelle `unlink`, qui décrémente le link count. L'inode et les blocs ne sont libérés que lorsque le link count atteint 0.",
      source: "Summary OS1 Chapters 2,3,4 Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Système de fichiers et Inodes",
      question: "Dans un système de fichiers UNIX, un répertoire a un compteur de liens physiques (link count) égal à 7. Combien de sous-répertoires contient-il ?",
      answer: "5",
      hint: "Soustrais le lien du répertoire lui-même et `.`.",
      explanation: "Le link count minimal d'un répertoire vaut 2 (son propre nom + `.`). Chaque sous-répertoire ajoute 1 via `..`. Donc $7 - 2 = 5$.",
      source: "OS1 2024 Exam Q&A",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Système de fichiers et Inodes",
      question: "Quel est le rôle principal de la journalisation (journaling) dans ext3/ext4 ou NTFS ?",
      options: [
        "Compresser automatiquement les fichiers",
        "Assurer la cohérence du système de fichiers et la récupération après un crash en rejouant le journal des transactions",
        "Remplacer le swap sur disque",
        "Empêcher la création de liens symboliques cassés"
      ],
      answer: 1,
      explanation: "La journalisation consigne les modifications dans un journal avant de les valider, permettant de rejeter ou rejouer les transactions en cas de panne.",
      source: "OS1 2024 Exam Q&A",
      isGenerated: false,
      difficulty: 1
    }
  ],

  statistiques: [
    {
      type: "mcq",
      unit: "Types de variables",
      question: "La variable `catégorie` prenant les 4 valeurs `AF`, `AM`, `BF`, `BM` (catégorie de tournoi + genre) est une variable :",
      options: ["Qualitative nominale", "Qualitative ordinale", "Quantitative discrète", "Quantitative continue"],
      answer: 0,
      explanation: "Ces quatre modalités sont des étiquettes sans ordre naturel ni mesure numérique : c'est une variable qualitative nominale.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q1.1)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Types de variables",
      question: "Pour la variable qualitative nominale `catégorie` (AF, AM, BF, BM), quels indicateurs parmi le mode, la médiane, la moyenne et les effectifs cumulés sont calculables ?",
      options: ["Uniquement le mode", "Le mode et la médiane", "Les effectifs cumulés et le mode", "Tous les quatre"],
      answer: 0,
      explanation: "Sans ordre naturel entre les modalités, les effectifs cumulés et la médiane n'ont pas de sens ; seul le mode existe.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q1.4-1.5)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Types de variables",
      question: "De quel type sont les variables `année de naissance` et `points ELO` (entier entre 0 et 3000) ?",
      options: ["Quantitatives discrètes", "Quantitatives continues", "Qualitatives ordinales", "Qualitatives nominales"],
      answer: 0,
      explanation: "Ce sont des valeurs numériques entières dénombrables : ce sont des variables quantitatives discrètes.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q2.1 & Q3.1)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Représentations et Dispersion",
      question: "Dans un diagramme tige-et-feuille où les tiges sont les centaines et les feuilles ont deux chiffres, comment représente-t-on `1756, 1789, 1840` ?",
      options: ["17 | 56 89 et 18 | 40", "175 | 6, 178 | 9 et 184 | 0", "1 | 756 789 840", "56 89 | 17 et 40 | 18"],
      answer: 0,
      explanation: "La tige correspond au chiffre des centaines (17, 18) et les feuilles aux deux derniers chiffres (56, 89, 40).",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q3.2)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Représentations et Dispersion",
      question: "Quelle est la différence entre la variance vue au cours (population totale) et la variance standard des tableurs ?",
      options: [
        "La formule de population divise par N, tandis que la formule d'échantillon des tableurs divise par N − 1",
        "La formule de population divise par N − 1, tandis que les tableurs divisent par N",
        "Les tableurs n'élèvent pas les écarts au carré",
        "Elles donnent exactement le même résultat"
      ],
      answer: 0,
      explanation: "La variance de population divise par $N$, alors que l'estimateur sans biais de la variance d'échantillon (standard dans les tableurs) divise par $N - 1$.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q3.5-3.6)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Représentations et Dispersion",
      question: "Dans l'hypothèse d'une loi gaussienne, que permettent de tester les 3e et 4e moments ?",
      options: [
        "L'asymétrie (3e moment) et l'aplatissement / kurtosis (4e moment)",
        "Uniquement l'effectif total de la population",
        "Le coefficient de corrélation linéaire",
        "Le nombre de degrés de liberté du khi-deux"
      ],
      answer: 0,
      explanation: "Une loi normale est caractérisée par ses 2 premiers moments (moyenne, variance) ; les 3e et 4e moments mesurent respectivement l'asymétrie et l'aplatissement.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q7.4)",
      isGenerated: false,
      difficulty: 3
    },
    {
      type: "tf",
      unit: "Corrélation et Khi-deux",
      question: "Pour étudier la corrélation entre la variable `catégorie` (AF, AM, BF, BM) et la variable `score`, peut-on utiliser le coefficient de corrélation linéaire ?",
      answer: false,
      explanation: "Non, le coefficient de corrélation linéaire nécessite deux variables quantitatives. Comme `catégorie` est qualitative, on utilise le khi-deux ($\\chi^2$).",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q4.1)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Corrélation et Khi-deux",
      question: "Dans un tableau de contingence croisant `catégorie` (4 modalités) et `score` regroupé en 4 intervalles, quel est le nombre de degrés de liberté du test du $\\chi^2$ ?",
      answer: "9",
      hint: "$(L - 1)(C - 1)$",
      explanation: "Le nombre de degrés de liberté vaut $(L - 1)(C - 1) = (4 - 1)(4 - 1) = 9$.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q4.5)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "tf",
      unit: "Corrélation et Khi-deux",
      question: "Pour étudier la corrélation entre `points ELO` et `différence de points` (sans regroupement en classes), la méthode du $\\chi^2$ est directement utilisable.",
      answer: false,
      explanation: "Non, sans regroupement en classes, ces deux variables quantitatives ont trop de valeurs distinctes ; on utilise le coefficient de corrélation linéaire.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q5.1)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Combinatoire et Probabilités",
      question: "En choisissant 25 participants au hasard parmi 236 (sans ordre ni remise), combien de jeux de données différents existe-t-il ?",
      options: ["$\\binom{236}{25}$", "$236^{25}$", "$\\frac{236!}{211!}$", "$25!$"],
      answer: 0,
      explanation: "Il s'agit de combinaisons de 25 éléments parmi 236 : $C_{236}^{25} = \\binom{236}{25}$.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q6.1)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Combinatoire et Probabilités",
      question: "Parmi tous les tirages possibles de 25 participants parmi 236, combien contiennent le gagnant du tournoi A ?",
      options: ["$\\binom{235}{24}$", "$\\binom{236}{24}$", "$\\binom{235}{25}$", "$25 \\times \\binom{235}{24}$"],
      answer: 0,
      explanation: "Le gagnant étant fixé dans le tirage, il reste à choisir 24 autres participants parmi les 235 restants, soit $\\binom{235}{24}$.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q6.3)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Combinatoire et Probabilités",
      question: "Quelle est la probabilité qu'un tirage aléatoire de 25 participants parmi 236 contienne le gagnant du tournoi A ?",
      options: ["$\\frac{25}{236}$", "$\\frac{1}{236}$", "$\\frac{24}{235}$", "$\\frac{1}{25}$"],
      answer: 0,
      explanation: "$P = \\frac{\\binom{235}{24}}{\\binom{236}{25}} = \\frac{25}{236}$.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q6.4)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Combinatoire et Probabilités",
      question: "Quelle est la probabilité que 5 tirages aléatoires indépendants (de 25 parmi 236) contiennent tous le nom de ce gagnant ?",
      options: ["$\\left(\\frac{25}{236}\\right)^5$", "$5 \\times \\frac{25}{236}$", "$1 - \\left(\\frac{211}{236}\\right)^5$", "$\\left(\\frac{1}{236}\\right)^5$"],
      answer: 0,
      explanation: "Les tirages étant indépendants, on multiplie les probabilités : $\\left(\\frac{25}{236}\\right)^5$.",
      source: "Examen Statistiques BINFO — 07/02/2022 (Q6.5)",
      isGenerated: false,
      difficulty: 2
    }
  ],

  intro_informatique: [
    {
      type: "multi",
      unit: "Concepts et Outils",
      question: "Quels sont les 4 éléments constitutifs d'un diagramme d'états-transitions ?",
      options: ["Flèches", "États", "Transitions", "Événements", "Actions", "Boîtes"],
      answer: [1, 2, 3, 4],
      explanation: "Les 4 éléments conceptuels d'un diagramme d'états-transitions sont les états, les transitions, les événements et les actions.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 0.1)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "multi",
      unit: "Concepts et Outils",
      question: "Parmi les propositions suivantes, lesquels sont des langages interprétés ? (2 réponses)",
      options: ["C", "Javascript", "Python"],
      answer: [1, 2],
      explanation: "Javascript et Python sont des langages interprétés, contrairement au C qui est un langage compilé.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 0.2)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "multi",
      unit: "Concepts et Outils",
      question: "Quelles fonctions remplit le compilateur dans les langages de haut niveau ? (2 réponses)",
      options: [
        "Vérification syntaxique du code",
        "Envoi d'instruction vers l'unité de commande de la machine",
        "Traduction du code en langage machine"
      ],
      answer: [0, 2],
      explanation: "Le compilateur analyse la syntaxe du code source et le traduit en langage machine exécutable.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 0.3)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Concepts et Outils",
      question: "En utilisant Git, comment vérifier l'état de votre référentiel local depuis votre dernier commit ?",
      options: ["git check", "git commit", "git status"],
      answer: 2,
      explanation: "La commande `git status` affiche l'état de la copie de travail et de la zone d'index par rapport au dernier commit.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 0.4)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Conversions de bases",
      question: "Convertir le nombre hexadécimal $19_{16}$ en base 10.",
      answer: "25",
      explanation: "$19_{16} = 1 \\times 16^1 + 9 \\times 16^0 = 16 + 9 = 25_{10}$.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 1.1)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Conversions de bases",
      question: "Convertir le nombre binaire $11111100011_2$ en base 10.",
      answer: "2019",
      explanation: "$1024 + 512 + 256 + 128 + 64 + 32 + 2 + 1 = 2019_{10}$.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 1.1)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Conversions de bases",
      question: "Convertir le nombre binaire $00011010_2$ en base 16 (hexadécimal).",
      answer: ["1A", "1a"],
      explanation: "On regroupe par quartets : $0001_2 = 1_{16}$ et $1010_2 = 10_{10} = \\text{A}_{16}$, donc $1\\text{A}_{16}$.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 1.2)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Conversions de bases",
      question: "Convertir le nombre décimal $112_{10}$ en base 8 (octal).",
      answer: "160",
      explanation: "$112 = 1 \\times 64 + 6 \\times 8 + 0 = 160_8$.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 1.3)",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Logique et Automates",
      question: "Simplifier sous forme d'une somme de produits : $a\\cdot b + c\\cdot([a+b]\\cdot\\bar{c}) + (ac + (\\bar{a}+\\bar{b}))\\cdot(ac) + a\\cdot b\\cdot\\bar{c}$.",
      options: ["$a\\cdot b + a\\cdot c$", "$a\\cdot b + c$", "$a + b\\cdot c$", "$a\\cdot b\\cdot c$"],
      answer: 0,
      explanation: "$c\\cdot\\bar{c}=0$, $(ac + \\bar{a}+\\bar{b})\\cdot ac = ac$ (absorption), et $ab + ab\\bar{c} = ab$. Il reste $ab + ac$.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 2.1)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Logique et Automates",
      question: "Dans un circuit logique : OU(A,B) et OU(B,C) entrent dans une porte OU, puis sa sortie entre avec C dans une porte ET finale. Quelle est l'expression simplifiée ?",
      options: ["$C$", "$A + B + C$", "$A\\cdot B\\cdot C$", "$B\\cdot C$"],
      answer: 0,
      explanation: "La sortie vaut $((A+B) + (B+C))\\cdot C = (A+B+C)\\cdot C = C$ par absorption.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 2.3)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "multi",
      unit: "Logique et Automates",
      question: "Automate : `Début` --(Lettre)--> `1` ; `1` --(`?,-,/`)--> `1` ; `1` --(Chiffre)--> `2` ; `2` --(Lettre)--> `1` ; `2` --(Chiffre)--> `Valide`. Quelles chaînes sont valides ?",
      options: ["A-2B23", "1A2B?3C4D", "C4A/4V4A/32", "D?-/9X9B"],
      answer: [0, 2],
      explanation: "`A-2B23` et `C4A/4V4A/32` commencent par une lettre et finissent par deux chiffres consécutifs atteignant `Valide`.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 3.1)",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Logique et Automates",
      question: "E1 et E2 envoient chacun à $t=0$ un message de 1000 octets en paquets de 500 octets vers C1 ($T_p = 5\\,\\mu\\text{s}$, $T_T = 40\\,\\mu\\text{s}$). Que vaut $t[P_2(E_1)]$, la date de fin de réception du 2e paquet de E1 par C1 (en $\\mu\\text{s}$) ?",
      answer: "85",
      explanation: "$t[P_2(E_1)] = T_p + 2T_T = 5 + 2 \\times 40 = 85\\,\\mu\\text{s}$.",
      source: "Examen Intro Informatique — 25/01/2019 (Ex 4.1)",
      isGenerated: false,
      difficulty: 2
    }
  ],

  programming_1: [
    {
      type: "tf",
      unit: "Bases POO & Java",
      question: "En Java, une classe peut hériter directement de plusieurs super-classes (héritage multiple de classes).",
      answer: false,
      explanation: "Java ne supporte pas l'héritage multiple de classes (pour éviter le problème du diamant), mais une classe peut implémenter plusieurs interfaces.",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Bases POO & Java",
      question: "En Java, si `a.equals(b)` retourne `true`, que retourne nécessairement `a == b` ?",
      options: [
        "Toujours true",
        "Toujours false",
        "Pas nécessairement true : `==` compare les références mémoire, pas le contenu",
        "Une erreur de compilation"
      ],
      answer: 2,
      explanation: "`equals()` compare l'égalité logique (valeur/contenu), tandis que `==` compare les références (adresses mémoire) pour les objets.",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "match",
      unit: "Bases POO & Java",
      question: "Associe chaque concept fondamental de la POO à sa définition.",
      pairs: [
        ["Encapsulation", "Masquer les détails internes via des modificateurs d'accès (private) et exposer des getters/setters"],
        ["Héritage (Inheritance)", "Réutiliser et étendre les attributs/méthodes d'une super-classe dans une sous-classe"],
        ["Polymorphisme", "Un objet peut prendre plusieurs formes (appel de méthodes redéfinies via un type parent)"],
        ["Principe de Liskov (LSP)", "Une sous-classe doit pouvoir remplacer sa super-classe sans casser le programme"]
      ],
      explanation: "Ces 4 notions (Encapsulation, Héritage, Polymorphisme et LSP) étaient explicitement demandées à l'examen de rattrapage 2022.",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "match",
      unit: "Mots-clés & Modificateurs",
      question: "Associe chaque mot-clé Java à son rôle exact.",
      pairs: [
        ["private", "Limiter l'accès à une variable/méthode à sa propre classe"],
        ["extends", "Hériter d'une super-classe"],
        ["static", "Définir une variable ou méthode commune à toute la classe"],
        ["new", "Allouer et instancier un objet en mémoire"]
      ],
      explanation: "Mots-clés clés testés dans la section vocabulaire de l'examen 2022.",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Mots-clés & Modificateurs",
      question: "Soit `Base` avec `private void priv()`, `protected void prot()` et `public void pub()`, et `Derived extends Base` qui redéfinit `pub()`. Depuis une classe `Impl` hors héritage, quel appel est interdit ?",
      code: "Base base = new Base();\nDerived der = new Derived();",
      options: ["base.pub()", "der.pub()", "base.priv()", "der.pub() après cast en Base"],
      answer: 2,
      explanation: "La méthode `priv()` étant `private`, elle n'est accessible que depuis l'intérieur de la classe `Base`. `base.priv()` et `der.priv()` provoquent une erreur de compilation.",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Streams & Exceptions",
      question: "Quelle est la différence principale entre les deux grands types de flux (I/O Streams) en Java ?",
      options: [
        "Byte streams (octets : InputStream/OutputStream) vs Character streams (caractères : Reader/Writer)",
        "Fast streams vs Slow streams",
        "Static streams vs Dynamic streams",
        "Local streams vs Loop streams"
      ],
      answer: 0,
      explanation: "Les flux d'octets manipulent des données binaires brutes (images, audio) et les flux de caractères gèrent le texte encodé (UTF-16/UTF-8).",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "multi",
      unit: "Streams & Exceptions",
      question: "Pourquoi est-il important d'appeler `close()` sur un Stream ? (2 raisons)",
      options: [
        "Libérer les ressources système (descripteurs de fichiers / mémoire)",
        "Vider le tampon (flush) afin que toutes les données soient bien écrites",
        "Accélérer la compilation javac",
        "Convertir automatiquement le fichier en JSON"
      ],
      answer: [0, 1],
      explanation: "Fermer un flux libère les ressources OS (évite les fuites) et force le `flush()` du buffer pour ne perdre aucune donnée.",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Streams & Exceptions",
      question: "En Java, que doit obligatoirement écrire le développeur lorsqu'il ouvre un bloc `try { ... }` ?",
      options: [
        "Un bloc `catch` et/ou un bloc `finally`",
        "Un bloc `else`",
        "Une boucle `while`",
        "Un constructeur `public`"
      ],
      answer: 0,
      explanation: "Un bloc `try` doit être suivi d'au moins un `catch (...) {}`, d'un `finally {}`, ou des deux (sauf try-with-resources).",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Streams & Exceptions",
      question: "Quelle est la super-classe standard dont doit hériter une exception personnalisée vérifiée (checked) nommée `NoJobsFoundException` en Java ?",
      answer: "Exception",
      hint: "Pas RuntimeException, mais la classe mère des exceptions vérifiées.",
      explanation: "`public class NoJobsFoundException extends Exception { ... }` crée une exception vérifiée personnalisée.",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Streams & Exceptions",
      question: "En Java, comment appelle-t-on une interface vide sans aucune méthode (`public interface I {}`) ?",
      options: ["Marker interface (interface marqueur)", "Abstract class", "Functional interface", "Singleton interface"],
      answer: 0,
      explanation: "Une interface vide comme `Serializable` ou `Cloneable` est appelée une *marker interface* (interface marqueur) : elle sert à étiqueter une classe.",
      source: "Programming 1 Resitting Exam — 2022",
      isGenerated: false,
      difficulty: 2
    }
  ],

  programming_1_bonus: [
    {
      type: "mcq",
      unit: "Démarrage Java",
      question: "Quelle instruction affiche `Hello World!` puis passe à la ligne dans la console ?",
      code: "public static void main(String[] args) {\n    // à compléter\n}",
      options: ["System.out.print(\"Hello World!\");", "System.out.println(\"Hello World!\");", "Console.writeLine(\"Hello World!\");", "print(\"Hello World!\");"],
      answer: 1,
      explanation: "`println` écrit le texte puis ajoute un retour à la ligne.",
      source: "Campagne bonus — Lecture 001, Lab 1",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Démarrage Java",
      question: "Quelle est la signature exacte de la méthode d'entrée d'une application Java ?",
      code: "_____ main(String[] args)",
      answer: ["public static void", "public static void main"],
      explanation: "Le point d'entrée est `public static void main(String[] args)`.",
      source: "Campagne bonus — Lecture 001, Lab 1",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Entrées utilisateur",
      question: "Avec `Scanner scanner = new Scanner(System.in);`, quelle méthode lit un entier saisi au clavier ?",
      answer: ["nextInt()", "scanner.nextInt()", "nextInt"],
      explanation: "`nextInt()` lit et retourne le prochain entier valide du flux scanner.",
      source: "Campagne bonus — Lecture 005, Lab 1",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Variables et conversions",
      question: "Dans le programme du Lab 2, que vaut `div` après `div = 1 / 2;` si `div` est un `float` ?",
      code: "float div;\ndiv = 1 / 2;",
      options: ["0.0", "0.5", "1.0", "Erreur de compilation"],
      answer: 0,
      explanation: "`1 / 2` est une division entière, donc le résultat entier est `0`, puis converti en `0.0`.",
      source: "Campagne bonus — Lab 2, exercice 5",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Variables et conversions",
      question: "Quelle expression produit une division à virgule flottante ?",
      code: "float div;",
      options: ["1 / 2", "1f / 2", "1 / 2 * 0", "(int) 1.0 / 2"],
      answer: 1,
      explanation: "Le suffixe `f` rend l'opérande `1f` flottante, donc Java utilise une division flottante.",
      source: "Campagne bonus — Lab 2, exercice 5",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Types primitifs",
      question: "Quel type Java convient mieux à une température telle que `18.9` ?",
      answer: ["double", "float"],
      explanation: "`double` est un choix précis par défaut pour les nombres à virgule flottante; `float` est aussi possible avec le suffixe `f`.",
      source: "Campagne bonus — Lecture 004, Lab 1",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Incrémentation",
      question: "Dans cet exemple, quelle valeur est affichée puis quelle est la valeur finale de `k` ?",
      code: "int k = 10;\nint c = k++;",
      options: ["c vaut 11 et k vaut 11", "c vaut 10 et k vaut 11", "c vaut 10 et k vaut 10", "Erreur de compilation"],
      answer: 1,
      explanation: "En post-incrémentation, `k++` retourne d'abord l'ancienne valeur 10 puis augmente `k` à 11.",
      source: "Campagne bonus — Lecture 003",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Incrémentation",
      question: "Que valent `b` et `j` après `b = ++j;` si `j` vaut 10 avant l'instruction ?",
      answer: ["11 et 11", "b = 11, j = 11", "11;11"],
      explanation: "Le pré-incrément augmente `j` puis retourne la nouvelle valeur 11.",
      source: "Campagne bonus — Lecture 003",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "tf",
      unit: "Conditions",
      question: "Dans `if (b != 0 && (a/b) > c)`, la division `a/b` n'est pas exécutée si `b == 0`.",
      answer: true,
      explanation: "`&&` utilise une évaluation courte-circuitée : si `b != 0` est faux, le reste n'est pas évalué.",
      source: "Campagne bonus — Lecture 007",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Conditions",
      question: "Quelle instruction limite une température `t` dans l'intervalle [15.0, 30.0] ?",
      code: "",
      options: ["t = Math.max(15.0, Math.min(t, 30.0));", "t = Math.min(15.0, Math.max(t, 30.0));", "t = (int) t;", "t = t / 30.0;"],
      answer: 0,
      explanation: "`Math.min(t, 30.0)` impose le maximum puis `Math.max(..., 15.0)` impose le minimum.",
      source: "Campagne bonus — Lab 1, exercice 4",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Boucles",
      question: "Quelle boucle convient pour parcourir tous les valeurs d'un tableau sans gérer l'indice ?",
      code: "int[] arr = {10, 20, 30};",
      options: ["for (int i = 0; i <= arr.length; i++)", "for (int value : arr)", "while (arr)", "repeat (arr)"],
      answer: 1,
      explanation: "La boucle `for-each` parcourt une copie de chaque valeur, sans exposer le compteur ni l'indice.",
      source: "Campagne bonus — Lecture 012",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "tf",
      unit: "Tableaux",
      question: "Dans une boucle `for (int value : arr)`, modifier `value` modifie l'élément correspondant du tableau.",
      answer: false,
      explanation: "`value` est une copie de l'élément; il faut utiliser `arr[i] = ...` pour modifier directement le tableau.",
      source: "Campagne bonus — Lecture 012",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "input",
      unit: "Tableaux",
      question: "Quel index permet d'accéder au deuxième élément d'un tableau Java ?",
      answer: ["1"],
      explanation: "Les tableaux Java sont indexés à partir de 0, donc le deuxième élément est à l'index 1.",
      source: "Campagne bonus — Lecture 012",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Tableaux multidimensionnels",
      question: "Quel accès représente une matrice à `3 lignes` et `4 colonnes` stockée dans `int[][] m` ?",
      code: "int[][] m = new int[3][4];",
      options: ["m[4][3]", "m[3][4]", "m[2][3]", "m[0][4]"],
      answer: 2,
      explanation: "Les indices vont de 0 à taille-1 : la dernière ligne est 2 et la dernière colonne est 3.",
      source: "Campagne bonus — Lecture 012",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Méthodes",
      question: "Que vaut `fahrenheit` après l'appel de `toKelvin(fahrenheit)` dans l'exemple du passage par valeur ?",
      code: "int fahrenheit = 32;\ndouble kelvin = toKelvin(fahrenheit);",
      options: ["32", "1000000", "273.15", "Cela dépend du compilateur"],
      answer: 0,
      explanation: "Java passe une copie de la valeur; modifier le paramètre local `f` ne modifie pas `fahrenheit`.",
      source: "Campagne bonus — Lecture 013",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Classes et objets",
      question: "Avec `Rectangle rect = new Rectangle(5, 10);`, que représente `rect` ?",
      options: ["Un type primitif", "Une référence vers une instance de `Rectangle`", "Une méthode statique", "Un tableau de rectangles"],
      answer: 1,
      explanation: "`new` crée l'objet et la variable `rect` stocke une référence vers cette instance.",
      source: "Campagne bonus — Lab 5, exercice 1",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Encapsulation",
      question: "Quel modificateur rend un attribut accessible uniquement depuis l'intérieur de sa propre classe ?",
      answer: ["private"],
      explanation: "`private` applique l'encapsulation au niveau de la classe.",
      source: "Campagne bonus — Lectures 014 et 016",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Références et égalité",
      question: "Dans l'exemple de recherche, quelle comparaison vérifie si deux variables référencent exactement le même objet ?",
      code: "for (Point p : pointArr)\n    if (p == point)",
      options: ["p == point", "p.equals(point)", "p.same(point)", "p === point"],
      answer: 0,
      explanation: "`==` compare les références entre objets. `equals()` doit être redéfini pour comparer leur contenu.",
      source: "Campagne bonus — Lecture 022",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "tf",
      unit: "Références et égalité",
      question: "En Java, deux références sont égales selon `==` uniquement si elles désignent le même emplacement objet.",
      answer: true,
      explanation: "Pour les objets, `==` compare les références; il ne compare pas automatiquement les valeurs internes.",
      source: "Campagne bonus — Lecture 022",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Relations entre objets",
      question: "Quelle relation décrit un objet contenu qui ne peut normalement pas exister indépendamment du contenant ?",
      options: ["Agrégation", "Composition", "Association simple", "Héritage multiple"],
      answer: 1,
      explanation: "Dans une composition, le contenu fait partie du tout et possède une durée de vie fortement liée.",
      source: "Campagne bonus — Lecture 015",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Héritage",
      question: "Quel mot-clé Java permet à une classe d'étendre une super-classe ?",
      options: ["implements", "extends", "inherits", "super"],
      answer: 1,
      explanation: "`extends` indique l'héritage de classe; `implements` indique l'implémentation d'une interface.",
      source: "Campagne bonus — Lecture 016",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "tf",
      unit: "Héritage",
      question: "Une sous-classe doit pouvoir remplacer sa super-classe sans casser le comportement attendu, conformément au principe de substitution de Liskov.",
      answer: true,
      explanation: "Le principe de Liskov exige que les objets dérivés soient substituables à leurs objets de base.",
      source: "Campagne bonus — Lecture 017",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Méthodes abstraites",
      question: "Quelle déclaration représente une méthode abstraite correcte dans une classe abstraite ?",
      code: "",
      options: ["public abstract void draw();", "public void draw() = abstract;", "abstract draw(); {}", "public final void draw();"],
      answer: 0,
      explanation: "Une méthode abstraite utilise `abstract`, n'a pas de corps et se termine par `;`.",
      source: "Campagne bonus — Lecture 019",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "match",
      unit: "Enumérations",
      question: "Associe chaque rôle du Lab 11 à son usage.",
      pairs: [
        ["DAMAGE", "Personnage spécialisé dans les dégâts"],
        ["HEALER", "Personnage spécialisé dans les soins"],
        ["TANK", "Personnage destiné à encaisser les attaques"]
      ],
      explanation: "`CharacterRole` est une enum de trois constantes fixées à la compilation.",
      source: "Campagne bonus — Lecture 021, Lab 11",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Exceptions",
      question: "Quelle classe faut-il attraper pour une méthode qui ouvre un fichier qui n'existe pas ?",
      code: "new FileInputStream(fileName)",
      options: ["FileNotFoundException", "IndexOutOfBoundsException", "NullPointerException", "ClassCastException"],
      answer: 0,
      explanation: "`FileInputStream` lance une `FileNotFoundException` vérifiée si le fichier ne peut pas être ouvert.",
      source: "Campagne bonus — Lecture 032",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "tf",
      unit: "Exceptions",
      question: "Une `IllegalArgumentException` est une exception non vérifiée (unchecked).",
      answer: true,
      explanation: "`IllegalArgumentException` dérive de `RuntimeException`, donc elle n'oblige pas le compilateur à déclarer ou attraper l'exception.",
      source: "Campagne bonus — Lecture 032",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Try-with-resources",
      question: "Quel est l'avantage principal de `try (FileInputStream src = ...) { ... }` ?",
      options: ["Les variables deviennent statiques", "Les ressources sont fermées automatiquement", "La lecture devient parallèle", "Les exceptions sont toutes ignorées"],
      answer: 1,
      explanation: "Le try-with-resources ferme automatiquement les objets qui implémentent `AutoCloseable` à la sortie du bloc.",
      source: "Campagne bonus — Lecture 032",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Assertions",
      question: "Quand une assertion échoue en Java, quelle erreur est-elle levée ?",
      code: "assert a > b : \"a: \" + a;",
      options: ["IllegalArgumentException", "AssertionError", "RuntimeException", "FileNotFoundException"],
      answer: 1,
      explanation: "Une assertion invalide produit un `AssertionError`; elle ne doit pas remplacer la validation publique des arguments.",
      source: "Campagne bonus — Lecture 032",
      isGenerated: true,
      isBonus: true,
      difficulty: 2
    },
    {
      type: "mcq",
      unit: "Flux d'entrée/sortie",
      question: "Quel type de flux Java convient au transfert de données binaires brutes ?",
      options: ["InputStream / OutputStream", "Reader / Writer", "Scanner uniquement", "BufferedImage"],
      answer: 0,
      explanation: "Les byte streams manipulent des octets et conviennent aux fichiers binaires, images ou données brutes.",
      source: "Campagne bonus — Lecture 033",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "mcq",
      unit: "Flux d'entrée/sortie",
      question: "Quel type de flux Java convient particulièrement au texte encodé en caractères ?",
      options: ["InputStream / OutputStream", "Reader / Writer", "RandomAccessFile pour tous les textes", "Thread"],
      answer: 1,
      explanation: "`Reader` et `Writer` travaillent avec des caractères et facilitent le traitement du texte.",
      source: "Campagne bonus — Lecture 033",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    },
    {
      type: "input",
      unit: "Récursivité",
      question: "Dans une méthode récursive, quel élément est indispensable pour éviter une récursion infinie ?",
      answer: ["cas de base", "condition de base", "base case"],
      explanation: "Une méthode récursive doit posséder un cas de base qui arrête les appels récursifs.",
      source: "Campagne bonus — Lecture 034",
      isGenerated: true,
      isBonus: true,
      difficulty: 1
    }
  ]
};

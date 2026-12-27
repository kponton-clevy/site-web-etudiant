/* ==========================================================================
   BinfoLingo — Semestre 2 Question Bank (100% authentic past exams)
   ========================================================================== */
window.BinfoData.questions.s2 = {
  "algorithms_1": [
    {
      "type": "tf",
      "unit": "Tri et stabilité",
      "question": "Le tri à bulles (Bubblesort) est un algorithme de tri stable.",
      "answer": true,
      "explanation": "Vrai : le tri à bulles n'échange deux éléments adjacents que si l'inégalité est stricte (A[j] > A[j+1]), préservant ainsi l'ordre relatif des éléments égaux.",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 1(a)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Algorithmes de graphes",
      "question": "L'algorithme de Prim calcule le plus court chemin d'un sommet donné vers tous les autres sommets d'un graphe dont chaque arête porte un poids non négatif.",
      "answer": false,
      "explanation": "Faux : l'algorithme de Prim calcule un arbre couvrant de poids minimal (MST). Le calcul des plus courts chemins depuis une source avec poids positifs correspond à l'algorithme de Dijkstra.",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 1(b)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Arbres binaires de recherche (BST)",
      "question": "Dans le pire des cas, le calcul de la valeur maximale dans un arbre binaire de recherche (BST) prend un temps Θ(n).",
      "answer": true,
      "explanation": "Vrai : dans un BST dégénéré en chaîne vers la droite de n nœuds, le maximum se trouve à profondeur n-1, nécessitant Θ(n) étapes depuis la racine.",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 1(c)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Analyse asymptotique",
      "question": "Si un algorithme prend un temps Θ(n) dans le pire des cas, alors il prend aussi un temps Ω(n) dans le pire des cas.",
      "answer": true,
      "explanation": "Vrai : par définition, f(n) = Θ(n) implique f(n) = O(n) et f(n) = Ω(n). Ainsi, le temps dans le pire des cas est bien borné inférieurement par Ω(n).",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 1(d)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Listes chaînées",
      "question": "On peut supprimer un élément donné dans une liste simplement chaînée en temps O(1) dans le pire des cas.",
      "answer": false,
      "explanation": "Faux : dans une liste simplement chaînée (sans pointeur vers le prédécesseur), trouver le nœud précédent pour mettre à jour son pointeur next nécessite O(n) dans le pire des cas.",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 1(e)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Tas (Heaps) et BST",
      "question": "Tout tas (heap) est aussi un arbre binaire de recherche (BST).",
      "answer": false,
      "explanation": "Faux : dans un tas-max (ex. racine 30, fils gauche 15, fils droit 10), les deux fils sont inférieurs à la racine, ce qui viole l'invariant du BST (fils droit > racine).",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 1(f)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Programmation dynamique / Récurrences",
      "question": "On peut calculer le n-ième nombre de Fibonacci en temps O(n).",
      "answer": true,
      "explanation": "Vrai : une approche itérative conservant les deux valeurs précédentes calcule F(n) en n itérations (temps O(n) dans le modèle RAM à coût unitaire).",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 1(g)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Arbres binaires de recherche (BST)",
      "question": "On insère successivement les clés 18, 9, 23, 17, 10, 1 dans un arbre binaire de recherche initialement vide. Quelles sont les feuilles de l'arbre obtenu ?",
      "options": [
        "1, 10, 23",
        "1, 17, 23",
        "9, 10, 23",
        "1, 10, 17"
      ],
      "answer": 0,
      "explanation": "18 est la racine ; 9 est fils gauche de 18 ; 23 est fils droit de 18 ; 17 est fils droit de 9 ; 10 est fils gauche de 17 ; 1 est fils gauche de 9. Les nœuds sans enfant (feuilles) sont 1, 10 et 23.",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 2(a)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Arbres binaires de recherche (BST)",
      "question": "Quelle est la complexité de la recherche d'une clé dans un BST quelconque de n nœuds dans le meilleur cas et dans le pire des cas (algorithme vu en cours) ?",
      "options": [
        "Meilleur cas : O(1) ; Pire cas : O(n)",
        "Meilleur cas : O(log n) ; Pire cas : O(n)",
        "Meilleur cas : O(1) ; Pire cas : O(log n)",
        "Meilleur cas : O(log n) ; Pire cas : O(n log n)"
      ],
      "answer": 0,
      "explanation": "Meilleur cas : O(1) lorsque la clé recherchée se trouve directement à la racine. Pire cas : O(n) lorsque l'arbre est complètement déséquilibré (dégénéré en chaîne linéaire).",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 2(b)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Arbres AVL",
      "question": "Quelle est la complexité de la recherche d'une clé dans un arbre AVL de n nœuds dans le meilleur cas et dans le pire des cas ?",
      "options": [
        "Meilleur cas : O(1) ; Pire cas : O(log n)",
        "Meilleur cas : O(log n) ; Pire cas : O(log n)",
        "Meilleur cas : O(1) ; Pire cas : O(n)",
        "Meilleur cas : O(1) ; Pire cas : O(1)"
      ],
      "answer": 0,
      "explanation": "Dans un AVL, l'invariant d'équilibre garantit une hauteur h = O(log n), réduisant le pire cas à O(log n). Le meilleur cas reste O(1) si la clé est à la racine.",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 2(c)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Arbres AVL",
      "question": "Soient T1 et T2 deux arbres AVL, v un nombre, et Tv l'arbre binaire de racine v ayant T1 pour sous-arbre gauche et T2 pour sous-arbre droit. À quelles conditions Tv est-il un arbre AVL ?",
      "options": [
        "|h(T1) - h(T2)| ≤ 1, toute clé de T1 est < v et toute clé de T2 est > v",
        "|h(T1) - h(T2)| ≤ 1 uniquement",
        "|h(T1) - h(T2)| ≤ 2 et toute clé de T1 est < v < toute clé de T2",
        "T1 et T2 ont exactement le même nombre de nœuds"
      ],
      "answer": 0,
      "explanation": "Tv doit satisfaire à la fois l'invariant de hauteur AVL à la racine (|h(T1) - h(T2)| ≤ 1, les sous-arbres étant déjà AVL) ET l'invariant de recherche BST (clés de T1 < v < clés de T2).",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 3(c)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Arbres binaires — Parcours et complexité",
      "question": "On souhaite compter récursivement le nombre de nœuds ayant exactement un enfant dans un arbre binaire donné. Quelle expression détermine correctement si le nœud courant `u` doit être compté ?",
      "code": "func countOneChild(u):\n  if u == NULL: return 0\n  c = (CONDITION) ? 1 : 0\n  return c + countOneChild(u.left) + countOneChild(u.right)",
      "options": [
        "(u.left == NULL) != (u.right == NULL)",
        "u.left == NULL || u.right == NULL",
        "u.left != NULL && u.right != NULL",
        "u.left == NULL && u.right == NULL"
      ],
      "answer": 0,
      "explanation": "Un nœud a exactement un enfant si et seulement si l'un de ses deux pointeurs (left ou right) est NULL et l'autre est non NULL (XOR logique).",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 4(a)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Arbres binaires — Parcours et complexité",
      "question": "Quelle est la complexité en temps (meilleur cas et pire cas) d'un algorithme qui compte les nœuds ayant exactement un enfant dans un arbre binaire de n nœuds ? Change-t-elle si l'arbre est AVL ?",
      "options": [
        "O(n) dans le meilleur et le pire cas ; inchangée pour un arbre AVL",
        "O(log n) dans le meilleur cas, O(n) dans le pire ; devient O(log n) pour un AVL",
        "O(1) dans le meilleur cas, O(n) dans le pire ; inchangée pour un AVL",
        "O(n) dans le pire cas, O(n log n) pour un AVL"
      ],
      "answer": 0,
      "explanation": "Il faut visiter chacun des n nœuds (coût O(1) par nœud), soit Θ(n) dans tous les cas. L'équilibre d'un AVL ne dispense pas de parcourir les n nœuds.",
      "source": "Exam Algorithms 1 (16 janvier 2019), Problem 4(b)-(c)",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "discrete_maths_2": [
    {
      "type": "input",
      "unit": "Algorithme d'Euclide étendu et inverses modulaires",
      "question": "Soient a = 55 et b = 29. Calculer l'inverse modulaire 55⁻¹ mod 29 (entier compris entre 0 et 28).",
      "answer": "19",
      "explanation": "Par Euclide étendu : 55 = 1·29 + 26, 29 = 1·26 + 3, 26 = 8·3 + 2, 3 = 1·2 + 1, donc d = 1 = 19·29 - 10·55. Ainsi 55⁻¹ ≡ -10 ≡ 19 mod 29 (vérification : 55·19 ≡ 26·19 = 494 = 17·29 + 1).",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 1(1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Algorithme d'Euclide étendu et inverses modulaires",
      "question": "Soient a = 51 et b = 33. L'inverse modulaire 51⁻¹ mod 33 existe-t-il ?",
      "answer": false,
      "explanation": "Faux : gcd(51, 33) = gcd(3·17, 3·11) = 3 ≠ 1. Un entier a admet un inverse modulo b si et seulement si gcd(a, b) = 1.",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 1(2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "input",
      "unit": "Algorithme d'Euclide étendu et inverses modulaires",
      "question": "Calculer d = gcd(2025, 71) et déterminer 2025⁻¹ mod 71 (entier entre 0 et 70).",
      "answer": "48",
      "explanation": "2025 = 28·71 + 37, 71 = 1·37 + 34, 37 = 1·34 + 3, 34 = 11·3 + 1. En remontant : 1 = 656·71 - 23·2025, donc 2025⁻¹ ≡ -23 ≡ 48 mod 71.",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 1(3)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "input",
      "unit": "Algorithme d'Euclide étendu",
      "question": "Calculer d = gcd(377, 2303).",
      "answer": "1",
      "explanation": "377 = 13·29. Or 2303 = 6·377 + 41, 377 = 9·41 + 8, 41 = 5·8 + 1, donc gcd(377, 2303) = 1 (2303 = 49·47).",
      "source": "BINFO Discrete Mathematics II Exam (June 2023), Exercice 1(3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Symboles de Legendre et réciprocité quadratique",
      "question": "Quelle est la valeur du symbole de Legendre (31 / 59) ?",
      "options": [
        "-1",
        "1",
        "0",
        "2"
      ],
      "answer": 0,
      "explanation": "31 ≡ 3 (mod 4) et 59 ≡ 3 (mod 4), donc (31/59) = -(59/31) = -(28/31) = -(7/31). Or (7/31) = -(31/7) = -(3/7) = +(7/3) = (1/3) = 1. D'où (31/59) = -1.",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 2(1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Symboles de Legendre et résidus quadratiques",
      "question": "35 est-il un carré modulo 97 ?",
      "answer": true,
      "explanation": "Vrai : (35/97) = (5/97)(7/97). Par réciprocité quadratique (5 ≡ 1 mod 4 et 97 ≡ 1 mod 4) : (5/97) = (97/5) = (2/5) = -1, et (7/97) = (97/7) = (6/7) = (-1/7) = -1. Le produit vaut (-1)(-1) = +1.",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 2(2) & 3(2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Symboles de Legendre et résidus quadratiques",
      "question": "Que vaut le symbole de Legendre (15 / 31) ?",
      "options": [
        "-1",
        "1",
        "0",
        "15"
      ],
      "answer": 0,
      "explanation": "(15/31) = (3/31)(5/31). On a (3/31) = -(31/3) = -(1/3) = -1 et (5/31) = (31/5) = (1/5) = +1. Ainsi (15/31) = -1.",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Ex 2(3) & Exam (June 2023), Ex 2(3) & Exam (January 2019), Ex 2(3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Symboles de Legendre et résidus quadratiques",
      "question": "19 est-il un carré modulo 31 ?",
      "answer": true,
      "explanation": "Vrai : (19/31) = -(31/19) = -(12/19) = -(3/19) = -(-(19/3)) = (1/3) = +1 (d'ailleurs 9² = 81 ≡ 19 mod 31). (Attention : le corrigé officiel de janv. 2020 contenait une coquille disant l'inverse malgré (19/31)=1.)",
      "source": "BINFO Discrete Mathematics II Exam (January 2020), Exercice 2(3) & 3(3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Symboles de Legendre et résidus quadratiques",
      "question": "Que vaut le symbole de Legendre (253 / 11) ?",
      "answer": "0",
      "explanation": "253 = 23 × 11, donc 253 ≡ 0 mod 11. Par définition du symbole de Legendre, (253/11) = 0.",
      "source": "BINFO Discrete Mathematics II Exam (January 2020), Exercice 2(4)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "input",
      "unit": "Exponentiation modulaire et petit théorème de Fermat",
      "question": "Calculer 3²¹ mod 23 (entier entre 0 et 22).",
      "answer": "8",
      "explanation": "23 est premier. Par le petit théorème de Fermat, 3²² ≡ 1 mod 23, donc 3²¹ ≡ 3⁻¹ mod 23. Comme 3·8 = 24 ≡ 1 mod 23, on obtient 8.",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 4(1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Exponentiation modulaire",
      "question": "Calculer 7³¹ mod 15 (entier entre 0 et 14).",
      "answer": "13",
      "explanation": "7² = 49 ≡ 4 mod 15, donc 7⁴ ≡ 16 ≡ 1 mod 15. Comme 31 = 4·7 + 3, on a 7³¹ ≡ 7³ ≡ 7·4 = 28 ≡ 13 mod 15.",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 4(4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Exponentiation modulaire et inverses",
      "question": "Calculer 2⁻³ mod 11 (entier entre 0 et 10).",
      "answer": "7",
      "explanation": "2³ = 8. L'inverse de 8 modulo 11 vérifie 8·7 = 56 ≡ 1 mod 11, donc 2⁻³ ≡ 7 mod 11.",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 4(6)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Exponentiation modulaire et petit théorème de Fermat",
      "question": "Calculer 6³³ mod 11 (entier entre 0 et 10).",
      "answer": "7",
      "explanation": "Par le petit théorème de Fermat, 6¹⁰ ≡ 1 mod 11. Donc 6³³ ≡ 6³ = 216 ≡ 7 mod 11 (car 6² = 36 ≡ 3 et 3·6 = 18 ≡ 7).",
      "source": "BINFO Discrete Mathematics II Exam (June 2025), Exercice 4(7)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Exponentiation modulaire et critère d'Euler",
      "question": "Calculer 2²⁹ mod 59 (entier entre 0 et 58).",
      "answer": "58",
      "explanation": "59 est premier et (59-1)/2 = 29. Par le critère d'Euler, 2²⁹ ≡ (2/59) = (-1)^((59²-1)/8) mod 59. Comme 59 ≡ 3 mod 8, (2/59) = -1 ≡ 58 mod 59.",
      "source": "BINFO Discrete Mathematics II Exam (June 2023), Exercice 4(4)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "input",
      "unit": "Théorème des restes chinois (CRT)",
      "question": "Trouver l'unique entier x tel que 0 ≤ x < 391 vérifiant x ≡ 3 mod 17 et x ≡ 11 mod 23.",
      "answer": "241",
      "explanation": "17×23 = 391. Avec x = 11 + 23k, on résout 11 + 23k ≡ 3 mod 17 ⇒ 6k ≡ 9 mod 17 ⇒ k ≡ 3·9 = 27 ≡ 10 mod 17. Donc x = 11 + 230 = 241.",
      "source": "BINFO Discrete Mathematics II Exam (June 2021), Exercice 5",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "input",
      "unit": "Théorème des restes chinois (CRT)",
      "question": "Trouver l'unique entier x tel que 0 ≤ x < 1435 vérifiant x ≡ 16 mod 35 et x ≡ 5 mod 41.",
      "answer": "1276",
      "explanation": "1 = 6·41 - 7·35, donc x̃ = 16·6·41 - 5·7·35 = 3936 - 1225 = 2711. En réduisant modulo 35×41 = 1435 : 2711 - 1435 = 1276.",
      "source": "BINFO Discrete Mathematics II Exam (January 2020), Exercice 5",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Ordre dans Fp*",
      "question": "Soit p = 53 (premier). Quelles sont toutes les valeurs possibles pour l'ordre l d'un élément a ∈ F₅₃* ?",
      "options": [
        "1, 2, 4, 13, 26, 52",
        "1, 2, 13, 52",
        "2, 13, 53",
        "1, 2, 4, 13, 26, 53"
      ],
      "answer": 0,
      "explanation": "L'ordre de tout élément de F_p* divise |F_p*| = p - 1 = 52 = 2² × 13. Les diviseurs positifs de 52 sont 1, 2, 4, 13, 26 et 52.",
      "source": "BINFO Discrete Mathematics II Exam (January 2019), Exercice 5(4)",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "linear_algebra": [
    {
      "type": "mcq",
      "unit": "Produit matriciel et dimensions",
      "question": "Soient A = [[3, 7, 1], [-2, 6, 3]] ∈ M₂,₃(ℝ) et B = [[2, -2], [-3, 1]] ∈ M₂,₂(ℝ). Que peut-on dire des produits AB et BA ?",
      "options": [
        "AB est impossible ; BA = [[10, 2, -4], [-11, -15, 0]]",
        "AB = [[10, 2], [-11, -15]] ; BA est impossible",
        "AB et BA sont tous deux impossibles",
        "AB est impossible ; BA = [[10, 2, 4], [-11, -15, 0]]"
      ],
      "answer": 0,
      "explanation": "A a 3 colonnes et B a 2 lignes : AB n'existe pas. B (2×2) et A (2×3) donnent BA ∈ M₂,₃(ℝ) avec ligne 1 = [6+4, 14-12, 2-6] = [10, 2, -4] et ligne 2 = [-9-2, -21+6, -3+3] = [-11, -15, 0].",
      "source": "BINFO Linear Algebra Exam (June 2024), Exercise 1(3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Inversibilité et déterminant",
      "question": "La matrice A = [[-3, 3, 11], [0, 0, 17], [0, 0, -29]] est-elle inversible ?",
      "answer": false,
      "explanation": "Faux : A est triangulaire supérieure et possède un 0 sur sa diagonale, donc det(A) = (-3)·0·(-29) = 0. Elle n'est pas inversible.",
      "source": "BINFO Linear Algebra Exam (June 2024), Exercise 2(5)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Inverse d'une matrice 3×3",
      "question": "La matrice A = [[2, 3, 4], [3, 5, 7], [0, 1, 3]] est-elle inversible ? Si oui, quelle est son inverse A⁻¹ ?",
      "options": [
        "Oui, A⁻¹ = [[8, -5, 1], [-9, 6, -2], [3, -2, 1]]",
        "Oui, A⁻¹ = [[8, -9, 3], [-5, 6, -2], [1, -2, 1]]",
        "Oui, A⁻¹ = [[-8, 5, -1], [9, -6, 2], [-3, 2, -1]]",
        "Non, det(A) = 0"
      ],
      "answer": 0,
      "explanation": "det(A) = 2(15-7) - 3(9-0) + 4(3-0) = 16 - 27 + 12 = 1 ≠ 0. Par Gauss-Jordan (ou comatrice transposée), A⁻¹ = [[8, -5, 1], [-9, 6, -2], [3, -2, 1]].",
      "source": "BINFO Linear Algebra Exam (June 2024), Exercise 2(6)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Valeurs propres et polynôme caractéristique",
      "question": "Soit A = [[-25, 18], [-45, 32]]. Quel est son polynôme caractéristique χ_A(λ) et quelles sont ses valeurs propres ?",
      "options": [
        "χ_A(λ) = λ² - 7λ + 10 ; valeurs propres λ = 2 et λ = 5",
        "χ_A(λ) = λ² + 7λ + 10 ; valeurs propres λ = -2 et λ = -5",
        "χ_A(λ) = λ² - 7λ - 10 ; valeurs propres λ = 2 et λ = -5",
        "χ_A(λ) = λ² - 57λ + 10 ; valeurs propres λ = 1 et λ = 10"
      ],
      "answer": 0,
      "explanation": "tr(A) = -25 + 32 = 7 et det(A) = (-25)(32) - (18)(-45) = -800 + 810 = 10. Donc χ_A(λ) = λ² - 7λ + 10 = (λ - 2)(λ - 5), de racines 2 et 5.",
      "source": "BINFO Linear Algebra Exam (June 2024), Exercise 3(1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Sous-espaces propres et diagonalisation",
      "question": "Pour A = [[-25, 18], [-45, 32]] de valeurs propres λ₁ = 2 et λ₂ = 5, quels vecteurs forment une base des sous-espaces propres E₂ et E₅ respectivement ?",
      "options": [
        "v₁ = (2, 3)ᵀ pour E₂ et v₂ = (3, 5)ᵀ pour E₅",
        "v₁ = (3, 2)ᵀ pour E₂ et v₂ = (5, 3)ᵀ pour E₅",
        "v₁ = (2, -3)ᵀ pour E₂ et v₂ = (3, -5)ᵀ pour E₅",
        "v₁ = (1, 1)ᵀ pour E₂ et v₂ = (3, 5)ᵀ pour E₅"
      ],
      "answer": 0,
      "explanation": "(A - 2I)v₁ = 0 ⇒ -27x + 18y = 0 ⇒ 3x = 2y, soit v₁ = (2, 3)ᵀ. (A - 5I)v₂ = 0 ⇒ -30x + 18y = 0 ⇒ 5x = 3y, soit v₂ = (3, 5)ᵀ.",
      "source": "BINFO Linear Algebra Exam (June 2024), Exercise 3(2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Polynôme annulateur et systèmes linéaires",
      "question": "Pour A = [[-25, 18], [-45, 32]] qui vérifie A² - 7A + 10I₂ = 0₂, quelle est la solution (x, y) du système -25x + 18y = 1, -45x + 32y = 1 ?",
      "options": [
        "x = 7/5, y = 2",
        "x = 2, y = 7/5",
        "x = -7/5, y = -2",
        "x = 9/5, y = 5/2"
      ],
      "answer": 0,
      "explanation": "A⁻¹ = (7I₂ - A)/10 = [[16/5, -9/5], [9/2, -5/2]]. Donc X = A⁻¹(1, 1)ᵀ = (16/5 - 9/5, 9/2 - 5/2)ᵀ = (7/5, 2)ᵀ.",
      "source": "BINFO Linear Algebra Exam (June 2024), Exercise 4(2)-(3)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "tf",
      "unit": "Inversibilité et déterminant",
      "question": "La matrice A = [[5, 10], [2, 4]] est-elle inversible sur ℝ ?",
      "answer": false,
      "explanation": "Faux : det(A) = 5·4 - 10·2 = 20 - 20 = 0 (la première ligne vaut 2,5 fois la deuxième). A n'est pas inversible.",
      "source": "BINFO Linear Algebra Exam (June 2023), Exercise 2(2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Diagonalisation et systèmes linéaires",
      "question": "On donne P = [[2,3,0],[1,3,-1],[1,5,-2]], D = diag(-1, 2, 3) et A = [[8,-36,18],[1,-9,6],[-1,-4,5]] vérifiant PD = AP. Quelle est la solution (x, y, z) de AX = (6, 3, 1)ᵀ ?",
      "options": [
        "(-24, -13, -15)",
        "(24, 13, 15)",
        "(-9, -2, -2)",
        "(9, -4, -6)"
      ],
      "answer": 0,
      "explanation": "det(P) = 1 et A = PDP⁻¹, donc A⁻¹ = PD⁻¹P⁻¹. On vérifie directement : 8(-24) - 36(-13) + 18(-15) = -192 + 468 - 270 = 6, (-24) + 117 - 90 = 3, 24 + 52 - 75 = 1.",
      "source": "BINFO Linear Algebra Exam (June 2023), Exercise 3(3)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Polynômes de matrices",
      "question": "Soit A ∈ M_n(ℝ) telle que A² + 5A - 14I_n = 0_n. A est-elle inversible et si oui, que vaut A⁻¹ ?",
      "options": [
        "Oui, A⁻¹ = (1/14)(A + 5I_n)",
        "Oui, A⁻¹ = (1/14)(A - 5I_n)",
        "Oui, A⁻¹ = -(1/14)(A + 5I_n)",
        "Non, on ne peut pas conclure"
      ],
      "answer": 0,
      "explanation": "A² + 5A = 14I_n ⇔ A · (1/14)(A + 5I_n) = I_n. Donc A est inversible d'inverse (1/14)(A + 5I_n).",
      "source": "BINFO Linear Algebra Exam (June 2023), Exercise 4(2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Diagonalisation et inversibilité",
      "question": "Si A = PDP⁻¹ avec P inversible et D = diag(0, 2, 3), alors A est inversible.",
      "answer": false,
      "explanation": "Faux : det(A) = det(P)det(D)det(P⁻¹) = det(D) = 0×2×3 = 0, donc A n'est pas inversible.",
      "source": "BINFO Linear Algebra Exam (June 2021), Exercise 3(2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Polynômes de matrices",
      "question": "Soit A ∈ M_n(ℝ) telle que A² + A - 30I_n = 0_n. Quelle affirmation est vraie ?",
      "options": [
        "A est toujours inversible avec A⁻¹ = (1/30)(A + I_n)",
        "A n'est jamais inversible",
        "A est inversible seulement si A = 5I_n ou A = -6I_n",
        "A⁻¹ = (1/30)(A - I_n)"
      ],
      "answer": 0,
      "explanation": "X² + X - 30 = (X+6)(X-5), et A(A + I_n)/30 = I_n : le terme constant étant non nul (-30), A est toujours inversible.",
      "source": "BINFO Linear Algebra Exam (June 2021), Exercise 4",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Polynômes de matrices",
      "question": "Soit A ∈ M_n(ℝ) telle que P(X) = X⁷ + 19X⁵ - 10X³ + 3X² + 2X soit le polynôme de degré minimal vérifiant P(A) = 0_n. A est-elle inversible ?",
      "options": [
        "Non, car si A était inversible, Q(X) = P(X)/X annulerait aussi A, contredisant la minimalité de P",
        "Oui, avec A⁻¹ = -(1/2)(A⁶ + 19A⁴ - 10A² + 3A)",
        "Oui, car deg(P) = 7 est impair",
        "Impossible à déterminer sans les coefficients de A"
      ],
      "answer": 0,
      "explanation": "P(A) = A(A⁶ + 19A⁴ - 10A² + 3A + 2I_n) = 0_n. Si A était inversible, multiplier à gauche par A⁻¹ donnerait un polynôme annulateur de degré 6 < 7, contradiction.",
      "source": "BINFO Linear Algebra Exam (January 2020), Exercise 4(2)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Systèmes linéaires",
      "question": "Résoudre le système 3x - y - z = 1, 4y - z = 2, 5z = 3.",
      "options": [
        "x = 3/4, y = 13/20, z = 3/5",
        "x = 1/4, y = 13/20, z = 3/5",
        "x = 3/4, y = 7/20, z = 3/5",
        "x = 3/5, y = 13/20, z = 3/4"
      ],
      "answer": 0,
      "explanation": "5z = 3 ⇒ z = 3/5. Puis 4y = 2 + 3/5 = 13/5 ⇒ y = 13/20. Enfin 3x = 1 + 13/20 + 12/20 = 45/20 = 9/4 ⇒ x = 3/4.",
      "source": "BINFO Linear Algebra Exam (January 2020), Exercise 3(3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Inverse d'une matrice 3×3",
      "question": "Quelle est l'inverse de A = [[1, 1, 0], [2, -3, -5], [0, 0, 1]] ?",
      "options": [
        "[[3/5, 1/5, 1], [2/5, -1/5, -1], [0, 0, 1]]",
        "[[3/5, 2/5, 0], [1/5, -1/5, 0], [1, -1, 1]]",
        "[[-3/5, -1/5, -1], [-2/5, 1/5, 1], [0, 0, 1]]",
        "A n'est pas inversible"
      ],
      "answer": 0,
      "explanation": "det(A) = -5 ≠ 0. Par Gauss-Jordan sur (A|I₃) : L2 ← L2 - 2L1, L2 ← L2 + 5L3, L2 ← L2/(-5), L1 ← L1 - L2 donne A⁻¹ = [[3/5, 1/5, 1], [2/5, -1/5, -1], [0, 0, 1]].",
      "source": "BINFO Linear Algebra Exam (June 2019), Exercise 2(3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Polynômes de matrices",
      "question": "Pour n ≥ 2 et P(X) = X² + 3X + 2 = (X+1)(X+2), il existe des matrices A ∈ M_n(ℝ) qui ne sont pas de la forme λI_n et qui vérifient pourtant P(A) = 0_n.",
      "answer": true,
      "explanation": "Vrai : toute matrice diagonale D contenant à la fois des -1 et des -2 sur sa diagonale (ex. diag(-1, -2)) vérifie P(D) = 0_n sans être scalaire, ainsi que toute matrice semblable PDP⁻¹.",
      "source": "BINFO Linear Algebra Exam (June 2019), Exercise 4(3)(c)",
      "isGenerated": false,
      "difficulty": 3
    }
  ],
  "probabilites": [
    {
      "type": "input",
      "unit": "Probabilités conditionnelles",
      "question": "Dans un lycée, 40% des élèves échouent en maths, 20% échouent en chimie, et 10% échouent à la fois en maths et en chimie. On choisit un élève au hasard. Si l'élève a réussi en maths, quelle est la probabilité qu'il ait aussi réussi en chimie ? (Répondre sous forme de fraction a/b.)",
      "answer": [
        "5/6",
        "0.833",
        "0.8333"
      ],
      "explanation": "P(M̄) = 1 - 0,4 = 0,6. P(M ∪ C) = 0,4 + 0,2 - 0,1 = 0,5, donc P(M̄ ∩ C̄) = 1 - 0,5 = 0,5. Ainsi P(C̄ | M̄) = 0,5 / 0,6 = 5/6.",
      "source": "Examen Probabilités (IMG_7508.png), Question 3",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Indépendance",
      "question": "La probabilité qu'Alice échoue en chimie est 1/3, et celle que Bob échoue en chimie est 1/4 (événements indépendants). Quelle est la probabilité que tous les deux échouent ? (Fraction a/b.)",
      "answer": "1/12",
      "explanation": "Par indépendance : P(A ∩ B) = P(A)·P(B) = (1/3)×(1/4) = 1/12.",
      "source": "Examen Probabilités (IMG_7507.png), Question 4.1",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "input",
      "unit": "Indépendance",
      "question": "Alice échoue avec probabilité 1/3 et Bob échoue avec probabilité 1/4 (indépendamment). Quelle est la probabilité que tous les deux réussissent ? (Fraction a/b.)",
      "answer": [
        "1/2",
        "6/12",
        "0.5"
      ],
      "explanation": "P(Ā ∩ B̄) = (1 - 1/3)×(1 - 1/4) = (2/3)×(3/4) = 6/12 = 1/2.",
      "source": "Examen Probabilités (IMG_7507.png), Question 4.2",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "input",
      "unit": "Indépendance",
      "question": "Alice échoue avec probabilité 1/3 et Bob échoue avec probabilité 1/4 (indépendamment). Quelle est la probabilité que seulement Bob échoue ? (Fraction a/b.)",
      "answer": [
        "1/6",
        "2/12"
      ],
      "explanation": "P(Ā ∩ B) = (2/3)×(1/4) = 2/12 = 1/6.",
      "source": "Examen Probabilités (IMG_7507.png), Question 4.3",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "input",
      "unit": "Indépendance",
      "question": "Alice échoue avec probabilité 1/3 et Bob échoue avec probabilité 1/4 (indépendamment). Quelle est la probabilité qu'exactement un des deux échoue ? (Fraction a/b.)",
      "answer": "5/12",
      "explanation": "P(A ∩ B̄) + P(Ā ∩ B) = (1/3)(3/4) + (2/3)(1/4) = 3/12 + 2/12 = 5/12.",
      "source": "Examen Probabilités (IMG_7507.png), Question 4.4",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Espérance d'une variable discrète",
      "question": "Un tireur a un révolver avec 3 balles. À chaque tir, il touche la cible avec probabilité 1/2. Il s'arrête s'il touche la cible ou quand son révolver est vide. Combien de fois tire-t-il en moyenne ?",
      "answer": [
        "1.75",
        "7/4"
      ],
      "explanation": "Soit X le nombre de tirs : P(X=1) = 1/2, P(X=2) = (1/2)² = 1/4, P(X=3) = 1/4 (il rate 2 fois puis tire sa 3e balle). E[X] = 1·(1/2) + 2·(1/4) + 3·(1/4) = 7/4 = 1,75.",
      "source": "Examen Probabilités (IMG_7506.png), Question 5",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Loi binomiale et espérance",
      "question": "Un joueur lance 3 dés équilibrés. S'il obtient exactement 1 fois « 6 », il gagne 5 €. S'il obtient exactement 2 fois « 6 », il gagne 10 €. Sinon, il ne gagne rien. Combien d'euros gagne-t-il en moyenne ? (Fraction a/b.)",
      "answer": [
        "175/72",
        "525/216",
        "2.43"
      ],
      "explanation": "Le nombre de « 6 » suit Bin(3, 1/6). P(K=1) = 3·(1/6)·(5/6)² = 75/216 ; P(K=2) = 3·(1/6)²·(5/6) = 15/216. E[G] = 5·(75/216) + 10·(15/216) = 525/216 = 175/72 ≈ 2,43 €.",
      "source": "Examen Probabilités (IMG_7505.png), Question 6",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Espérance et variance",
      "question": "Sachant que μ_X = 2 et σ_X = 1, calculer E_X[X + 4] - 2.",
      "answer": "4",
      "explanation": "Par linéarité de l'espérance : E[X + 4] - 2 = E[X] + 4 - 2 = 2 + 2 = 4.",
      "source": "Examen Probabilités (IMG_7503.png / IMG_7504.png), Question 8.1(a)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "input",
      "unit": "Espérance et variance",
      "question": "Sachant que μ_X = 2 et σ_X = 1, calculer E_X[(X + 4)²].",
      "answer": "37",
      "explanation": "E[X²] = σ_X² + μ_X² = 1 + 4 = 5. Donc E[(X + 4)²] = E[X²] + 8E[X] + 16 = 5 + 16 + 16 = 37.",
      "source": "Examen Probabilités (IMG_7503.png / IMG_7504.png), Question 8.1(b)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Espérance et variance",
      "question": "Soit X prenant les valeurs {5, 3, 11} avec P(5) = 1/3, P(3) = 1/2 et P(11) = 1/6. Calculer la moyenne μ_X.",
      "answer": "5",
      "explanation": "μ_X = 5·(1/3) + 3·(1/2) + 11·(1/6) = (10 + 9 + 11)/6 = 30/6 = 5.",
      "source": "Examen Probabilités (IMG_7503.png / IMG_7504.png), Question 8.2(a)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "input",
      "unit": "Espérance et variance",
      "question": "Pour X ∈ {5, 3, 11} avec P(5) = 1/3, P(3) = 1/2 et P(11) = 1/6, calculer la puissance moyenne E_X[X²].",
      "answer": "33",
      "explanation": "E[X²] = 25·(1/3) + 9·(1/2) + 121·(1/6) = (50 + 27 + 121)/6 = 198/6 = 33.",
      "source": "Examen Probabilités (IMG_7503.png / IMG_7504.png), Question 8.2(b)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Espérance et variance",
      "question": "Pour X ∈ {5, 3, 11} avec P(5) = 1/3, P(3) = 1/2 et P(11) = 1/6, calculer la variance σ_X².",
      "answer": "8",
      "explanation": "Par König-Huygens : σ_X² = E[X²] - μ_X² = 33 - 5² = 33 - 25 = 8.",
      "source": "Examen Probabilités (IMG_7503.png / IMG_7504.png), Question 8.2(c)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Loi normale centrée réduite",
      "question": "Soit X ~ N(0, 1). À l'aide de la table de la loi normale centrée réduite, quelle est la valeur de Pr(0,28 ≤ X ≤ 1,56) ?",
      "options": [
        "0.3303",
        "0.4406",
        "0.1103",
        "0.5509"
      ],
      "answer": 0,
      "explanation": "Pr(0,28 ≤ X ≤ 1,56) = Pr(0 ≤ X ≤ 1,56) - Pr(0 ≤ X ≤ 0,28) = 0,4406 - 0,1103 = 0,3303.",
      "source": "Examen Probabilités (IMG_7502.png), Question 9.2",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Loi normale centrée réduite",
      "question": "Soit X ~ N(0, 1). Trouver la valeur b telle que Pr(X < b) = 0,67 (arrondie à 2 décimales).",
      "answer": "0.44",
      "explanation": "Par symétrie, Pr(X < 0) = 0,50, donc Pr(0 ≤ X < b) = 0,67 - 0,50 = 0,17. Dans la table des aires entre 0 et t, l'aire 0,1700 correspond à b = 0,44.",
      "source": "Examen Probabilités (IMG_7502.png), Question 9.1 & 9.4",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "intro_graphics": [
    {
      "type": "mcq",
      "unit": "Graphismes matriciels vs vectoriels",
      "question": "Quelle est la différence principale entre les graphismes matriciels (raster) et les graphismes vectoriels ?",
      "options": [
        "Le matriciel utilise une grille de pixels (dépendant de la résolution) ; le vectoriel utilise des formes géométriques mathématiques (indépendant de la résolution)",
        "Le vectoriel ne supporte pas la couleur ; le matriciel supporte uniquement le noir et blanc",
        "Le matriciel peut être agrandi à l'infini sans perte de qualité ; le vectoriel pixélise lors du zoom",
        "Le matriciel stocke uniquement des équations de courbes de Bézier"
      ],
      "answer": 0,
      "explanation": "Les images matricielles (JPEG, PNG) sont des grilles de pixels qui deviennent floues/pixélisées si on les agrandit ; les images vectorielles (SVG) sont définies mathématiquement et restent nettes à toute échelle.",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q1 & Exam Preparation",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Modèles de couleur et transparence",
      "question": "Associer chaque modèle ou canal de représentation des couleurs à sa description correcte.",
      "pairs": [
        [
          "RGB",
          "Modèle additif (Rouge, Vert, Bleu) utilisé pour les écrans numériques"
        ],
        [
          "CMYK",
          "Modèle soustractif (Cyan, Magenta, Jaune, Noir) utilisé pour l'impression"
        ],
        [
          "Canal Alpha (RGBA)",
          "Représente la transparence/opacité d'un pixel (0 = transparent, 255 = opaque)"
        ],
        [
          "Niveaux de gris (Luminance)",
          "Canal unique souvent calculé par 0.299R + 0.587G + 0.114B"
        ]
      ],
      "explanation": "RGB émet de la lumière (additif), CMYK absorbe la lumière par les encres (soustractif), Alpha code l'opacité en RGBA et la luminance pondère R, G, B selon la sensibilité humaine.",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q2-Q3 & Summary",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Calques et masques",
      "question": "À quoi sert un masque de calque (layer mask) dans le traitement d'images ?",
      "options": [
        "Masquer ou révéler de façon non destructive certaines parties d'un calque via des niveaux de gris",
        "Fusionner définitivement tous les calques en une seule image bitmap",
        "Convertir automatiquement une image RGB en CMYK",
        "Compresser l'image en supprimant les métadonnées des pixels"
      ],
      "answer": 0,
      "explanation": "Un masque de calque permet l'édition non destructive : le blanc révèle le calque, le noir le masque, et le gris le rend partiellement transparent.",
      "source": "Intro to Graphics Exam Main Topics Summary (§3) & Exam Q4",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Transformations affines 2D",
      "question": "Avec la convention vecteur-ligne (x, y, 1)·M vue en cours, quelle matrice 3×3 représente une rotation d'angle α ?",
      "options": [
        "[[cos α, sin α, 0], [-sin α, cos α, 0], [0, 0, 1]]",
        "[[1, 0, 0], [0, 1, 0], [dx, dy, 1]]",
        "[[1, a, 0], [b, 1, 0], [0, 0, 1]]",
        "[[cos α, 0, 0], [0, sin α, 0], [0, 0, 1]]"
      ],
      "answer": 0,
      "explanation": "Selon la diapositive 9/44 du cours, avec (x, y, 1)·M : la première matrice est la rotation, la deuxième est la translation (dx, dy) et la troisième est le cisaillement (shearing).",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q5 & Exam Preparation p. 4",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Interpolation bilinéaire",
      "question": "On donne les valeurs aux 4 points P1=(9.5, 10.5), P2=(10.5, 10.5), P3=(10.5, 9.5) et P4=(9.5, 9.5) : v1=λ, v2=λ, v3=λ, v4=0. Quelle est la valeur au point (10, 10) par interpolation bilinéaire ?",
      "options": [
        "3λ / 4",
        "λ / 4",
        "λ / 2",
        "λ"
      ],
      "answer": 0,
      "explanation": "Le point (10, 10) étant exactement au centre du carré unité formé par P1, P2, P3, P4, l'interpolation bilinéaire donne la moyenne des 4 voisins : (λ + λ + λ + 0)/4 = 3λ/4.",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q6",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Convolution et flou gaussien",
      "question": "On applique le noyau de flou gaussien 3×3 vu en cours : (1/16)·[[1,2,1],[2,4,2],[1,2,1]] sur un pixel de valeur λ dont les 8 voisins valent tous 2. Quelle est la nouvelle valeur du pixel ?",
      "options": [
        "(6 + λ) / 4",
        "(3 + λ) / 4",
        "(24 + λ) / 16",
        "(4 + λ) / 4"
      ],
      "answer": 0,
      "explanation": "Nouvelle valeur = (1/16)·(4·λ + (1+2+1+2+2+1+2+1)·2) = (4λ + 24)/16 = (λ + 6)/4. (Attention : la préparation PDF contenait une erreur d'arithmétique affichant (3+λ)/4 au lieu de (6+λ)/4.)",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q7",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Manipulation statistique d'images",
      "question": "Quelle opération de manipulation d'image repose sur les propriétés statistiques (histogramme) des intensités des pixels pour améliorer le contraste ?",
      "options": [
        "Égalisation d'histogramme (Histogram Equalization)",
        "Algorithme de Bresenham",
        "Remplissage par ligne de balayage (Scanline Fill)",
        "Géométrie constructive des solides (CSG)"
      ],
      "answer": 0,
      "explanation": "L'égalisation d'histogramme redistribue les valeurs d'intensité d'après leur histogramme afin d'étaler la plage dynamique et d'augmenter le contraste (le filtre médian utilise aussi des statistiques locales pour réduire le bruit).",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q8 & Summary",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Formes géométriques de base",
      "question": "Un polygone peut être défini comme une polyligne fermée dont le premier et le dernier point coïncident.",
      "answer": true,
      "explanation": "Vrai : une polyligne est une suite de segments reliant une séquence de points ; si le dernier point rejoint le premier, elle forme un contour fermé appelé polygone.",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q9",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Remplissage de polygones",
      "question": "Quel est le principe de l'algorithme Scanline Fill (et de la règle pair-impair) pour remplir un polygone ?",
      "options": [
        "Calculer les intersections de chaque ligne horizontale (scanline) avec les arêtes non horizontales, les trier en x et remplir les segments entre intersections impaires et paires",
        "Subdiviser le polygone en voxels 3D et projeter les normales",
        "Appliquer un noyau de convolution 3×3 sur le contour du polygone",
        "Lancer des rayons depuis la source lumineuse pour créer une shadow map"
      ],
      "answer": 0,
      "explanation": "Pour chaque scanline horizontale, on trie les points d'intersection en x ; selon la règle pair-impair (odd-even), les pixels situés entre un nombre impair d'intersections et la suivante sont à l'intérieur et sont remplis.",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q10 & Summary (§9)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Algorithme de Bresenham",
      "question": "Quel est l'avantage principal de l'algorithme de tracé de droite de Bresenham ?",
      "options": [
        "Il utilise uniquement des opérations sur les entiers (additions, soustractions, décalages), sans calcul en virgule flottante",
        "Il trace exclusivement des courbes de Bézier cubiques en 3D",
        "Il calcule automatiquement l'anti-aliasing par flou gaussien",
        "Il nécessite la résolution d'un système linéaire 3×3 par pixel"
      ],
      "answer": 0,
      "explanation": "L'algorithme de Bresenham sélectionne les pixels approchant un segment sur une grille matricielle en n'utilisant que de l'arithmétique entière, ce qui le rend très rapide.",
      "source": "Intro to Graphics Exam Main Topics Summary (§8)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Représentation 3D",
      "question": "Qu'est-ce qu'un voxel en infographie 3D ?",
      "options": [
        "L'équivalent 3D d'un pixel, représentant une valeur (couleur, densité, opacité) sur une grille régulière tridimensionnelle",
        "Un triangle élémentaire d'un maillage surfacique (mesh)",
        "Un vecteur normal unitaire utilisé dans l'ombrage de Phong",
        "Un point de contrôle d'une courbe de Bézier"
      ],
      "answer": 0,
      "explanation": "Voxel (volumetric pixel) est un élément de volume sur une grille 3D régulière, très utilisé en imagerie médicale (IRM, scanner).",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q11",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Représentation d'objets 3D",
      "question": "Associer chacune des trois représentations 3D vues en cours à son principe fondamental.",
      "pairs": [
        [
          "Représentation volumique numérique (Voxels)",
          "Grille 3D stockant pour chaque élément de volume des propriétés (plein/vide, couleur, opacité)"
        ],
        [
          "Constructive Solid Geometry (CSG)",
          "Assemblage de solides élémentaires (cubes, sphères...) via des opérations booléennes (OR, AND, SUB)"
        ],
        [
          "Représentation surfacique (Meshes)",
          "Stockage uniquement des surfaces via des sommets, arêtes et faces (souvent des triangles)"
        ]
      ],
      "explanation": "Les voxels et la CSG sont des représentations volumiques (intérieures), tandis que les maillages (meshes) ne représentent que la surface externe des objets.",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q12 & Exam Preparation pp. 9-11",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Lancer de rayons (Ray Tracing)",
      "question": "Quelle est l'utilisation principale du ray tracing en graphique 3D ?",
      "options": [
        "Produire des images réalistes en simulant le trajet de la lumière (ombres, réflexions, réfractions)",
        "Convertir une image vectorielle en image JPEG",
        "Remplir des polygones 2D en temps réel sans carte graphique",
        "Calculer l'histogramme d'une image en niveaux de gris"
      ],
      "answer": 0,
      "explanation": "Le ray tracing trace des rayons depuis la caméra dans la scène et calcule les interactions avec les matériaux et sources lumineuses pour obtenir un éclairage, des ombres, des réflexions et réfractions photoréalistes.",
      "source": "Exam Introduction to Graphics (Summer 2021-2022), Q13",
      "isGenerated": false,
      "difficulty": 1
    }
  ],
  "programming_2": [
    {
      "type": "mcq",
      "unit": "Types valeur vs types référence",
      "question": "En Swift, quelle est la différence fondamentale entre un type valeur (ex. `struct`, `enum`) et un type référence (ex. `class`, closure) ?",
      "options": [
        "Un type valeur est copié lors d'une affectation ou d'un passage en argument ; un type référence partage une unique instance en mémoire",
        "Un type référence ne peut pas contenir de méthodes ; un type valeur ne peut pas avoir de propriétés",
        "Un type valeur est toujours alloué sur le tas (heap) et géré par ARC ; un type référence est sur la pile",
        "Les types référence sont immuables par défaut en Swift"
      ],
      "answer": 0,
      "explanation": "Chaque variable d'un type valeur possède sa propre copie indépendante des données, alors que plusieurs variables d'un type référence pointent vers la même instance partagée.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2025), Q1.1 & (Summer 2024), Q1.1",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Propriétés et observateurs",
      "question": "Dans le code Swift ci-dessous, qu'est-ce que `didSet` ?",
      "code": "class Temperature {\n    var celsius: Double = 0.0 {\n        didSet { celsius = max(celsius, -273.15) }\n    }\n}",
      "options": [
        "Un observateur de propriété (property observer)",
        "Une propriété calculée (computed property)",
        "Un initialiseur de commodité (convenience init)",
        "Une extension de protocole"
      ],
      "answer": 0,
      "explanation": "`didSet` (tout comme `willSet`) est un observateur de propriété exécuté automatiquement juste après la modification de la valeur de `celsius`.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2025), Q1.2",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Protocoles et extensions",
      "question": "Dans un diagramme UML Swift où `Product` (abstrait, non instanciable) déclare `price: Double` et `buy()`, et où `Soft Drink` et `Snack` héritent/conforment à `Product`, quel mot-clé Swift doit définir `Product` et comment fournir une implémentation commune de `buy()` ?",
      "options": [
        "`protocol Product` et `extension Product { func buy() { print(price) } }`",
        "`struct Product` et `func buy(of product: Product)`",
        "`enum Product` et `override func buy()`",
        "`class Product` avec `final func buy()`"
      ],
      "answer": 0,
      "explanation": "En Swift, une abstraction non instanciable avec sous-types se modélise par un `protocol` (`price` est une propriété, `buy()` une méthode), et une implémentation par défaut commune s'ajoute via une `protocol extension`.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2025), Q1.3 & Q3.2",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Génériques (Generics)",
      "question": "On veut généraliser `IntPair` et `StringPair` en une structure générique `Pair` dont les deux champs `a` et `b` ont le même type arbitraire. Quelle définition est correcte ?",
      "code": "struct IntPair { let a, b: Int }\nstruct StringPair { let a, b: String }",
      "options": [
        "struct Pair<T> { let a, b: T }",
        "struct Pair { let a, b: Any }",
        "struct Pair<T, U> { let a: T; let b: U }",
        "generic struct Pair { let a, b: T }"
      ],
      "answer": 0,
      "explanation": "On paramètre `Pair` par un seul paramètre de type générique `<T>`, garantissant que `a` et `b` ont le même type `T` tout en restant fortement typés.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2025), Q5.1 & (Summer 2024), Q4.1",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Génériques et contraintes de protocole",
      "question": "On ajoute `func elementsMatch() -> Bool { return a == b }` à `struct Pair<T>`. Pourquoi le compilateur signale-t-il une erreur et comment la corriger ?",
      "code": "struct Pair<T> {\n    let a, b: T\n    func elementsMatch() -> Bool {\n        return a == b\n    }\n}",
      "options": [
        "Erreur : l'opérateur `==` n'est pas défini pour un type `T` quelconque ; correction : `struct Pair<T: Equatable>`",
        "Erreur : `a` et `b` sont des constantes `let` ; correction : les passer en `var`",
        "Erreur : `elementsMatch()` doit être `mutating` ; correction : ajouter `mutating`",
        "Erreur : `==` ne fonctionne que sur `Int` ; correction : utiliser `===`"
      ],
      "answer": 0,
      "explanation": "Le compilateur rapporte que `==` ne peut pas s'appliquer à deux opérandes de type `T` car `T` n'est pas contraint à `Equatable`. Il faut écrire `struct Pair<T: Equatable>` (ou restreindre l'extension/méthode avec `where T: Equatable`).",
      "source": "Programming 2 (Swift) Final Exam (Summer 2025), Q5.2-3 & (Summer 2024), Q4.2-3",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Conception orientée protocoles",
      "question": "Un `Master` doit être à la fois un `Designer` (avec implémentation par défaut surchargeable de `design()`) et un `Assembler` (avec `prepare()` par défaut et `build()` obligatoire), sans pouvoir instancier `Designer` ni `Assembler`. Comment modéliser cela en Swift ?",
      "options": [
        "`Designer` et `Assembler` sont des `protocol` (avec `extension` pour les implémentations par défaut) ; `Master` est une `class` ou `struct` conformant à `Designer, Assembler` et redéfinissant `design()`",
        "`Designer` et `Assembler` sont deux `class` mères et `Master` hérite des deux (`class Master: Designer, Assembler`)",
        "`Designer` est un `enum` et `Assembler` une `struct`",
        "Uniquement avec des closures globales sans protocoles"
      ],
      "answer": 0,
      "explanation": "Swift interdit l'héritage multiple de classes. Utiliser deux `protocol` avec `extension` permet l'implémentation par défaut, empêche l'instanciation directe et autorise `Master` à adopter les deux protocoles.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2025), Q3.1-2",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Dictionnaires et types inférés",
      "question": "Dans la fonction `yearOfPublication(for book: String) -> Int?` avec `let novels = [\"In Evil Hour\": 1962, ...]`, quel est le type exact inféré par Swift pour `novels` ?",
      "code": "let novels = [\n    \"In Evil Hour\": 1962,\n    \"One Hundred Years of Solitude\": 1967\n]",
      "answer": [
        "[String: Int]",
        "[String:Int]",
        "Dictionary<String, Int>"
      ],
      "explanation": "Les clés étant des `String` et les valeurs des `Int`, le type inféré du dictionnaire est `[String: Int]` (ou `Dictionary<String, Int>`).",
      "source": "Programming 2 (Swift) Final Exam (Summer 2024), Q3(a)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Optionnels et déballage forcé",
      "question": "Quel problème provoque le code ci-dessous lors de son exécution, et comment le corriger proprement ?",
      "code": "let unrelatedBook = \"Pride and Prejudice\"\nprint(\"Gabriel García Márquez wrote \\(unrelatedBook) in \\(yearOfPublication(for: unrelatedBook)!)\")",
      "options": [
        "Crash à l'exécution (force-unwrap `!` sur `nil` car la clé est absente) ; utiliser `if let` ou `guard let` (ou `??`)",
        "Erreur de compilation car `unrelatedBook` est une constante `let`",
        "Affiche simplement `nil` dans la console sans erreur",
        "Boucle infinie lors de la recherche dans le dictionnaire"
      ],
      "answer": 0,
      "explanation": "`novels[\"Pride and Prejudice\"]` retourne `nil`. L'opérateur `!` provoque une erreur fatale à l'exécution. Il faut utiliser un déballage sécurisé (`if let year = yearOfPublication(for: unrelatedBook) { ... }`).",
      "source": "Programming 2 (Swift) Final Exam (Summer 2024), Q3(b)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Fonctions, tuples et paramètres inout",
      "question": "Comment écrire en Swift (1) une fonction `swap` retournant un tuple échangé sans variable temporaire, et (2) une fonction `swap` modifiant les deux variables de l'appelant sans rien retourner ?",
      "options": [
        "(1) `func swap(_ a: Int, _ b: Int) -> (Int, Int) { return (b, a) }` et (2) `func swap(_ a: inout Int, _ b: inout Int) { (a, b) = (b, a) }`",
        "(1) `func swap(a: Int, b: Int) -> [Int]` et (2) `func swap(var a: Int, var b: Int)`",
        "(1) `func swap(_ a: Int, _ b: Int) -> (Int, Int) { return (a, b) }` et (2) `func swap(_ a: Int, _ b: Int)`",
        "En Swift, une fonction ne peut jamais modifier les variables passées en argument"
      ],
      "answer": 0,
      "explanation": "En (1), on retourne directement le tuple `(b, a)`. En (2), le mot-clé `inout` permet de passer les variables par référence/copie-réécriture afin que l'échange soit visible chez l'appelant.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2024), Q4 & Q5",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Closures et gestion d'erreurs",
      "question": "Dans `func dataTask(with: URL, completionHandler: (Data?, URLResponse?, Error?) -> Void) -> URLSessionDataTask`, de quelle catégorie de type relève `completionHandler` et comment modélise-t-on les erreurs en Swift ?",
      "options": [
        "Type référence (fonction/closure) ; erreurs modélisées par des types conformant au protocole `Error`, lancées avec `throw` et traitées via `do { try ... } catch`",
        "Type valeur (struct) ; erreurs modélisées uniquement par des chaînes `String`",
        "Type référence ; erreurs traitées avec `if err != nil` sans `try` ni `catch`",
        "Type primitif ; erreurs modélisées par `NSError` uniquement sans protocole"
      ],
      "answer": 0,
      "explanation": "Les fonctions et closures sont des types référence en Swift. Les erreurs doivent conformer au protocole `Error` (souvent un `enum`) et les fonctions susceptibles d'échouer sont marquées `throws` et appelées avec `try` dans un bloc `do-catch`.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2024), Q3 (Error Handling) 1°-2°",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Gestion d'erreurs et optionnels (URLSession)",
      "question": "Que manque-t-il dans ce fragment pour qu'il compile correctement et attrape les erreurs de `JSONSerialization.jsonObject(with:options:)` ?",
      "code": "let task = urlSession.dataTask(with: url) { (data, response, error) in\n    let airportData = JSONSerialization.jsonObject(with: data, options: .mutableContainers)\n    print(airportData)\n}",
      "options": [
        "Déballer `data` (qui est `Data?`, ex. `if let data = data`) et placer `try JSONSerialization.jsonObject(...)` dans un bloc `do { ... } catch { print(\"Error!\") }`",
        "Ajouter `async` devant `JSONSerialization` uniquement",
        "Remplacer `let airportData` par `var airportData`",
        "Ajouter `!` après `jsonObject(...)` sans `try` ni `do-catch`"
      ],
      "answer": 0,
      "explanation": "Deux problèmes : `data` est optionnel (`Data?`) alors que `jsonObject(with:)` attend `Data`, et `jsonObject` est `throws`, donc il faut `do { ... try ... } catch { ... }`.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2024), Q3 (Error Handling) 3°",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "tf",
      "unit": "Sémantique valeur vs référence (tableaux `let` de classes)",
      "question": "Avec `class Team { let country: String; var points = 0; ... }` et `let finalists = [Team(country: \"Colombia\"), Team(country: \"Spain\")]`, l'instruction `finalists[0].points += 3` compile et s'exécute sans erreur.",
      "code": "class Team {\n    let country: String\n    var points = 0\n    init(country: String) { self.country = country }\n}\nlet finalists = [Team(country: \"Colombia\"), Team(country: \"Spain\")]",
      "answer": true,
      "explanation": "Vrai : `Team` est une `class` (type référence) et `points` est `var`. Même si le tableau `finalists` est déclaré avec `let`, modifier une propriété `var` de l'instance référencée à l'indice 0 est autorisé.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2024), Q4(a)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Sémantique valeur vs référence (tableaux `let` de classes)",
      "question": "Avec `let finalists = [Team(country: \"Colombia\"), Team(country: \"Spain\")]`, l'instruction `finalists[1] = Team(country: \"Germany\")` compile sans erreur.",
      "code": "class Team { let country: String; var points = 0; init(country: String) { self.country = country } }\nlet finalists = [Team(country: \"Colombia\"), Team(country: \"Spain\")]\nfinalists[1] = Team(country: \"Germany\")",
      "answer": false,
      "explanation": "Faux : `Array` est un type valeur (`struct`) et `finalists` est une constante `let`. On ne peut pas réassigner un élément du tableau (`Cannot assign through subscript: 'finalists' is a 'let' constant`).",
      "source": "Programming 2 (Swift) Final Exam (Summer 2024), Q4(b)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Sémantique valeur vs référence (tableaux `let` de classes)",
      "question": "Avec `let finalists = [Team(country: \"Colombia\"), Team(country: \"Spain\")]`, l'instruction `finalists.append(Team(country: \"France\"))` compile sans erreur.",
      "code": "class Team { let country: String; var points = 0; init(country: String) { self.country = country } }\nlet finalists = [Team(country: \"Colombia\"), Team(country: \"Spain\")]\nfinalists.append(Team(country: \"France\"))",
      "answer": false,
      "explanation": "Faux : `finalists` étant une constante `let` de type `Array` (type valeur), toute méthode mutante comme `append(_:)` est interdite à la compilation.",
      "source": "Programming 2 (Swift) Final Exam (Summer 2024), Q4(c)",
      "isGenerated": false,
      "difficulty": 1
    }
  ]
};

/* ==========================================================================
   BinfoLingo — Semestre 4 Question Bank (Authentic Exams + Theme Supplements)
   ========================================================================== */
window.BinfoData.questions.s4 = {
  "datascience": [
    {
      "type": "mcq",
      "unit": "Introduction & Data Types",
      "question": "What is the key difference between Structured Data and Unstructured Data?",
      "options": [
        "Structured data is organized in rows/columns (SQL, Excel); unstructured data has no fixed format (text, images, videos)",
        "Structured data can only store images; unstructured data only stores integers",
        "Structured data is always larger than 1 TB",
        "Unstructured data cannot be processed by computers"
      ],
      "answer": 0,
      "explanation": "Les données structurées suivent un schéma tabulaire (lignes/colonnes), tandis que les données non structurées (texte, images, vidéos) n’ont pas de format fixe.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Introduction & Data Types",
      "question": "What is the difference between Qualitative and Quantitative data?",
      "options": [
        "Qualitative data is categorical (e.g., color, gender); Quantitative data is numeric (e.g., height, income)",
        "Qualitative data is always continuous; Quantitative data is always text",
        "Qualitative data is used only in clustering; Quantitative data only in SQL",
        "There is no difference"
      ],
      "answer": 0,
      "explanation": "Les données qualitatives sont catégorielles (couleur, genre), tandis que les données quantitatives sont numériques (taille, revenu).",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Data Preprocessing",
      "question": "What is the difference between Normalization and Standardization?",
      "options": [
        "Normalization scales data to [0, 1] via (x - min)/(max - min); Standardization transforms data to mean 0 and std 1 via (x - μ)/σ",
        "Normalization sets mean to 0; Standardization scales data to [0, 1]",
        "Normalization removes missing values; Standardization removes duplicates",
        "They are identical mathematical operations"
      ],
      "answer": 0,
      "explanation": "La normalisation ramène les valeurs dans [0,1] (min-max), tandis que la standardisation centre et réduit les données (moyenne 0, écart-type 1).",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Data Preprocessing",
      "question": "What is the difference between Stemming and Lemmatization in text preprocessing?",
      "options": [
        "Stemming cuts words to a root form (can produce non-dictionary words like \"studi\"); Lemmatization uses grammar to return the base dictionary word (\"study\")",
        "Stemming translates text to English; Lemmatization encrypts text",
        "Lemmatization is faster and ignores grammar",
        "Stemming only works on numbers"
      ],
      "answer": 0,
      "explanation": "Le stemming tronque les mots vers une racine parfois absente du dictionnaire, alors que la lemmatisation utilise la grammaire pour retrouver la forme canonique.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Data Preprocessing",
      "question": "In the Porter Stemmer pattern `C(VC)^m V`, what does `m` represent?",
      "options": [
        "The \"measure\" of the word: the number of vowel-consonant (VC) repetitions governing suffix-stripping rules",
        "The maximum length of a sentence",
        "The number of missing values in a column",
        "The mean of the dataset"
      ],
      "answer": 0,
      "explanation": "Dans l’algorithme de Porter, tout mot s’écrit [C](VC)^m[V] où m est la mesure contrôlant le retrait des suffixes.",
      "source": "Data Science Exam (image.jpg, p.2)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "multi",
      "unit": "Data Preprocessing",
      "question": "Which methods are commonly used to detect outliers in a dataset?",
      "options": [
        "Boxplots (boîtes à moustaches)",
        "Z-score (|z| > 3)",
        "IQR rule (x < Q1 - 1.5·IQR or x > Q3 + 1.5·IQR)",
        "One-Hot Encoding"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Les valeurs aberrantes se détectent via boxplots, Z-score (> 3) ou règle de l’IQR (1,5×IQR). Le One-Hot Encoding sert à encoder des variables catégorielles.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Data Preprocessing",
      "question": "Suppose a missing diagnosis in PATIENT (~16 rows) and another missing value in CANCER (~10^6 rows). Should you train a predictive model to impute the missing value in each?",
      "options": [
        "No for PATIENT (~16 rows is too small and risks overfitting); Yes for CANCER (~10^6 rows provides sufficient statistical volume)",
        "Yes for PATIENT; No for CANCER",
        "Yes for both datasets",
        "No for both datasets"
      ],
      "answer": 0,
      "explanation": "Non pour PATIENT (~16 lignes : jeu trop petit pour un modèle fiable), oui pour CANCER (~10^6 lignes : volume statistique suffisant pour l’imputation prédictive).",
      "source": "Data Science Exam (image1.jpg, p.5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Data Integration",
      "question": "What are potential problems when fusing several data sources into one Data Warehouse?",
      "options": [
        "Schema/semantic heterogeneity (different attribute names, units, or encodings)",
        "Entity resolution & duplicate/conflicting records across sources",
        "Different temporal granularities or missing values",
        "Guaranteed 100% accuracy without cleaning"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "La fusion de sources pose des problèmes d’hétérogénéité de schémas/unités, de résolution d’entités (doublons), de valeurs contradictoires et de granularités.",
      "source": "Data Science Exam (image1.jpg, p.5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "EDA & Visualization",
      "question": "What is the \"5-numbers summary\" of a distribution?",
      "options": [
        "Minimum, First Quartile (Q1), Median (Q2), Third Quartile (Q3), and Maximum",
        "Mean, Mode, Variance, Skewness, Kurtosis",
        "TP, FP, TN, FN, Accuracy",
        "Support, Confidence, Lift, Leverage, Conviction"
      ],
      "answer": 0,
      "explanation": "Le résumé en 5 nombres décrit une distribution par : minimum, Q1, médiane (Q2), Q3 et maximum (base du boxplot).",
      "source": "Data Science Exam (image.jpg, p.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "EDA & Visualization",
      "question": "What does a Lie Factor > 1 or < 1 indicate in Data Visualization?",
      "options": [
        "Misleading visuals where the visual effect size distorts the actual data effect size",
        "A perfectly proportional chart",
        "That the dataset contains no outliers",
        "That PCA has converged"
      ],
      "answer": 0,
      "explanation": "Lie Factor = Visual effect size / Actual data effect size. S’il diffère de 1, la représentation visuelle déforme les données réelles.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "EDA & Visualization",
      "question": "What is a \"Chernoff Face\" in Data Visualization?",
      "options": [
        "A multivariate visualization technique mapping numerical attributes to facial features (eyes, mouth, nose, face shape)",
        "A face-recognition deep neural network",
        "A histogram with 2 bins",
        "An anonymization algorithm for photos"
      ],
      "answer": 0,
      "explanation": "Les visages de Chernoff représentent des données multivariées en associant chaque variable à un trait du visage humain pour faciliter la comparaison visuelle.",
      "source": "Data Science Exam (image.jpg, p.2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Sampling & Statistics",
      "question": "What is \"Stratified Sampling\"?",
      "options": [
        "Dividing the population into homogeneous subgroups (strata) and drawing random samples from each stratum to ensure representativeness",
        "Selecting only the first 10 rows of a CSV file",
        "Removing all categorical columns before modeling",
        "Sampling with replacement until every row is duplicated"
      ],
      "answer": 0,
      "explanation": "L’échantillonnage stratifié divise la population en strates homogènes puis tire un échantillon aléatoire dans chaque strate pour préserver leur représentativité.",
      "source": "Data Science Exam (image.jpg, p.2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Sampling & Statistics",
      "question": "What does the Central Limit Theorem state?",
      "options": [
        "The sampling distribution of the mean of a large number of independent samples is approximately normal, regardless of the population’s distribution",
        "Every dataset follows a uniform distribution when normalized",
        "Correlation always implies causation when n > 30",
        "The median is always equal to the mean"
      ],
      "answer": 0,
      "explanation": "Le théorème central limite établit que la distribution des moyennes d’échantillons indépendants tend vers une loi normale lorsque n est grand.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Sampling & Statistics",
      "question": "What is a Confounding Variable?",
      "options": [
        "A hidden variable affecting both the independent and dependent variables, potentially distorting the observed relationship",
        "A binary 0/1 variable created by One-Hot Encoding",
        "A variable with zero variance",
        "The target label in supervised learning"
      ],
      "answer": 0,
      "explanation": "Une variable confondante influence à la fois la variable explicative et la variable cible, faussant l’interprétation causale.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "match",
      "unit": "Similarity & Distance",
      "question": "Match each distance/similarity measure with its use case:",
      "pairs": [
        [
          "Euclidean distance (Minkowski k=2)",
          "Straight-line geometric distance between numeric vectors"
        ],
        [
          "Manhattan distance (k=1)",
          "Grid-like sum of absolute differences"
        ],
        [
          "Hamming distance",
          "Number of mismatches between categorical or binary attributes"
        ]
      ],
      "explanation": "Distances courantes : Euclidienne (k=2), Manhattan (grille) et Hamming (désaccords catégoriels).",
      "source": "Data_Science_Exam_Questions_Answers.pdf & image.jpg (p.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Privacy & GDPR",
      "question": "How does k-Anonymity protect privacy in a dataset?",
      "options": [
        "It ensures each record is indistinguishable from at least (k − 1) others based on quasi-identifiers, preventing re-identification",
        "It encrypts the database with a k-bit RSA key",
        "It deletes all rows where age > k",
        "It replaces every table with a histogram"
      ],
      "answer": 0,
      "explanation": "La k-anonymité garantit que chaque individu est indiscernable d’au moins k−1 autres selon les quasi-identifiants, empêchant la ré-identification.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "match",
      "unit": "Privacy & GDPR",
      "question": "In `PATIENT(ID, Gender, Age, Temp, Diagnosis)` for k-anonymity and l-diversity, classify each attribute:",
      "pairs": [
        [
          "ID",
          "Direct identifier (must be removed/suppressed)"
        ],
        [
          "Gender, Age, Temp",
          "Quasi-identifiers (generalized for k-anonymity)"
        ],
        [
          "Diagnosis",
          "Sensitive attribute (not generalized, constrained by l-diversity)"
        ]
      ],
      "explanation": "ID est un identifiant direct (supprimé) ; Gender, Age et Temp sont des quasi-identifiants (généralisés) ; Diagnosis est l’attribut sensible (l-diversité).",
      "source": "Data Science Exam (image3.jpg, p.3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Privacy & GDPR",
      "question": "In the PATIENT table generalized with Samarati’s approach (`Age -> *`, `Temp -> {[37.0,39.0[, [39.0,41.0]}`), what are the resulting k and l values?",
      "options": [
        "k = 2 and l = 2",
        "k = 1 and l = 4",
        "k = 16 and l = 1",
        "k = 0 and l = 0"
      ],
      "answer": 0,
      "explanation": "Avec la généralisation minimale à 4 classes d’équivalence, la plus petite classe a une taille k=2 et contient au moins l=2 diagnostics distincts.",
      "source": "Data Science Exam (image3.jpg, p.3)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Association Rules",
      "question": "In Market Basket Analysis, how are Support(A) and Confidence(X => Y) defined?",
      "options": [
        "Support(A) = Transactions with A / Total transactions; Confidence(X => Y) = Support(X, Y) / Support(X)",
        "Support(A) = Support(X, Y) / Support(X); Confidence = TP / (TP + FP)",
        "Support(A) = 1 - P(A); Confidence = Variance(X)",
        "Support and Confidence are always equal"
      ],
      "answer": 0,
      "explanation": "Le support mesure la fréquence d’apparition d’un itemset ; la confiance mesure la probabilité conditionnelle d’observer Y sachant X.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Association Rules",
      "question": "Suppose a confidence of 0.9 for `(Temp=37.8) => (Fever=yes)` on 1000 patients. Can we conclude that the confidence of `(Fever=yes) => (Temp=37.8)` is also 0.9?",
      "answer": false,
      "explanation": "Faux : la confiance est asymétrique : conf(A=>B) = sup(A,B)/sup(A) alors que conf(B=>A) = sup(A,B)/sup(B). Or sup(Temp=37.8) != sup(Fever=yes) en général.",
      "source": "Data Science Exam (image1.jpg, p.5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Association Rules",
      "question": "On the 10 LUXSTORE transactions with `min_sup = 0.4`, `{B, E}` appears 5 times, `B` appears 6 times, and `E` appears 6 times. Why is `L3` empty even though `L2 = {{B,E}, {B,L}, {B,O}, {S,T}}`?",
      "options": [
        "Because candidate 3-itemsets (like {B,E,L}, {B,E,O}, {B,L,O}) only have support 0.3 < min_sup (0.4)",
        "Because Apriori stops after L2 by definition",
        "Because confidence is below 0.1",
        "Because L1 was empty"
      ],
      "answer": 0,
      "explanation": "Avec min_sup=0,4 (compte >= 4), aucun triplet candidat ne atteint 4 transactions (EL, EO, LO ont support 0,3), donc L3 est vide.",
      "source": "Data Science Exam (image2.jpg, p.4)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "match",
      "unit": "Model Evaluation",
      "question": "Match each classification evaluation metric with its formula or meaning:",
      "pairs": [
        [
          "Precision",
          "TP / (TP + FP)"
        ],
        [
          "Recall",
          "TP / (TP + FN)"
        ],
        [
          "F1-Score",
          "Harmonic mean of Precision and Recall"
        ],
        [
          "AUC",
          "Area Under the ROC Curve (higher = better)"
        ]
      ],
      "explanation": "Précision = VP/(VP+FP), Rappel = VP/(VP+FN), F1 = moyenne harmonique, et AUC = aire sous la courbe ROC.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Machine Learning",
      "question": "In Decision Trees, what are Entropy and Information Gain?",
      "options": [
        "Entropy measures impurity/randomness of data; Information Gain is the reduction in entropy after splitting on an attribute",
        "Entropy is the depth of the tree; Information Gain is the number of leaves",
        "Entropy measures training speed; Information Gain measures RAM usage",
        "Both are clustering distance metrics"
      ],
      "answer": 0,
      "explanation": "L’entropie mesure l’impureté d’un nœud, et le gain d’information mesure la diminution d’entropie obtenue après découpage sur un attribut.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Machine Learning",
      "question": "How is the optimal number of clusters `K` typically chosen in K-Means?",
      "options": [
        "Using the Elbow Method: plot inertia (within-cluster cost) vs. K and pick the elbow point",
        "Always setting K = number of rows",
        "Using a confusion matrix",
        "Setting K equal to the Pearson correlation"
      ],
      "answer": 0,
      "explanation": "La méthode du coude (Elbow Method) trace l’inertie en fonction de K et retient le point d’inflexion.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Machine Learning",
      "question": "What is the purpose of PCA (Principal Component Analysis)?",
      "options": [
        "Dimensionality reduction: transforms correlated variables into fewer uncorrelated components while preserving most variance",
        "Adding more dummy variables to increase dimensions",
        "Encrypting sensitive attributes for k-anonymity",
        "Finding frequent itemsets in market baskets"
      ],
      "answer": 0,
      "explanation": "L’ACP (PCA) projette des variables corrélées vers moins de composantes décorrélées tout en conservant un maximum de variance.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Machine Learning",
      "question": "What does the Bias-Variance Tradeoff balance?",
      "options": [
        "Bias (error from overly simple assumptions / underfitting) vs. Variance (sensitivity to noise / overfitting)",
        "Precision vs. Support",
        "SQL vs. NoSQL latency",
        "Structured vs. Unstructured storage"
      ],
      "answer": 0,
      "explanation": "Le compromis biais-variance équilibre le biais (sous-apprentissage) et la variance (surapprentissage) pour optimiser la généralisation.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "match",
      "unit": "Machine Learning",
      "question": "Match each Machine Learning paradigm with its description:",
      "pairs": [
        [
          "Supervised Learning",
          "Learning from labeled data (e.g., spam detection, classification)"
        ],
        [
          "Unsupervised Learning",
          "Finding hidden patterns in unlabeled data (e.g., clustering)"
        ],
        [
          "Semi-Supervised Learning",
          "Training with a mix of labeled and unlabeled data"
        ],
        [
          "Reinforcement Learning",
          "Agent learns via environment interactions and rewards/penalties"
        ]
      ],
      "explanation": "Les 4 grands paradigmes d’apprentissage automatique vus en cours.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Statistics",
      "question": "What is Multicollinearity in regression models?",
      "options": [
        "When two or more independent variables are highly correlated, causing instability in regression coefficients",
        "When the target variable has missing values",
        "When the dataset has multiple colors in a scatter plot",
        "When p-value < 0.05"
      ],
      "answer": 0,
      "explanation": "La multicolinéarité survient lorsque plusieurs variables explicatives sont fortement corrélées entre elles, perturbant les coefficients de régression.",
      "source": "Data_Science_Exam_Questions_Answers.pdf",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "software_testing": [
    {
      "type": "mcq",
      "unit": "Combinatorial Testing",
      "question": "To avoid exhaustive testing, we apply category-partition testing to test a Boolean formula taking 5 binary variables as inputs:",
      "options": [
        "We get a drastic decrease of the amount of tests to apply (between 0-25% of the total number of test cases).",
        "This doesn’t change the number of tests.",
        "We get a reasonable decrease of the amount of tests to apply (25 and 75% of the total number of test cases)."
      ],
      "answer": 1,
      "explanation": "Chaque variable binaire n'a que 2 valeurs (vrai/faux) déjà atomiques : le partitionnement en catégories ne réduit pas le nombre de combinaisons.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Combinatorial Testing",
      "question": "To avoid exhaustive testing, we apply pair-wise testing to test a system taking 4 input variables with respectively 2, 4, 3 and 4 values:",
      "options": [
        "We need less than 12 test cases.",
        "We need exactly 12 test cases",
        "We need exactly 16 testcases",
        "We need exactly 24 test cases",
        "We need more than 24 test cases.",
        "None of these proposals is correct"
      ],
      "answer": 2,
      "explanation": "Les deux plus grands domaines ont 4 valeurs chacun, donc au minimum 4×4 = 16 tests sont nécessaires, et un tableau orthogonal OA(16,4) couvre toutes les paires de (4,4,3,2) en exactement 16 tests.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Fault Localization",
      "question": "To apply Multiple Clue on a system with 6 modules, the numbers of additional columns to be added to the coverage matrix is:",
      "options": [
        "6",
        "15",
        "21",
        "36.",
        "None of these numbers"
      ],
      "answer": 1,
      "explanation": "Multiple Clue ajoute une colonne de distinction par paire de modules distincts : C(6,2) = 6×5/2 = 15 colonnes.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Fault Localization",
      "question": "Which test is not selected by the Multiple-Clue algorithm, applied on the following matrix?",
      "code": "Test | M1 M2 M3 M4\nT1   |  1  0  1  1\nT2   |  0  1  1  0\nT3   |  1  0  0  1\nT4   |  1  0  0  0",
      "options": [
        "T1",
        "T2",
        "T3",
        "T4",
        "All tests are necessary"
      ],
      "answer": 2,
      "explanation": "T2 et T3 distinguent exactement les mêmes paires de modules (vecteurs complémentaires). T1 est requis pour (M2,M3) et T4 pour (M1,M4) ; avec priorité au premier ex æquo (T2), T3 n'est pas sélectionné.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "GUI Testing",
      "question": "When is the GUI usually tested?",
      "options": [
        "During unit testing.",
        "During integration testing.",
        "During system testing.",
        "During security testing.",
        "During performance testing."
      ],
      "answer": 2,
      "explanation": "L'interface graphique (GUI) est testée globalement lors des tests système, une fois les composants intégrés.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "GUI Testing",
      "question": "During GUI testing, we should test…",
      "options": [
        "if the navigation workflow through the GUI views is correct.",
        "if the visual elements of the page are correctly displayed.",
        "if there are any missing elements in the visual interface.",
        "if the GUI can be displayed in different devices and platforms.",
        "All other answers are correct."
      ],
      "answer": 4,
      "explanation": "Les tests GUI vérifient la navigation, l'affichage correct des éléments, l'absence d'éléments manquants et la compatibilité multi-appareils/plateformes.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Acceptance Testing",
      "question": "In the test pyramid, which are the layers covered by acceptance testing?",
      "options": [
        "Unit layer and integration layer",
        "Integration layer and end-to-end layer",
        "Unit layer and end-to-end layer",
        "Integration layer",
        "End-to-end layer",
        "Unit layer"
      ],
      "answer": 4,
      "explanation": "Les tests d'acceptation se situent au sommet de la pyramide des tests (couche bout-en-bout / end-to-end).",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Acceptance Testing",
      "question": "An acceptance test is said to be adaptive when...",
      "options": [
        "It depends on the output of the previous test to be executed",
        "It can fix itself in case the application evolved",
        "It allows some flexibility in its input.",
        "There is no assertion in the test"
      ],
      "answer": 1,
      "explanation": "Un test d'acceptation adaptatif (self-healing) s'ajuste automatiquement lorsque l'application évolue.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Acceptance Testing",
      "question": "What is the role of the acceptance criteria in the three-layer representation of an acceptance test?",
      "options": [
        "Specify how to interact with the system under test",
        "Contain the underlying implementation of the test",
        "Categorize the data and define how to consume them",
        "Define the standards or requirement the system under test must meet"
      ],
      "answer": 3,
      "explanation": "Dans l'architecture en 3 couches, les critères d'acceptation définissent les exigences et standards métier auxquels le système doit satisfaire.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Unit Testing",
      "question": "It is a good practice to write unit tests that are not isolated:",
      "options": [
        "yes",
        "no"
      ],
      "answer": 1,
      "explanation": "Non : les tests unitaires doivent être isolés (indépendants les uns des autres et des dépendances externes via mocks/stubs).",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Unit Testing",
      "question": "JUnit framework does not support setup methods:",
      "options": [
        "yes",
        "no"
      ],
      "answer": 1,
      "explanation": "Non : JUnit supporte les méthodes de configuration via @BeforeEach et @BeforeAll (ou @Before/@BeforeClass en JUnit 4).",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Unit Testing",
      "question": "@ParameterizedTest annotation is used to write nested tests in JUnit:",
      "options": [
        "yes",
        "no"
      ],
      "answer": 1,
      "explanation": "Non : @ParameterizedTest sert aux tests paramétrés ; c'est @Nested qui permet d'écrire des tests imbriqués en JUnit 5.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Fundamentals",
      "question": "Which of the following provides the BEST description of a test case?",
      "options": [
        "A document specifying a sequence of actions for the execution of a test. Also known as test script or manual test script",
        "A set of input values and expected results, with execution preconditions and execution postconditions, developed for a particular test condition",
        "An attribute of a system specified by requirements documentation (for example reliability, usability or design constraints) that is executed in a test",
        "An item or event of a system that could be verified by one or more test conditions, e.g., a function, transaction, feature, quality attribute, or structural element"
      ],
      "answer": 1,
      "explanation": "Selon l'ISTQB, un cas de test regroupe valeurs d'entrée, résultats attendus, préconditions et postconditions d'exécution pour une condition de test.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Fundamentals",
      "question": "Which of the following is a major objective of testing?",
      "options": [
        "To prevent defects",
        "To validate the project plan works as required",
        "To gain confidence in the development team",
        "To make release decisions for the system under test"
      ],
      "answer": 0,
      "explanation": "Prévenir les défauts (en évaluant exigences, conception et code) est un objectif majeur de l'ISTQB ; les tests informent la décision de mise en production mais ne la prennent pas.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Fundamentals",
      "question": "Which of the following is a defect rather than a root cause (in a fitness tracker)?",
      "options": [
        "Because he was unfamiliar with the domain of fitness training, the author of the requirements wrongly assumed that users wanted heartbeat in beats per hour",
        "The tester of the smartphone interface had not been trained in state transition testing, so missed a major defect",
        "An incorrect configuration variable included for the GPS function could cause location problems during daylight saving times",
        "Because she had never worked on wearable devices before, the designer of the user interface misunderstood the effects of reflected sunlight"
      ],
      "answer": 2,
      "explanation": "Une variable de configuration incorrecte dans la fonction GPS est un défaut présent dans le produit ; les autres propositions sont des causes racines humaines.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Process",
      "question": "Given test activities (a. Test design, b. Test implementation, c. Test execution, d. Test completion) and tasks (1. Entering change requests for open defect reports, 2. Identifying test data to support the test cases, 3. Prioritizing test procedures and creating test data, 4. Analyzing discrepancies to determine their cause), which BEST matches them?",
      "options": [
        "a-2, b-3, c-4, d-1",
        "a-2, b-1, c-3, d-4",
        "a-3, b-2, c-4, d-1",
        "a-3, b-2, c-1, d-4"
      ],
      "answer": 0,
      "explanation": "Conception (a)->identifier les données (2) ; Implémentation (b)->créer les données et prioriser les procédures (3) ; Exécution (c)->analyser les écarts (4) ; Clôture (d)->demandes de changement pour défauts ouverts (1).",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Lifecycle",
      "question": "Statements: 1. Each development activity should have a corresponding testing activity; 2. Reviewing should start as soon as final versions of documents become available; 3. The design and implementation of tests should start during the corresponding development activity; 4. Testing activities should start in the early stages of the SDLC. Which correctly shows true and false?",
      "options": [
        "True – 1, 2; False – 3, 4",
        "True – 2, 3; False – 1, 2",
        "True – 1, 2, 4; False – 3",
        "True – 1, 4; False – 2, 3"
      ],
      "answer": 3,
      "explanation": "1 et 4 sont vrais. 2 est faux (les revues commencent dès les brouillons) et 3 est faux (seules l'analyse et la conception commencent pendant le développement, pas l'implémentation complète).",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Types",
      "question": "Which of the following statements about test types and test levels is CORRECT?",
      "options": [
        "Functional and non-functional testing can be performed at system and acceptance test levels, while white-box testing is restricted to component and integration testing",
        "Functional testing can be performed at any test level, while white-box testing is restricted to component testing",
        "It is possible to perform functional, non-functional and white-box testing at any test level",
        "Functional and non-functional testing can be performed at any test level, while white-box testing is restricted to component and integration testing"
      ],
      "answer": 2,
      "explanation": "Selon l'ISTQB, les tests fonctionnels, non fonctionnels et boîte blanche peuvent être pratiqués à tous les niveaux de test.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Types",
      "question": "Which of the following statements BEST compares the purposes of confirmation testing and regression testing?",
      "options": [
        "The purpose of regression testing is to ensure that all previously run tests still work correctly, while the purpose of confirmation testing is to ensure that any fixes made to one part of the system have not adversely affected other parts",
        "The purpose of confirmation testing is to check that a previously found defect has been fixed, while the purpose of regression testing is to ensure that no other parts of the system have been adversely affected by the fix",
        "The purpose of regression testing is to ensure that any changes to one part of the system have not caused another part to fail, while the purpose of confirmation testing is to check that all previously run tests still provide the same results as before",
        "The purpose of confirmation testing is to confirm that changes to the system were made successfully, while the purpose of regression testing is to run tests that previously failed to ensure that they now work correctly"
      ],
      "answer": 1,
      "explanation": "Le test de confirmation vérifie la correction d'un défaut donné ; le test de régression vérifie qu'aucune autre partie du système n'a été dégradée.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Static Testing",
      "question": "Which of the following sequences BEST shows the main activities of the work product review process?",
      "options": [
        "Initiate review – Reviewer selection – Individual review – Issue communication and analysis – Rework",
        "Planning & preparation – Overview meeting – Individual review – Fix– Report",
        "Preparation – Issue Detection – Issue communication and analysis – Rework – Report",
        "Plan – Initiate review – Individual review – Issue communication and analysis – Fix defects & report"
      ],
      "answer": 3,
      "explanation": "Le processus de revue ISTQB comprend 5 activités principales : Planifier, Initier la revue, Revue individuelle, Communication/analyse des anomalies, Corriger et rapporter.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Techniques",
      "question": "Which of the following provides the BEST description of exploratory testing?",
      "options": [
        "A testing practice in which an in-depth investigation of the background of the test object is used to identify potential weaknesses that are examined by test cases",
        "An informal test design technique where the tester actively controls the design of the tests as those tests are performed and uses information gained while testing to design new and better tests",
        "An approach to test design in which test activities are planned as uninterrupted sessions of test analysis and design, often used in conjunction with checklist-based testing",
        "Testing based on the tester's experience, knowledge and intuition"
      ],
      "answer": 1,
      "explanation": "Dans le test exploratoire, le testeur conçoit et exécute dynamiquement ses tests en exploitant les informations apprises en cours d'exécution.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Techniques",
      "question": "Match descriptions (1. Coverage based on selected structure, 2. Processing within test object checked, 3. Tests based on likely defects and distribution, 4. Deviations from requirements checked, 5. User stories as test basis) to Black-box, White-box, and Experience-based techniques:",
      "options": [
        "Black – 4, 5 White – 1, 2 Experience – 3",
        "Black – 3 White – 1, 2 Experience – 4, 5",
        "Black – 4 White – 1, 2 Experience – 3, 5",
        "Black – 1, 3, 5 White – 2 Experience – 4"
      ],
      "answer": 0,
      "explanation": "Boîte noire : exigences et user stories (4, 5) ; Boîte blanche : structure et traitements internes (1, 2) ; Basé sur l'expérience : défauts probables (3).",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Techniques",
      "question": "A daily radiation recorder produces a sunshine score from hours (below 3, 3 to 6, above 6) and intensity (v. low, low, medium, high). Given T1(1.5, v. low), T2(7.0, medium), T3(0.5, v. low), what is the minimum number of additional test cases needed for full coverage of all valid INPUT equivalence partitions?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 1,
      "explanation": "Partitions non couvertes : '3 to 6' pour les heures (1) et 'low', 'high' pour l'intensité (2). Comme chaque test couvre une partition de chaque entrée, il faut au minimum max(1, 2) = 2 tests supplémentaires.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Techniques",
      "question": "Which of the following BEST describes the concept behind error guessing?",
      "options": [
        "Error guessing requires you to imagine you are the user of the test object and guess mistakes the user could make interacting with it",
        "Error guessing involves using your personal experience of development and the mistakes you made as a developer",
        "Error guessing involves using your knowledge and experience of defects found in the past and typical mistakes made by developers",
        "Error guessing requires you to rapidly duplicate the development task to identify the sort of mistakes a developer might make"
      ],
      "answer": 2,
      "explanation": "L'estimation d'erreur (error guessing) s'appuie sur la connaissance des défauts passés et des erreurs typiques commises par les développeurs.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Management",
      "question": "Which of the following BEST explains a benefit of independent testing?",
      "options": [
        "The use of an independent test team allows project management to assign responsibility for the quality of the final deliverable to the test team, so ensuring everyone is aware that quality is the test team’s overall responsibility",
        "If a test team external to the organization can be afforded, then there are distinct benefits in terms of this external team not being so easily swayed by the delivery concerns of project management and the need to meet strict delivery deadlines",
        "An independent test team can work totally separately from the developers, need not be distracted with changing project requirements, and can restrict communication with the developers to defect reporting through the defect management system",
        "When specifications contain ambiguities and inconsistencies, assumptions are made on their interpretation, and an independent tester can be useful in questioning those assumptions and the interpretation made by the developer"
      ],
      "answer": 3,
      "explanation": "Un testeur indépendant apporte un regard neuf utile pour remettre en question les hypothèses implicites prises par les développeurs sur des spécifications ambiguës.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Management",
      "question": "Which of the following tasks is MOST LIKELY to be performed by the test manager?",
      "options": [
        "Write test summary reports based on the information gathered during testing",
        "Review tests developed by others",
        "Create the detailed test execution schedule",
        "Analyze, review, and assess requirements, specifications and models for testability"
      ],
      "answer": 0,
      "explanation": "La rédaction du rapport de synthèse de test incombe au Test Manager ; les trois autres tâches relèvent plutôt du testeur.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Risk Management",
      "question": "Which of the following BEST defines risk level?",
      "options": [
        "Risk level is calculated by adding together the probabilities of all problem situations and the financial harm that results from them",
        "Risk level is estimated by multiplying the likelihood of a threat to the system by the chance that threat will occur and lose money",
        "Risk level is determined by a combination of the probability of an undesirable event and the expected impact of that event",
        "Risk level is the sum of all potential hazards to a system multiplied by the sum of all potential losses from that system"
      ],
      "answer": 2,
      "explanation": "Le niveau de risque combine la probabilité (vraisemblance) d'un événement indésirable et son impact attendu.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "ISTQB Risk Management",
      "question": "Which of the following is MOST likely to be an example of a PRODUCT risk?",
      "options": [
        "The expected security features may not be supported by the system architecture",
        "The developers may not have time to fix all the defects found by the test team",
        "The test cases may not provide full coverage of the specified requirements",
        "The performance test environment may not be ready before the system is due for delivery"
      ],
      "answer": 0,
      "explanation": "L'incapacité de l'architecture à supporter les fonctions de sécurité affecte directement la qualité du produit (risque produit) ; les autres options sont des risques projet.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Tool Support",
      "question": "Which of the following is MOST likely to be used as a reason for using a pilot project to introduce a tool into an organization?",
      "options": [
        "The need to evaluate how the tool fits with existing processes and practices, and determining what would need to change",
        "The need to evaluate the test automation skills and training, mentoring and coaching needs of the testers who will use the tool",
        "The need to evaluate whether the tool provides the required functionality and does not duplicate existing test tools",
        "The need to evaluate the tool vendor in terms of the training and other support they provide"
      ],
      "answer": 0,
      "explanation": "Un projet pilote permet d'évaluer l'adéquation de l'outil aux processus et pratiques existants et d'identifier les adaptations nécessaires.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Combinatorial Testing",
      "question": "To avoid exhaustive testing, we apply category-partition testing to test a Boolean formula taking as inputs 8 integer variables:",
      "options": [
        "We get a drastic decrease of the amount of tests to apply (between 0-25% of the total number of test cases).",
        "This doesn’t change the number of tests.",
        "We get a reasonable decrease of the amount of tests to apply (25 -75% of the total number of test cases)."
      ],
      "answer": 0,
      "explanation": "Chaque variable entière a un domaine immense réduit à quelques partitions représentatives (ex. négatif, 0, positif), ce qui réduit drastiquement le nombre de tests (0-25 %).",
      "source": "Software_Testing_Retake_Exam_2021.pdf (2021)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Combinatorial Testing",
      "question": "To avoid exhaustive testing, we apply pair-wise testing to test a Boolean formula taking 5 binary variables as inputs:",
      "options": [
        "We need between 4 and 7 test cases.",
        "We need between 8 and 12 test cases",
        "We need between 13 and 16 testcases",
        "We need between 17 and 32 test cases."
      ],
      "answer": 0,
      "explanation": "Pour 5 variables binaires, un tableau couvrant toutes les paires nécessite exactement 6 cas de test (entre 4 et 7).",
      "source": "Software_Testing_Retake_Exam_2021.pdf (2021)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Fault Localization",
      "question": "To apply Multiple Clue on a system with 7 modules, the numbers of additional columns to be added to the coverage matrix is:",
      "options": [
        "7",
        "14",
        "21",
        "42",
        "None of these numbers"
      ],
      "answer": 2,
      "explanation": "Il faut une colonne supplémentaire par paire distincte de modules : C(7,2) = 7×6/2 = 21 colonnes.",
      "source": "Software_Testing_Retake_Exam_2021.pdf (2021)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Fault Localization",
      "question": "To apply Multiple Clue on a software system we have to assume (A: One error is found at a time by the tests -- B: the tests cover all the code -- C: every test executing a faulty statement finds the fault -- D: the tests enable to distinguish every pairs of basic blocks -- E: the software is limited to one complex function):",
      "options": [
        "A and B and C and D and E",
        "A and B and C and D and not(E)",
        "not(A) and B and C and D and not(E)",
        "A and Not(B) and C and not(D) and not(E).",
        "A and not(B) and C and D and not(E)",
        "not(A) and B and not(C) and D and not(E)",
        "none of these combinations"
      ],
      "answer": 1,
      "explanation": "Multiple Clue suppose un défaut unique à la fois (A), une couverture totale du code (B), un oracle parfait sans coïncidence (C), la distinction de chaque paire de blocs de base (D), et ne se limite pas à une seule fonction (non E).",
      "source": "Software_Testing_Retake_Exam_2021.pdf (2021)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Fault Localization",
      "question": "Applying spectrum-based fault localization, among the test cases that can be used, we have n failing test cases executing the exact same statements.",
      "options": [
        "The fault localization is improved when n increases",
        "The fault localization is not modified when n increases"
      ],
      "answer": 1,
      "explanation": "Répéter n tests en échec exécutant exactement les mêmes instructions ne crée aucun nouveau bloc de base dynamique et ne modifie pas la localisation de faute.",
      "source": "Software_Testing_Retake_Exam_2021.pdf (2021)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "ISTQB Lifecycle",
      "question": "Does the Waterfall model support the early testing principle?",
      "options": [],
      "answer": false,
      "explanation": "Faux : dans un modèle en cascade strict, les phases de test interviennent tardivement après le codage, contrairement au principe de test précoce (mieux supporté par le modèle en V ou l'Agile).",
      "source": "Exam preparation 2025.docx (2025)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Performance Testing",
      "question": "What is the key difference between Soak Testing and Spike Testing?",
      "options": [
        "Soak testing evaluates stability and memory leaks under sustained load over a long period; Spike testing evaluates behavior under sudden, short extreme bursts of load",
        "Soak testing tests sudden traffic spikes; Spike testing tests long-term endurance",
        "Soak testing is white-box unit testing; Spike testing is static code review",
        "Both test only the database schema normalization"
      ],
      "answer": 0,
      "explanation": "Le Soak testing teste l’endurance sous charge soutenue dans la durée (fuites mémoire), tandis que le Spike testing teste la réaction à des pics soudains et brefs de trafic.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ML & Differential Testing",
      "question": "What is Differential Testing (e.g., DeepXplore), and why is it useful?",
      "options": [
        "It compares outputs of multiple implementations/models of the same specification on identical inputs to detect discrepancies without needing a manual oracle",
        "It measures the difference in execution time between two CPUs",
        "It tests only the CSS differences across mobile viewports",
        "It deletes half of the test suite to speed up CI"
      ],
      "answer": 0,
      "explanation": "Le test différentiel compare les sorties de plusieurs implémentations sur une même entrée pour détecter des divergences sans oracle manuel (ex. DeepXplore sur plusieurs DNN).",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Integration Testing",
      "question": "In the 2020 UML integration problem (A:Employee, B:Course, C:Meeting, D:Grade, E:Partial_grade, F:Final_grade, G:Attendance, H:Student_Group, I:Student), which classes form a Strongly Connected Component (SCC) that can be integrated in one step?",
      "options": [
        "{H (Student_Group), I (Student)} due to their mutual dependency",
        "{A (Employee), B (Course)}",
        "{E (Partial_grade), F (Final_grade)}",
        "There are no cycles in the diagram"
      ],
      "answer": 0,
      "explanation": "{H, I} forme une composante fortement connexe (agrégation H->I et association I->H). L’intégrer en une étape supprime le besoin d’un stub entre H et I.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Integration Testing",
      "question": "How does taking polymorphism and association inheritance into account change a Test Dependency Graph (TDG)?",
      "options": [
        "Clients of a superclass also gain dynamic dependencies toward its subclasses, and subclasses inherit associations of their superclasses",
        "All inheritance edges are removed from the TDG",
        "Only private methods need to be tested",
        "Stubs are no longer needed even when cycles exist"
      ],
      "answer": 0,
      "explanation": "Avec le polymorphisme, les clients d’une superclasse (ex. Grade) dépendent potentiellement de ses sous-classes (Partial_grade, Final_grade), et l’héritage d’associations propage les dépendances.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Continuous Integration",
      "question": "In a CI execution history where tests oscillate between Pass (P) and Fail (F) without any code changes (e.g., `P F P F P F`), what is this phenomenon called, and which component in `A: P..P->F` vs `B: P F P F->P` has the highest trustable regression signal?",
      "options": [
        "Flaky tests; component A (14 Passes followed by a sudden Fail) signals a real regression, whereas B is highly flaky",
        "Mutation testing; component B is the most reliable",
        "Boundary value analysis; both A and B are equally reliable",
        "Deadlock; component B should be promoted to production"
      ],
      "answer": 0,
      "explanation": "Ce phénomène correspond aux tests instables (flaky tests). Un échec net après 14 succès consécutifs (A) est un signal de régression fiable, contrairement à B qui oscille.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "Fault Localization",
      "question": "In the BubbleSort exam code (`while(i<1) { j=0; while(j<2) { if (A[j]>A[j+1]) ... } }`), how many test data are required to cover all feasible paths?",
      "answer": "4",
      "hint": "La boucle externe tourne 1 fois et la boucle interne 2 fois : combien de décisions binaires au `if` ?",
      "explanation": "Les boucles ont des bornes fixes (i=0 une fois, j=0,1 deux fois), donc seules les 2 décisions binaires du `if` varient : 2² = 4 jeux de tests couvrent tous les chemins faisables.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Fault Localization",
      "question": "In the BubbleSort fault localization exercise, why do Jaccard and Tarantula rank lines 7-9 (swap) higher than the actual buggy line 3 (`while(i<1)`)?",
      "options": [
        "Because line 3 is executed by ALL passing tests as well as the failing test, lowering its suspiciousness score",
        "Because Jaccard only analyzes comments",
        "Because Tarantula ignores failing test cases",
        "Because lines 7-9 are never executed"
      ],
      "answer": 0,
      "explanation": "La ligne 3 (exécutée par tous les tests réussis et échoués) obtient Jaccard=0,167 et Tarantula=0,50, contre 0,333 et 0,714 pour les lignes 7-9.",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "input",
      "unit": "Mutation Testing",
      "question": "In the BubbleSort program (`while(i<1)`, `while(j<2)`), applying mutation operator Op1 (changes `<` into `<=`) generates how many mutants?",
      "answer": "2",
      "explanation": "Op1 produit exactement 2 mutants : ligne 3 (`while(i<=1)`) et ligne 5 (`while(j<=2)`).",
      "source": "Exam_software_testing_BINFO_2020-online-final-final.pdf (2020)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Fundamentals",
      "question": "What is the \"Absence-of-defects fallacy\" (ISTQB principle 7)?",
      "options": [
        "The mistaken belief that finding and fixing all defects guarantees system success even if it does not meet user needs",
        "The rule that exhaustive testing is always possible",
        "The idea that defects cluster uniformly across all modules",
        "The principle that testing should start only after deployment"
      ],
      "answer": 0,
      "explanation": "Le piège de l’absence d’erreurs (principe 7 ISTQB) : un logiciel sans aucun bug échoue quand même s’il ne répond pas aux besoins des utilisateurs.",
      "source": "Exam preparation 2025.docx (2025)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "ISTQB Static Testing",
      "question": "Match each ISTQB review concept with its definition:",
      "pairs": [
        [
          "Facilitator / Moderator",
          "Mediates review meetings, manages time, and acts as a neutral arbiter"
        ],
        [
          "Individual Review",
          "Reviewers examine the work product alone before the meeting to log potential defects"
        ],
        [
          "Informal Review",
          "Review with no formal documented process (e.g., buddy check, pair review)"
        ],
        [
          "Test Control",
          "Compares actual progress against the test plan and takes corrective actions"
        ]
      ],
      "explanation": "Ces définitions proviennent directement de la fiche de préparation 2025 sur les revues statiques et le pilotage des tests.",
      "source": "Exam preparation 2025.docx (2025)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Management",
      "question": "What are the two main families of test estimation techniques in ISTQB?",
      "options": [
        "Metrics-based techniques (historical data) and Expert-based techniques (e.g., Planning Poker, Wideband Delphi)",
        "White-box techniques and Black-box techniques",
        "Static techniques and Dynamic techniques",
        "Soak techniques and Spike techniques"
      ],
      "answer": 0,
      "explanation": "Les deux grandes familles d’estimation ISTQB sont basées sur les métriques (historiques) et basées sur l’expertise (Planning Poker, Delphi).",
      "source": "Exam preparation 2025.docx (2025)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "ISTQB Test Techniques",
      "question": "How is Statement Coverage calculated in white-box testing?",
      "options": [
        "(Number of executable statements exercised by tests / Total number of executable statements) × 100%",
        "(Number of passing tests / Total number of tests) × 100%",
        "(Number of defects found / Number of requirements) × 100%",
        "(Number of branches / Number of classes) × 100%"
      ],
      "answer": 0,
      "explanation": "La couverture des instructions mesure le pourcentage d’instructions exécutables effectivement parcourues par la suite de tests.",
      "source": "Exam preparation 2025.docx (2025)",
      "isGenerated": false,
      "difficulty": 1
    }
  ],
  "interaction_design": [
    {
      "type": "mcq",
      "unit": "Heuristiques de Nielsen",
      "question": "Parmi les 10 heuristiques d’utilisabilité de Jakob Nielsen, laquelle recommande d’informer l’utilisateur en temps réel de ce qui se passe (ex. barre de progression, état d’un bouton) ?",
      "options": [
        "Visibilité de l’état du système",
        "Contrôle et liberté de l’utilisateur",
        "Prévention des erreurs",
        "Design esthétique et minimaliste"
      ],
      "answer": 0,
      "explanation": "La première heuristique de Nielsen (« Visibility of system status ») impose un retour clair et rapide sur l’état du système.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Heuristiques de Nielsen",
      "question": "Un bouton « Annuler » (Undo) ou une sortie claire d’une fenêtre modale ouverte par erreur illustre quelle heuristique de Nielsen ?",
      "options": [
        "Contrôle et liberté de l’utilisateur",
        "Correspondance entre le système et le monde réel",
        "Aide et documentation",
        "Reconnaissance plutôt que rappel"
      ],
      "answer": 0,
      "explanation": "« User control and freedom » donne aux utilisateurs une sortie de secours claire lorsqu’ils commettent une action involontaire.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Heuristiques de Nielsen",
      "question": "Pourquoi préfère-t-on afficher une liste de choix ou des icônes explicites plutôt que de demander à l’utilisateur de mémoriser des commandes ?",
      "options": [
        "Reconnaissance plutôt que rappel (Recognition rather than recall)",
        "Flexibilité et efficience d’utilisation",
        "Cohérence et standards",
        "Prévention des erreurs"
      ],
      "answer": 0,
      "explanation": "Réduire la charge cognitive consiste à rendre les options visibles (reconnaissance) plutôt qu’à exiger un effort de mémoire (rappel).",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Affordance et Signifiants",
      "question": "En design d’interaction (Don Norman), qu’est-ce qu’une affordance perçue (ou un signifiant) ?",
      "options": [
        "Un indice visuel ou tactile qui suggère comment interagir avec un élément (ex. ombre 3D d’un bouton cliquable)",
        "La vitesse de rendu CSS d’une page web",
        "Le coût financier d’une licence logicielle",
        "La taille maximale d’une base de données"
      ],
      "answer": 0,
      "explanation": "L’affordance désigne les possibilités d’action offertes par un objet, rendues explicites par des signifiants visuels (ombre, curseur, icône).",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Lois de l’Interaction",
      "question": "Que stipule la loi de Fitts en ergonomie des interfaces ?",
      "options": [
        "Le temps pour atteindre une cible dépend de la distance à parcourir et de la taille de la cible",
        "Le temps de décision augmente de façon exponentielle avec la taille de l’écran",
        "Un utilisateur ne peut retenir que 2 couleurs à la fois",
        "Toute animation doit durer au moins 3 secondes"
      ],
      "answer": 0,
      "explanation": "La loi de Fitts modélise le temps de pointage : plus la cible est grande et proche, plus elle est rapide et facile à atteindre.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Lois de l’Interaction",
      "question": "Selon la loi de Hick (Hick-Hyman), que se passe-t-il lorsqu’on augmente fortement le nombre de choix dans un menu ?",
      "options": [
        "Le temps nécessaire pour prendre une décision augmente (logarithmiquement)",
        "L’utilisateur choisit toujours la dernière option",
        "La précision du pointage augmente automatiquement",
        "Le taux d’erreur tombe à zéro"
      ],
      "answer": 0,
      "explanation": "La loi de Hick montre que le temps de réaction/décision croît avec le nombre et la complexité des choix présentés.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Prototypage et Évaluation",
      "question": "Un prototype basse fidélité (wireframe papier) est inutile car les utilisateurs ne peuvent pas le tester avant le codage complet.",
      "answer": false,
      "explanation": "Faux : les prototypes basse fidélité sont rapides, peu coûteux et idéaux pour valider l’architecture et les flux dès le début.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Prototypage et Évaluation",
      "question": "En quoi consiste la méthode « Think-Aloud » lors d’un test d’utilisabilité ?",
      "options": [
        "Demander à l’utilisateur de verbaliser ses pensées à voix haute pendant qu’il réalise des tâches sur l’interface",
        "Lire la documentation technique à voix haute devant l’équipe",
        "Utiliser un lecteur d’écran automatique uniquement pour mesurer le contraste",
        "Mesurer la fréquence cardiaque sans parler à l’utilisateur"
      ],
      "answer": 0,
      "explanation": "Le protocole Think-Aloud révèle le modèle mental de l’utilisateur et les points de friction en direct.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Principes de Gestalt",
      "question": "Associe chaque principe de perception visuelle de Gestalt à son effet :",
      "pairs": [
        [
          "Proximité",
          "Les éléments proches sont perçus comme formant un même groupe"
        ],
        [
          "Similarité",
          "Les éléments partageant forme ou couleur sont perçus comme liés"
        ],
        [
          "Clôture",
          "Le cerveau complète mentalement une forme incomplète"
        ],
        [
          "Continuité",
          "L’œil suit naturellement les lignes et alignements fluides"
        ]
      ],
      "explanation": "Les lois de Gestalt guident la hiérarchie visuelle et le regroupement des composants UI.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Accessibilité (WCAG)",
      "question": "Quelles pratiques améliorent l’accessibilité d’une application web selon WCAG ?",
      "options": [
        "Un contraste suffisant entre texte et arrière-plan",
        "Des attributs alt descriptifs sur les images",
        "La navigation complète au clavier (Tab, Entrée, Échap)",
        "Transmettre l’information uniquement par la couleur rouge/vert"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Contraste, textes alternatifs et navigation clavier sont essentiels ; ne jamais se reposer uniquement sur la couleur (daltonisme).",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Modèles mentaux",
      "question": "Que se passe-t-il lorsque le modèle conceptuel d’une interface ne correspond pas au modèle mental de l’utilisateur ?",
      "options": [
        "L’utilisateur commet des erreurs d’interprétation et peine à anticiper les effets de ses actions",
        "L’application compile plus lentement",
        "Le serveur renvoie une erreur 500",
        "Le contraste s’améliore"
      ],
      "answer": 0,
      "explanation": "Aligner le design sur le modèle mental de l’utilisateur rend l’interface intuitive et réduit les erreurs.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "tf",
      "unit": "Prévention des erreurs",
      "question": "Demander une confirmation explicite avant une action irréversible (ex. supprimer un compte) relève de l’heuristique de prévention des erreurs.",
      "answer": true,
      "explanation": "Vrai : prévenir les erreurs graves (contraintes, confirmations, valeurs par défaut sûres) vaut mieux que d’afficher un message d’erreur après coup.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    }
  ],
  "psychologie": [
    {
      "type": "mcq",
      "unit": "Développement de groupe (Tuckman)",
      "question": "Quel est l’ordre exact des 4 premières étapes du modèle de développement de groupe de Tuckman ?",
      "options": [
        "Forming → Storming → Norming → Performing",
        "Norming → Forming → Performing → Storming",
        "Storming → Performing → Forming → Norming",
        "Performing → Norming → Storming → Forming"
      ],
      "answer": 0,
      "explanation": "Un groupe traverse : Formation (Forming), Conflits/Ajustement (Storming), Normalisation (Norming), puis Performance (Performing), suivis parfois d’Adjourning.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Biais et Décision collective",
      "question": "Qu’est-ce que la pensée de groupe (Groupthink, Irving Janis) ?",
      "options": [
        "La tendance d’un groupe très cohésif à rechercher le consensus à tout prix au détriment de l’esprit critique et de l’évaluation des alternatives",
        "Une méthode agile d’estimation en points",
        "Un outil de vote anonyme sur Wikipédia",
        "La répartition équitable du temps de parole"
      ],
      "answer": 0,
      "explanation": "Le groupthink étouffe les avis dissidents pour préserver l’harmonie apparente, menant à des décisions biaisées.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Motivation et Effort collectif",
      "question": "Comment appelle-t-on le phénomène où un individu fournit moins d’effort en groupe que lorsqu’il travaille seul (effet Ringelmann) ?",
      "options": [
        "La paresse sociale (Social loafing)",
        "La facilitation sociale",
        "La polarisation de groupe",
        "L’effet Hawthorne"
      ],
      "answer": 0,
      "explanation": "La paresse sociale survient quand la contribution individuelle est peu identifiable ou diluée dans le collectif.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Motivation et Effort collectif",
      "question": "La facilitation sociale désigne l’amélioration de la performance sur des tâches simples ou bien maîtrisées en présence d’autrui.",
      "answer": true,
      "explanation": "Vrai (Zajonc) : la présence d’autrui augmente l’éveil physiologique, ce qui facilite les tâches simples/maîtrisées mais peut nuire aux tâches complexes nouvelles.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "match",
      "unit": "Gestion des conflits (Thomas-Kilmann)",
      "question": "Associe chaque style de gestion de conflit (Thomas-Kilmann) à sa logique :",
      "pairs": [
        [
          "Compétition (Competing)",
          "Forte assertivité, faible coopération (gagnant-perdant)"
        ],
        [
          "Collaboration (Collaborating)",
          "Forte assertivité, forte coopération (recherche de solution gagnant-gagnant)"
        ],
        [
          "Évitement (Avoiding)",
          "Faible assertivité, faible coopération (retrait ou report du conflit)"
        ],
        [
          "Accommodation (Accommodating)",
          "Faible assertivité, forte coopération (céder aux besoins de l’autre)"
        ]
      ],
      "explanation": "Le modèle de Thomas-Kilmann croise deux axes : assertivité (pour soi) et coopération (pour autrui).",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Conflits et Gouvernance (Wikipédia)",
      "question": "Dans l’analyse de conflits éditoriaux (type Comité d’Arbitrage Wikipédia), quelle est la différence entre un conflit de tâche et un conflit relationnel ?",
      "options": [
        "Le conflit de tâche porte sur le contenu ou la méthode (peut être constructif) ; le conflit relationnel porte sur les personnes et nuit à la cohésion",
        "Le conflit relationnel concerne uniquement les sources bibliographiques",
        "Le conflit de tâche est toujours illégal",
        "Il n’existe aucune distinction entre les deux"
      ],
      "answer": 0,
      "explanation": "Les désaccords centrés sur les idées/tâches stimulent la qualité s’ils restent respectueux, contrairement aux attaques ad hominem (conflit relationnel).",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Biais cognitifs en groupe",
      "question": "Quels mécanismes permettent de réduire le Groupthink dans une équipe ?",
      "options": [
        "Désigner un « avocat du diable » chargé de questionner le consensus",
        "Favoriser le vote ou la collecte d’avis anonymes avant la discussion",
        "Encourager le leader à exprimer son avis seulement à la fin",
        "Interdire toute critique des idées majoritaires"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "L’avocat du diable, la parole différée du leader et les avis indépendants préservent la diversité cognitive du groupe.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Biais cognitifs en groupe",
      "question": "Qu’est-ce que la polarisation de groupe ?",
      "options": [
        "La tendance d’un groupe, après discussion, à adopter une position plus extrême que la moyenne initiale de ses membres",
        "La séparation d’une équipe en deux fuseaux horaires",
        "L’utilisation de graphiques polaires",
        "La perte totale de mémoire collective"
      ],
      "answer": 0,
      "explanation": "Après délibération entre personnes partageant déjà une tendance, les arguments échangés renforcent et radicalisent l’orientation initiale.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Rôles et Normes",
      "question": "Selon Meredith Belbin, pourquoi une équipe performante combine-t-elle différents rôles (ex. Coordinateur, Propulseur, Concepteur, Finisseur) ?",
      "options": [
        "Parce que la complémentarité des profils couvre à la fois l’idéation, la coordination, l’action et le contrôle qualité",
        "Parce que tout le monde doit avoir exactement le même profil",
        "Pour éviter toute communication entre membres",
        "Pour supprimer le besoin de leadership"
      ],
      "answer": 0,
      "explanation": "Les 9 rôles de Belbin montrent qu’un équilibre entre rôles orientés action, réflexion et relation optimise l’efficacité collective.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Normes et Conformisme",
      "question": "Dans l’expérience de Asch, la majorité des participants ont parfois donné une réponse manifestement fausse uniquement pour se conformer à l’avis unanime du groupe.",
      "answer": true,
      "explanation": "Vrai : Solomon Asch a démontré la puissance du conformisme normatif face à une majorité unanime, même sur une tâche visuelle évidente.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Communication constructive",
      "question": "Dans un retour critique en équipe (ex. revue éditoriale ou gestion de projet), quelle approche limite la réactance défensive ?",
      "options": [
        "Formuler des observations factuelles centrées sur le travail (communication non violente / DESC) plutôt que des jugements sur la personne",
        "Accuser publiquement l’auteur d’incompétence",
        "Ignorer le problème jusqu’à la date limite",
        "Modifier le travail sans prévenir personne"
      ],
      "answer": 0,
      "explanation": "Séparer les faits/comportements de la personne (méthode DESC : Décrire, Exprimer, Suggérer, Conclure) facilite la résolution constructive.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Biais de confirmation",
      "question": "En quoi le biais de confirmation affecte-t-il un débat en groupe ?",
      "options": [
        "Les membres privilégient les informations qui confortent leur hypothèse initiale et minimisent les preuves contraires",
        "Le groupe vérifie systématiquement toutes les sources opposées",
        "Chaque membre change d’avis toutes les 5 minutes",
        "Les données chiffrées sont automatiquement rejetées"
      ],
      "answer": 0,
      "explanation": "Le biais de confirmation pousse à filtrer sélectivement les arguments en faveur de sa propre croyance.",
      "source": "Exercices thématiques BinfoLingo",
      "isGenerated": true,
      "difficulty": 1
    }
  ]
};

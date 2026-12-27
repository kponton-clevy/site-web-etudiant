/* ==========================================================================
   BinfoLingo — Semestre 3 Question Bank (100% authentic past exams)
   ========================================================================== */
window.BinfoData.questions.s3 = {
  "os_2": [
    {
      "type": "mcq",
      "unit": "Virtual Memory",
      "question": "An application is launched three times, creating three processes. How many virtual address spaces are created, and are they shared or distinct?",
      "options": [
        "1 shared virtual address space across all three processes",
        "3 distinct virtual address spaces, one private space per process",
        "3 virtual address spaces that share all heap and stack pages",
        "2 virtual address spaces (one for kernel, one shared for user processes)"
      ],
      "answer": 1,
      "explanation": "Chaque processus dispose de son propre espace d'adressage virtuel privé et isolé, donnant l'illusion d'avoir toute la mémoire disponible.",
      "source": "OS2 Exam 1 (Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Virtual Memory & Security",
      "question": "An application defines a global variable x and is run twice in succession (launch, terminate, re-launch). Will the virtual address of x be the same or different, and what is the concept behind this?",
      "options": [
        "Identical, due to static linking",
        "Different, due to Address Space Layout Randomization (ASLR)",
        "Identical, due to Demand Paging",
        "Different, due to Copy-on-Write (CoW)"
      ],
      "answer": 1,
      "explanation": "L'ASLR (Address Space Layout Randomization) place aléatoirement les sections mémoire à chaque lancement pour empêcher un attaquant de prédire les adresses.",
      "source": "OS2 Exam 1 (Q2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Memory Protection",
      "question": "What happens when an application attempts to dynamically modify its in-memory code segment during runtime?",
      "options": [
        "The MMU automatically allocates a new writable frame",
        "A segmentation fault (access violation) is raised by hardware memory protection and handled by the OS",
        "The TLB flushes and re-executes the instruction silently",
        "The process transitions to the Ready state"
      ],
      "answer": 1,
      "explanation": "Le segment de code est protégé en lecture/exécution uniquement ; toute écriture déclenche une erreur matérielle (segmentation fault) signalée par l'OS.",
      "source": "OS2 Exam 1 (Q3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Reference Locality",
      "question": "To which of the following memory sections does the principle of reference locality apply in this code?",
      "code": "int arr[] = new int[1000000000];\nint sum = 0;\nfor (int i = 0; i < arr.length; i++) {\n    sum += arr[i];\n}",
      "options": [
        "The array reference variable arr itself",
        "The variable sum",
        "The code of the for loop"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "sum présente une forte localité temporelle (accédée à chaque itération) et le code de la boucle présente une localité spatiale et temporelle, contrairement à la variable de référence arr.",
      "source": "OS2 Exam 1 (Q4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Page Replacement",
      "question": "A process has 3 memory frames. Given the reference string `4 3 2 1 2 3 4 (*) 2 3 4`, which pages are in memory at `(*)` when using Belady's (Optimal) or LRU page replacement algorithm?",
      "options": [
        "{1, 2, 4}",
        "{2, 3, 4}",
        "{1, 3, 4}",
        "{1, 2, 3}"
      ],
      "answer": 1,
      "explanation": "Avec Optimal et LRU, lors du 2e accès à 4 (juste avant (*)), la page 1 est évincée (plus utilisée par la suite / la moins récemment utilisée), laissant {2, 3, 4}.",
      "source": "OS2 Exam 1 (Q5a-b)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Page Replacement",
      "question": "A process has 3 memory frames. Given the reference string `4 3 2 1 2 3 4 (*) 2 3 4`, which pages are in memory at `(*)` when using the FIFO page replacement algorithm?",
      "options": [
        "{2, 3, 4}",
        "{1, 2, 4}",
        "{1, 3, 4}",
        "{1, 2, 3}"
      ],
      "answer": 1,
      "explanation": "En FIFO : 4,3,2 -> 1 remplace 4 ([1,3,2]) -> 2 et 3 sont des hits -> 4 remplace la plus ancienne (3), donnant {1, 2, 4} à l'instant (*).",
      "source": "OS2 Exam 1 (Q5c)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Paging",
      "question": "Which bit of a page table descriptor is checked by the MMU to raise a page fault?",
      "options": [
        "Dirty (modified) bit",
        "Present (valid) bit",
        "Referenced (accessed) bit",
        "User/Supervisor bit"
      ],
      "answer": 1,
      "explanation": "Un défaut de page (page fault) est déclenché lorsque la MMU constate que le bit de présence (present bit) de l'entrée est à 0.",
      "source": "OS2 Exam 1 (Q6)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Threads & States",
      "question": "Match each thread state with the maximum number of threads that can be in that state simultaneously on a single-CPU system:",
      "pairs": [
        [
          "Running",
          "At most 1 thread at a time"
        ],
        [
          "Blocked",
          "Potentially all threads in the system"
        ],
        [
          "Ready",
          "Multiple threads waiting for CPU assignment"
        ]
      ],
      "explanation": "Un seul cœur CPU n'exécute qu'un thread Running à la fois, tandis que plusieurs threads peuvent être Ready et potentiellement tous peuvent être Blocked.",
      "source": "OS2 Exam 1 (Q7)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Threads & States",
      "question": "When calling the `start()` method of a newly created Java `Thread` object, to which target state does that thread transition?",
      "options": [
        "Running",
        "Ready",
        "Blocked",
        "Terminated"
      ],
      "answer": 1,
      "explanation": "L'appel à start() rend le thread visible à l'ordonnanceur et le place dans l'état Ready (prêt à être exécuté).",
      "source": "OS2 Exam 1 (Q9)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Scheduling",
      "question": "In Linux, when a process has a higher priority, its instructions run faster on the CPU than if the process had a lower priority.",
      "answer": false,
      "explanation": "Faux : une priorité plus élevée fait que l'ordonnanceur alloue le CPU plus souvent au processus, mais ne modifie pas la vitesse d'exécution des instructions.",
      "source": "OS2 Exam 1 (Q10)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Scheduling",
      "question": "Does the Convoy Effect pose a potential problem in preemptive scheduling, non-preemptive scheduling, or both?",
      "options": [
        "Only when using preemptive scheduling",
        "Only when using non-preemptive scheduling",
        "In both preemptive and non-preemptive scheduling",
        "In neither case"
      ],
      "answer": 1,
      "explanation": "L'effet de convoi survient uniquement en ordonnancement non préemptif (ex. FCFS), lorsqu'un thread long monopolise le CPU et bloque les threads courts derrière lui.",
      "source": "OS2 Exam 1 (Q12)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Semaphores",
      "question": "A waiting room has 5 chairs controlled by a semaphore initialized to 5 (`P()` decrements counter, blocks if counter < 0). After 2 chairs are occupied and then 4 additional people enter, what is the semaphore counter value?",
      "options": [
        "-1",
        "0",
        "1",
        "3"
      ],
      "answer": 0,
      "explanation": "5 - 2 = 3 chaises libres ; après l'entrée de 4 personnes supplémentaires, 3 - 4 = -1 (une personne est bloquée en attente).",
      "source": "OS2 Exam 1 (Q14)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Deadlocks & Semaphores",
      "question": "What problem can occur in the following code, and how can it be fixed while keeping exclusive tool usage?",
      "code": "hammer = Semaphore(1); chisel = Semaphore(1);\n// Craftsman A: hammer.P(); chisel.P(); /* work */ hammer.V(); chisel.V();\n// Craftsman B: chisel.P(); hammer.P(); /* work */ hammer.V(); chisel.V();",
      "options": [
        "Busy waiting; fix by replacing P() with V()",
        "Deadlock; fix by acquiring both semaphores in the exact same order (e.g., hammer.P() then chisel.P()) for both craftsmen",
        "Starvation; fix by initializing semaphores to 2",
        "Race condition; fix by removing hammer.V()"
      ],
      "answer": 1,
      "explanation": "L'acquisition dans un ordre opposé crée un risque d'interblocage (deadlock) en cas de changement de contexte entre les deux P(). Imposer le même ordre d'acquisition élimine l'attente circulaire.",
      "source": "OS2 Exam 1 (Q15)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Synchronization",
      "question": "Which three requirements must any valid solution to the critical section problem satisfy?",
      "options": [
        "Mutual Exclusion",
        "Progress",
        "Bounded Waiting",
        "Preemption"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Une solution au problème de section critique doit garantir l'exclusion mutuelle, la progression (progress) et l'attente bornée (bounded waiting).",
      "source": "OS2 Past Exam (Q1.b)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Synchronization",
      "question": "How do monitors and semaphores differ in their ability to solve synchronization problems?",
      "options": [
        "Monitors are low-level primitives that require manual wait/signal pairing, while semaphores provide automatic mutual exclusion",
        "Monitors are high-level constructs providing built-in mutual exclusion and condition variables, making synchronization less error-prone than manual semaphore wait/signal calls",
        "Semaphores can only synchronize threads across different machines, whereas monitors are local",
        "Monitors cannot block threads, whereas semaphores can"
      ],
      "answer": 1,
      "explanation": "Un moniteur encapsule les données et garantit automatiquement l'exclusion mutuelle sur ses procédures avec des variables de condition, évitant les oublis manuels de wait/signal des sémaphores.",
      "source": "OS2 Past Exam (Q1.c)",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "algorithms_2": [
    {
      "type": "mcq",
      "unit": "Linear vs Non-Linear Data Structures",
      "question": "Why does balancing apply only to non-linear data structures (like trees) and what happens if a binary tree is completely unbalanced?",
      "options": [
        "Balancing is needed for arrays to keep O(1) indexing; an unbalanced tree has O(1) search",
        "Linear structures follow a single sequence; an extremely unbalanced tree degrades search to O(n), offering no benefit over a linked list",
        "Unbalanced trees use less memory and achieve O(log log n) search",
        "Balancing applies only to linked lists and queues"
      ],
      "answer": 1,
      "explanation": "L'équilibrage ne concerne que les structures non linéaires (arbres) : un arbre totalement déséquilibré dégénère en liste chaînée avec une recherche en O(n).",
      "source": "Algorithms 2 Exam 2021 (Q1 / 25/01/2021)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "AVL Rebalancing",
      "question": "In AVL tree rebalancing, when a node x violates the balancing factor BF(x) = h(T_L(x)) - h(T_R(x)) = ±2, which four rotation cases can occur?",
      "options": [
        "LL, RR, LR, RL",
        "Up, Down, Left, Right",
        "Split, Merge, Borrow, Rotate",
        "Pre, In, Post, Level"
      ],
      "answer": 0,
      "explanation": "Les quatre cas de déséquilibre nécessitant une rotation simple ou double en AVL sont Left-Left (LL), Right-Right (RR), Left-Right (LR) et Right-Left (RL).",
      "source": "Algorithms 2 Exam 2021 (Algo2 All Corrections Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "input",
      "unit": "Tree Traversals",
      "question": "Given the binary tree below, write the exact In-order traversal output (letters without spaces):",
      "code": "        A\n      /   \\\n     P     K\n    / \\   / \\\n   A   K C   N\n  / \\       / \\\n B   C     I   G",
      "answer": [
        "BACPKACKING",
        "B A C P K A C K I N G"
      ],
      "explanation": "Le parcours infixe (gauche, racine, droite) donne B A C P K A C K I N G.",
      "source": "Algorithms 2 Exam 2021 (Q2 / 25/01/2021)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Tree Traversals",
      "question": "Given the same binary tree, what is the Post-order traversal output?",
      "code": "        A\n      /   \\\n     P     K\n    / \\   / \\\n   A   K C   N\n  / \\       / \\\n B   C     I   G",
      "options": [
        "APABCKKCNIG",
        "BCAKPCIGNKA",
        "BACPKACKING",
        "APKAKCNBCIG"
      ],
      "answer": 1,
      "explanation": "Le parcours postfixe (gauche, droite, racine) visite B, C, A, K, P, puis C, I, G, N, K, et enfin la racine A : BCAKPCIGNKA.",
      "source": "Algorithms 2 Exam 2021 (Q2 / 25/01/2021)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Tree Traversals",
      "question": "Given the same binary tree, what is the Pre-order traversal output?",
      "code": "        A\n      /   \\\n     P     K\n    / \\   / \\\n   A   K C   N\n  / \\       / \\\n B   C     I   G",
      "options": [
        "APABCKKCNIG",
        "BCAKPCIGNKA",
        "BACPKACKING",
        "APKAKCNBCIG"
      ],
      "answer": 0,
      "explanation": "Le parcours préfixe (racine, gauche, droite) visite A, P, A, B, C, K, K, C, N, I, G : APABCKKCNIG.",
      "source": "Algorithms 2 Exam 2021 (Q2 / 25/01/2021)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "B* and B+ Trees",
      "question": "What is the minimum number of children for a non-root node in a B*-Tree of order m (Knuth 1973)?",
      "options": [
        "⌈m/2⌉",
        "2m/3",
        "m - 1",
        "m/4"
      ],
      "answer": 1,
      "explanation": "Contrairement au B-Tree (au moins ⌈m/2⌉ enfants), un B*-Tree garantit un taux de remplissage supérieur avec au moins 2m/3 enfants par nœud interne non racine.",
      "source": "Algorithms 2 Exam 2021 (Q3 / Algo2 All Corrections)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "B* and B+ Trees",
      "question": "Which statements accurately distinguish a B+-Tree from a standard B-Tree or B*-Tree?",
      "options": [
        "Data records are stored exclusively in leaf nodes, while internal nodes store only index keys",
        "Leaf nodes are linked together in a linked list for fast sequential access",
        "Data records are stored in both internal and leaf nodes",
        "Keys cannot be duplicated between internal nodes and leaves"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Un B+-Tree sépare strictement l'index (clés dans les nœuds internes) des données (uniquement dans les feuilles), et relie les feuilles par des pointeurs pour le parcours séquentiel.",
      "source": "Algorithms 2 Exam 2021 (Q3 / Algo2 All Corrections)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "B+ Tree Insertion",
      "question": "In a B+ Tree of order m=5 (max 4 keys/node) with root A=[9, 19, 30, 40] and leaves B=[1,5,9], C=[11,15,19], D=[21,25,29,30], E=[31,35,39,40], F=[41,45,49,50], what happens when inserting 7, then 20, then 27?",
      "options": [
        "7 splits leaf B; 20 goes into leaf C without split; 27 splits leaf D",
        "7 fits in leaf B ([1,5,7,9]); 20 overflows leaf D ([20,21,25,29,30]) causing D and then root A to split (new root [25]); 27 fits in [27,29,30]",
        "7 fits in leaf B; 20 overflows leaf C causing root A to split; 27 causes a second root split",
        "All three keys fit into existing leaves without any node splitting"
      ],
      "answer": 1,
      "explanation": "7 entre dans B sans éclatement. 20 (>19, <=30) va dans D qui déborde à 5 clés et éclate en [20,21,25] et [29,30], faisant remonter 25 dans A qui déborde aussi et éclate avec nouvelle racine [25]. 27 va ensuite dans [27,29,30].",
      "source": "Algorithms 2 Exam 2021 (Q4 / Algo2 All Corrections)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "L Interpreter & Environments",
      "question": "In the L interpreter (`evalExpression(exp, mem)`), what is an environment and why must a list of environments (`mem`) be ordered?",
      "options": [
        "An array of opcodes; ordering speeds up binary search",
        "A linked list of <variable name, variable value> pairs; ordering ensures inner/more recent scopes shadow outer ones during lookup",
        "A stack of return addresses; ordering prevents stack overflow",
        "A parse tree of expressions; ordering avoids syntax errors"
      ],
      "answer": 1,
      "explanation": "Un environnement associe noms et valeurs de variables ; l'ordre dans la liste garantit que les environnements locaux (les plus récents) prévalent sur les environnements englobants.",
      "source": "Algorithms 2 Exam 2021 (Q5 / 25/01/2021)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Compilers vs Interpreters",
      "question": "Why is it generally more efficient to run a program compiled to (virtual) machine code than executing it with an interpreter?",
      "options": [
        "Translation happens once ahead of time, eliminating repeated parsing/dispatch overhead at runtime",
        "Compiled code requires less runtime memory since source/translation structures are not needed during execution",
        "An interpreter always refuses to run programs with loops",
        "A compiler executes code before checking syntax"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Un programme compilé est traduit une seule fois avant exécution (gain de vitesse et possibilité d'optimisations) et ne requiert pas l'interpréteur en mémoire lors de l'exécution.",
      "source": "Algorithms 2 Exam 2021 (Q7 / 25/01/2021)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Virtual Machine Compilation",
      "question": "Which compilation scheme corresponds to the expression template `(< e1 e2)` for the course's target virtual machine?",
      "options": [
        "<code for e1>; PUSH rv; <code for e2>; CMPLT",
        "<code for e2>; PUSH rv; <code for e1>; CMPLT",
        "CMPLT; <code for e1>; <code for e2>",
        "<code for e1>; JMPIFZ L1; <code for e2>"
      ],
      "answer": 1,
      "explanation": "e2 est évalué en premier et empilé (PUSH rv), puis e1 est évalué dans rv avant l'instruction CMPLT.",
      "source": "Algorithms 2 Exam 2021 (Q8)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Virtual Machine Compilation",
      "question": "Which compilation scheme corresponds to `(while e1 e2)` on the target virtual machine?",
      "options": [
        "L1: <code for e1>; JMPIFZ L2; <code for e2>; JMP L1; L2:",
        "L1: <code for e2>; <code for e1>; JMPIFZ L1",
        "<code for e1>; JMP L2; L1: <code for e2>; L2:",
        "L1: <code for e1>; JMPIFZ L1; <code for e2>"
      ],
      "answer": 0,
      "explanation": "La condition e1 est évaluée en L1 ; si elle est fausse (JMPIFZ L2), on sort de la boucle, sinon on exécute e2 puis on reboucle avec JMP L1.",
      "source": "Algorithms 2 Exam 2021 (Q8)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Virtual Machine Compilation",
      "question": "Which compilation scheme corresponds to `(if e1 e2 e3)` on the target virtual machine?",
      "options": [
        "<code for e1>; JMPIFZ L1; <code for e2>; JMP L2; L1: <code for e3>; L2:",
        "<code for e1>; <code for e2>; JMPIFZ L1; <code for e3>; L1:",
        "<code for e2>; JMPIFZ L1; <code for e1>; L1: <code for e3>",
        "<code for e1>; JMP L1; <code for e2>; L1: <code for e3>"
      ],
      "answer": 0,
      "explanation": "On évalue e1 ; si nul (faux), JMPIFZ L1 saute à la branche else (e3) ; sinon on exécute e2 puis JMP L2 contourne e3.",
      "source": "Algo2 All Corrections (Q8 Moodle)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Compilers & Runtime",
      "question": "When compiling `EVAL (udf e1 ... eN)` in the L compiler, what does the Activation Record array of (N+2) words encode?",
      "options": [
        "[Function name, Return type, Local 1, ..., Local N]",
        "[Return address, Dynamic link, Actual parameter 1, ..., Actual parameter N]",
        "[Global pointer, Stack limit, Parameter 1, ..., Parameter N]",
        "[Opcode, Operand count, Constant 1, ..., Constant N]"
      ],
      "answer": 1,
      "explanation": "L'Activation Record contient l'adresse de retour, le lien dynamique (dynamic link) suivi des N paramètres effectifs évalués.",
      "source": "Algo2 All Corrections (Q7 Moodle)",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "networks_1": [
    {
      "type": "mcq",
      "unit": "TCP Congestion Control",
      "question": "Two hosts A and B share a 1.1 Mbps link using TCP AIMD. Why does AIMD converge to fairness (equal throughput), and how could host A cheat to gain more bandwidth?",
      "options": [
        "AIMD shifts throughput along a 45° additive line and halves proportionally toward the origin on loss; A can cheat by opening multiple parallel TCP connections",
        "AIMD halves only the slower host's rate; A can cheat by reducing its MSS",
        "AIMD uses exponential decrease; A can cheat by lowering its receive window",
        "AIMD gives priority to the first connection; A can cheat by disconnecting frequently"
      ],
      "answer": 0,
      "explanation": "L'augmentation additive (+1 MSS) et la diminution multiplicative (division par 2) convergent vers la droite d'équité R_A = R_B. A peut tricher en ouvrant plusieurs connexions TCP parallèles ou en ne réduisant pas cwnd.",
      "source": "Computer Networks 1 Exam (30/01/2024, Q1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "TCP Congestion Control",
      "question": "On a TCP cwnd plot, at point B cwnd drops by half (from 16 to 8 kB), whereas at point E cwnd drops all the way to 1 MSS. What events occurred at B and E respectively?",
      "options": [
        "B: Timeout; E: 3 duplicate ACKs",
        "B: 3 duplicate ACKs (Fast Retransmit); E: Retransmission Timeout (RTO)",
        "B: Slow Start start; E: Connection close",
        "B: Flow control limit; E: Fast Recovery"
      ],
      "answer": 1,
      "explanation": "Une division par deux de cwnd correspond à la réception de 3 ACK dupliqués (Fast Retransmit), tandis qu'une chute à 1 MSS indique l'expiration du temporisateur (Timeout).",
      "source": "Computer Networks 1 Exam (30/01/2024, Q2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "IP Forwarding & CIDR Aggregation",
      "question": "An IP router has 9 forwarding entries: `82.130.32.0/20->1`, `82.130.64.0/20->1`, `82.130.80.0/20->2`, `82.130.96.0/20->1`, `82.130.112.0/21->1`, `82.130.120.0/21->1`, `82.130.122.0/24->1`, `82.130.123.0/24->1`, `82.130.124.0/24->2`. What is the minimum number of entries in an equivalent reduced table using Longest Prefix Matching?",
      "options": [
        "3 entries",
        "4 entries",
        "5 entries",
        "6 entries"
      ],
      "answer": 1,
      "explanation": "On peut agréger 64.0/20..120.0/21 en `82.130.64.0/18 -> 1` tout en gardant `82.130.32.0/20 -> 1`, `82.130.80.0/20 -> 2` et `82.130.124.0/24 -> 2`, soit 4 entrées exactement.",
      "source": "Computer Networks 1 Exam (30/01/2024, Q3)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "Distance Vector Routing",
      "question": "In the given network (edges: A-B:3, A-C:7, B-C:3, B-E:1, C-D:1, D-F:2, E-F:8, E-G:10, F-G:1), what is the stable shortest-path cost from node E to destination G?",
      "options": [
        "10 (via E-G)",
        "9 (via E-F-G)",
        "8 (via E-B-C-D-F-G)",
        "7 (via E-B-A-C-D-F-G)"
      ],
      "answer": 2,
      "explanation": "F->G=1, D->F->G=3, C->D->F->G=4, B->C->D->F->G=7. Ainsi E->B->C->D->F->G coûte 1+7=8, ce qui est inférieur à E->F->G (9) et E->G (10).",
      "source": "Computer Networks 1 Exam (30/01/2024, Q4)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "tf",
      "unit": "Shortest-Path Routing",
      "question": "In an undirected network using shortest-path routing with symmetric link weights and unique shortest paths, it is possible to configure link weights so that packets from Los Angeles to New York follow one path while packets from New York to Los Angeles follow a completely different path.",
      "answer": false,
      "explanation": "Faux : avec des poids de liens symétriques et des plus courts chemins uniques, le chemin optimal entre deux routeurs est identique dans les deux sens.",
      "source": "Computer Networks 1 Exam (30/01/2024, Q5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "BGP & AS Relationships",
      "question": "An AS is a transit provider for customer AS_4 and peers with content provider AS_6 and transit provider AS_7. If AS_4 advertises prefix P to this AS, to whom will P be advertised?",
      "options": [
        "To neither AS_6 nor AS_7",
        "Only to AS_7, not to AS_6",
        "To both AS_6 and AS_7",
        "Only to AS_6, not to AS_7"
      ],
      "answer": 2,
      "explanation": "Selon les politiques commerciales BGP (valley-free), les préfixes appris d'un client (AS_4) sont annoncés à tous les voisins (pairs et fournisseurs) car le client paie pour sa joignabilité globale.",
      "source": "Computer Networks 1 Exam (28/01/2025, Q1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "VLANs & ARP",
      "question": "Switch S1 has Host A (192.168.1.2/24) in VLAN 10 and Host B (192.168.1.3/24) in VLAN 20. Why cannot ARP requests from Host A directly resolve Host B's MAC address?",
      "options": [
        "ARP uses TCP, which is blocked by switches",
        "VLANs isolate Layer 2 broadcast domains, so ARP broadcasts in VLAN 10 do not reach VLAN 20; a router or Layer 3 switch is needed",
        "Host A and Host B share the same IP subnet, which disables ARP",
        "MAC addresses are only valid inside VLAN 1"
      ],
      "answer": 1,
      "explanation": "Chaque VLAN constitue un domaine de diffusion (broadcast) distinct au niveau 2 ; les requêtes ARP ne traversent pas les VLANs sans routage inter-VLAN (routeur ou commutateur L3).",
      "source": "Computer Networks 1 Exam (28/01/2025, Q2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "SDN & Generalized Forwarding",
      "question": "How does generalized forwarding (e.g., OpenFlow) differ from traditional destination-based IP forwarding?",
      "options": [
        "It forwards packets solely based on the MAC address",
        "It matches multiple header fields (L2/L3/L4) and can execute diverse actions (forward, drop, modify, send to controller)",
        "It eliminates the need for flow tables in switches",
        "It works only for UDP traffic"
      ],
      "answer": 1,
      "explanation": "Le transfert généralisé (match+action) permet d'inspecter plusieurs champs d'en-tête et d'appliquer différentes actions (routage, pare-feu, NAT, envoi au contrôleur).",
      "source": "Computer Networks 1 Exam (28/01/2025, Q3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "NAT & Scalability",
      "question": "What happens in a NAT router when all available port numbers in its mapping range are exhausted, and how does NAT affect peer-to-peer (P2P) communication?",
      "options": [
        "New outbound connections fail until ports are freed; P2P devices behind separate NATs cannot initiate direct inbound connections without traversal techniques (e.g., STUN/TURN/ICE)",
        "The router switches automatically to IPv6; P2P works transparently",
        "Existing TCP connections are encrypted; P2P speed doubles",
        "The router broadcasts all packets to port 80; P2P requires ARP"
      ],
      "answer": 0,
      "explanation": "L'épuisement des ports empêche d'ouvrir de nouvelles connexions sortantes (solution : plusieurs IP publiques). En P2P, les hôtes derrière NAT ne sont pas joignables directement et nécessitent du NAT traversal (STUN/relay).",
      "source": "Computer Networks 1 Exam (28/01/2025, Q4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "VLSM Subnetting",
      "question": "Using VLSM on `192.168.0.0/22` for Subnet A (≥60 hosts), Subnet B (≥30 hosts), Subnet C (≥12 hosts), and Subnet D (≥6 hosts), what are the correct subnet prefix lengths in order A, B, C, D?",
      "options": [
        "/25, /26, /27, /28",
        "/26, /27, /28, /29",
        "/26, /26, /28, /30",
        "/24, /25, /26, /27"
      ],
      "answer": 1,
      "explanation": "60 hôtes -> 64 adresses (/26) ; 30 hôtes -> 32 adresses (/27) ; 12 hôtes -> 16 adresses (/28) ; 6 hôtes -> 8 adresses (/29).",
      "source": "Computer Networks 1 Exam (28/01/2025, Q5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "IP Network Layer",
      "question": "What is the purpose of the IP `Time-to-Live` (TTL) field and how do routers modify it?",
      "options": [
        "It measures round-trip time in milliseconds; routers add their processing delay",
        "It prevents packets from circulating indefinitely in routing loops; each router decrements TTL by 1 and drops the packet if TTL reaches 0",
        "It sets the TCP retransmission timeout; routers double it on congestion",
        "It defines Ethernet frame size; routers fragment when TTL < 64"
      ],
      "answer": 1,
      "explanation": "Le champ TTL limite la durée de vie d'un datagramme IP pour éviter les boucles infinies : chaque routeur le décrémente de 1 et rejette le paquet (ICMP Time Exceeded) s'il atteint 0.",
      "source": "Networks 1 TD (15/01/2025, Q3.c)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Routing Algorithms",
      "question": "When scaling a multi-router network for future growth, why is Link-State Routing (OSPF) generally preferred over Distance-Vector Routing (RIP)?",
      "options": [
        "OSPF converges faster, avoids count-to-infinity routing loops via global topology view, and scales better with hierarchical areas",
        "RIP has faster convergence and full global topology awareness",
        "OSPF uses less memory and never floods link-state advertisements",
        "RIP supports hierarchical areas while OSPF is limited to 15 hops"
      ],
      "answer": 0,
      "explanation": "OSPF (état des liens) offre une convergence rapide, une vue globale sans boucle de routage (pas de count-to-infinity) et une meilleure scalabilité par aires par rapport à RIP.",
      "source": "Computer Networks 1 Retake Exam (27/06/2025, Q1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "TCP State Machine",
      "question": "In a TCP state diagram showing `FIN_WAIT_1 --(FIN)--> FIN_WAIT_2 --(ACK)--> TIME_WAIT`, what is incorrect about these transitions?",
      "options": [
        "Nothing is incorrect; FIN always precedes ACK",
        "The labels are swapped: `FIN_WAIT_1` transitions to `FIN_WAIT_2` upon receiving `ACK`, and `FIN_WAIT_2` transitions to `TIME_WAIT` upon receiving `FIN`",
        "`FIN_WAIT_2` transitions directly to `ESTABLISHED`",
        "`TIME_WAIT` occurs before `FIN_WAIT_1`"
      ],
      "answer": 1,
      "explanation": "Lors de la fermeture active TCP, l'envoi du FIN place l'hôte en FIN_WAIT_1 ; la réception de l'ACK le fait passer en FIN_WAIT_2, puis la réception du FIN pair le fait passer en TIME_WAIT.",
      "source": "Computer Networks 1 Retake Exam (27/06/2025, Q3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Reliable Data Transfer (Go-Back-N)",
      "question": "In the Go-Back-N pseudocode below, which line(s) contain protocol errors?",
      "code": "on timeout:\n  resend pkt[base]\n  restart timer\n\n// Receiver\non pkt[n] arrival:\n  if n == expectedseqnum:\n    deliver data; send ACK[n]; expectedseqnum++\n  else:\n    resend ACK[n]",
      "options": [
        "Sender `on timeout`: `resend pkt[base]` only resends one packet instead of all unacknowledged packets `base..nextseqnum-1`",
        "Receiver `else`: `resend ACK[n]` acknowledges the wrong packet instead of sending cumulative `ACK[expectedseqnum - 1]`",
        "Receiver `if`: `expectedseqnum++` should not increment on in-order delivery",
        "Sender `on timeout`: `restart timer` should never be called"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "En Go-Back-N, le timeout doit réémettre toute la fenêtre non acquittée [base..nextseqnum-1], et le récepteur doit renvoyer ACK[expectedseqnum - 1] (acquittement cumulatif) en cas de paquet hors séquence.",
      "source": "Computer Networks 1 Retake Exam (27/06/2025, Q4)",
      "isGenerated": false,
      "difficulty": 3
    }
  ],
  "programming_3": [
    {
      "type": "multi",
      "unit": "Fundamentals (Threads & Processes)",
      "question": "What is true about threads and processes? (Check all true statements)",
      "options": [
        "Each thread has its own separate memory space.",
        "Each process has its own separate memory space.",
        "Threads (of the same process) share the same memory space.",
        "Distinct processes share the same memory space."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Chaque processus possède son propre espace mémoire isolé, tandis que les threads d'un même processus partagent le même espace mémoire.",
      "source": "Programming 3 Exam 2021 (Q2) / Exam 21/01/2025 (Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Fundamentals (MVC)",
      "question": "What is true about MVC?",
      "options": [
        "In MVC, the C stands for Code.",
        "In MVC, the M stands for Multiple.",
        "In MVC, the M stands for Machine.",
        "In MVC, the V stands for View."
      ],
      "answer": 3,
      "explanation": "MVC signifie Model-View-Controller : M = Model (données), V = View (représentation), C = Controller (gestion des événements utilisateur).",
      "source": "Programming 3 Exam 2021 (Q1) / Exam 21/01/2025 (Q3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Swing & Concurrency",
      "question": "What problem occurs in the following Swing code, and how should it be improved?",
      "code": "JButton B = new JButton(\"compute\");\nB.addActionListener(new ActionListener() {\n  public void actionPerformed(ActionEvent e) {\n    long a = 1;\n    for (long i = 0; i < 10000000000L; i++) { a = a + getData(); }\n    System.out.println(a);\n  }\n});",
      "options": [
        "Compilation error because ActionListener has two methods",
        "The long loop runs on the Event Dispatch Thread (EDT), freezing the GUI; move the computation to a worker thread / SwingWorker",
        "System.out.println cannot be called inside actionPerformed",
        "getData() requires a KeyListener instead of an ActionListener"
      ],
      "answer": 1,
      "explanation": "actionPerformed s'exécute dans l'EDT (thread UI). Une boucle très longue bloque le rafraîchissement et la réactivité de l'interface ; il faut déléguer le calcul à un thread travailleur (SwingWorker).",
      "source": "Programming 3 Exam (21/01/2025, Q2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Swing & MVC",
      "question": "What do you know about Swing components and models? (MVC)",
      "options": [
        "The model of a JList is a BoundedRangeModel.",
        "The model of a JSlider is a ButtonModel.",
        "The model of a JList is a ListModel.",
        "The model of a JTextField is a ButtonModel."
      ],
      "answer": [
        2
      ],
      "explanation": "JList utilise ListModel (et ListSelectionModel). JSlider utilise BoundedRangeModel et JTextField utilise Document.",
      "source": "Programming 3 Exam 2021 (Q3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Swing Actions & Listeners",
      "question": "What is true about Swing Actions and ActionListeners?",
      "options": [
        "A single ActionListener can be attached to several components.",
        "An ActionListener is a class.",
        "An ActionListener is an interface.",
        "An ActionListener can provide the keystroke for an action."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "ActionListener est une interface qu'on peut attacher à plusieurs composants. C'est Action (et non ActionListener) qui centralise texte, icône, raccourci clavier (keystroke) et état activé.",
      "source": "Programming 3 Exam 2021 (Q4) / Exam 21/01/2025 (Q4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Swing Actions",
      "question": "When is it advantageous to use a Swing `Action` instead of a plain `ActionListener`?",
      "options": [
        "When you want to run heavy computations in the background",
        "When the same operation (e.g., Paste) is triggered by multiple UI elements (toolbar button, menu item, keystroke) and must share label, icon, and enabled state",
        "When you need to draw custom graphics with Canvas",
        "When creating a top-level window"
      ],
      "answer": 1,
      "explanation": "Une Action étend ActionListener tout en centralisant le texte, l'icône, le raccourci et l'état enabled/disabled pour plusieurs composants déclenchant la même commande.",
      "source": "Programming 3 Exam (21/01/2025, Q4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Swing Concurrency",
      "question": "Assume `/*code1*/` and `/*code2*/` represent executable Swing code. What can you say about their execution?",
      "code": "public static void main(String[] args) {\n  SwingUtilities.invokeLater(new Runnable() {\n    public void run() { /*code1*/ }\n  });\n  /*code2*/\n}",
      "options": [
        "/*code2*/ will only be executed once /*code1*/ has finished.",
        "/*code1*/ can start running while /*code2*/ is running.",
        "/*code1*/ is executed in the UI Thread (Event Dispatching Thread).",
        "/*code1*/ will always be executed before /*code2*/."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "invokeLater planifie /*code1*/ de façon asynchrone dans l'Event Dispatching Thread et rend immédiatement la main à main() qui exécute /*code2*/ en parallèle.",
      "source": "Programming 3 Exam 2021 (Q5) / Exam 21/01/2025 (Q5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Swing Components & Models",
      "question": "In Swing, which of the following statements are true?",
      "options": [
        "One can attach two instances of BoundedRangeModel to a single JSlider.",
        "A JFrame corresponds to a window.",
        "One can have three JSliders use a single instance of BoundedRangeModel.",
        "A JFrame corresponds to a menubar."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Un JFrame représente une fenêtre de premier niveau, et plusieurs JSlider peuvent partager une même instance de BoundedRangeModel (alors qu'un JSlider n'accepte qu'un seul BoundedRangeModel).",
      "source": "Programming 3 Exam 2021 (Q6) / Exam 21/01/2025 (Q6)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Swing Listeners",
      "question": "In Swing, all components provide the exact same set of listeners.",
      "answer": false,
      "explanation": "Faux : certains listeners (MouseListener, KeyListener) sont communs à tous les composants, mais d'autres (ActionListener, ChangeListener, ListSelectionListener) sont spécifiques à certains composants.",
      "source": "Programming 3 Exam (21/01/2025, Q6.iv)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Android Activities & Fragments",
      "question": "In Android, what is true about Activities and Fragments?",
      "options": [
        "Multiple Fragments can be on one screen at once.",
        "Only one Fragment can be on the screen at a time.",
        "In the lifecycle of an Activity there is a method onDraw(...).",
        "The lifecycle of an Activity ends with the method onStop(...)."
      ],
      "answer": [
        0
      ],
      "explanation": "Une Activity peut afficher plusieurs Fragments simultanément sur un grand écran. onDraw appartient à View (pas Activity), et le cycle de vie d'une Activity se termine par onDestroy().",
      "source": "Programming 3 Exam 2021 (Q7)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "match",
      "unit": "Android Project Structure",
      "question": "Match each file in an Android Studio project with the kind of information it contains:",
      "pairs": [
        [
          "AndroidManifest.xml",
          "App metadata, declared components, permissions, and intent filters"
        ],
        [
          "MainActivity.java",
          "Java code and lifecycle logic of the main screen"
        ],
        [
          "activity_main.xml",
          "XML layout hierarchy of Views and ViewGroups"
        ],
        [
          "strings.xml",
          "Externalized text resources supporting app localization"
        ]
      ],
      "explanation": "Le manifest décrit l'app et ses permissions ; MainActivity gère la logique ; activity_main.xml définit l'interface et strings.xml centralise les chaînes traduisibles.",
      "source": "Programming 3 Exam (21/01/2025, Q7 & Q10)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Android Intents",
      "question": "In Android, what do you know about Intents?",
      "options": [
        "One cannot pass parameters using an Intent.",
        "An implicit Intent is used to launch a specific Activity.",
        "An explicit Intent is used to launch an a priori unknown Activity determined by the system.",
        "An explicit Intent is used to launch a specific Activity."
      ],
      "answer": 3,
      "explanation": "Un Intent explicite cible une classe d'Activity précise de l'application, tandis qu'un Intent implicite déclare une action générale résolue par le système. Les deux peuvent transporter des paramètres (extras).",
      "source": "Programming 3 Exam 2021 (Q8) / Exam 21/01/2025 (Q8)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Android AsyncTask",
      "question": "What do you know about AsyncTasks in Android?",
      "options": [
        "An AsyncTask can be used to execute a Task in the background.",
        "An AsyncTask is a Timer.",
        "The function execute(...) is executed in the Worker Thread.",
        "The function publishProgress(...) is executed in the Worker Thread."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "AsyncTask exécute doInBackground() en arrière-plan (Worker Thread), d'où l'on appelle publishProgress(...) pour déclencher onProgressUpdate(...) sur le thread UI. execute(...) est appelé depuis le thread UI.",
      "source": "Programming 3 Exam 2021 (Q9)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "multi",
      "unit": "Android Files & Resources",
      "question": "What do you know about the various files in an Android app?",
      "options": [
        "Permissions for an app are defined in the manifest file.",
        "The string.xml file contains text data that is used in the app.",
        "The layout of an activity can be defined in an XML file.",
        "Permissions for an app are defined in the string.xml file."
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Les permissions sont déclarées dans AndroidManifest.xml, les textes dans strings.xml et la mise en page dans les fichiers XML de layout.",
      "source": "Programming 3 Exam 2021 (Q10)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Android Activity Lifecycle & Views",
      "question": "In an Android Activity's `onCreate(Bundle savedInstanceState)` method, what does `setContentView(R.layout.activity_main)` followed by `findViewById(R.id.euros)` do?",
      "options": [
        "Compiles the XML layout into an APK and starts a worker thread",
        "Loads/inflates the XML view hierarchy into the Activity and retrieves a reference to the View with id `euros`",
        "Saves the EditText value into SharedPreferences",
        "Registers an implicit intent filter in AndroidManifest.xml"
      ],
      "answer": 1,
      "explanation": "setContentView instancie la hiérarchie de vues définie dans le layout XML pour l'activité, et findViewById permet d'obtenir la référence d'un composant par son identifiant.",
      "source": "Programming 3 Exam (21/01/2025, Q9)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Android Localization",
      "question": "Translating an Android app from English to French is difficult because every UI string must be hardcoded in Java Activity classes.",
      "answer": false,
      "explanation": "Faux : les chaînes de texte sont externalisées dans des fichiers XML de ressources (`strings.xml`) par langue/région, et Android charge automatiquement celui correspondant à la locale de l'appareil.",
      "source": "Programming 3 Exam (21/01/2025, Q10)",
      "isGenerated": false,
      "difficulty": 1
    }
  ],
  "software_engineering": [
    {
      "type": "mcq",
      "unit": "DevOps",
      "question": "What does the term 'DevOps' refer to in software engineering?",
      "options": [
        "A database management system for cloud servers",
        "A set of practices combining software development (Dev) and IT operations (Ops) to shorten the SDLC and time-to-market while ensuring high quality",
        "A strict waterfall methodology without automated testing",
        "A Java framework for mocking dependencies"
      ],
      "answer": 1,
      "explanation": "DevOps réunit le développement (Dev) et les opérations IT (Ops) afin de réduire le cycle de livraison (time-to-market) tout en maintenant une haute qualité logicielle.",
      "source": "SE Exam 2021 (Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "SDLC Phases",
      "question": "What is the correct chronological order (earliest to latest) of the commonly used phases in the software development process?",
      "options": [
        "Requirements Analysis -> Feasibility study -> Implementation -> Design -> Testing -> Maintenance",
        "Feasibility study and planning -> Requirements Analysis -> Design -> Implementation -> Testing -> Deployment, Operation, Maintenance",
        "Design -> Feasibility study -> Requirements Analysis -> Testing -> Implementation -> Deployment",
        "Feasibility study -> Design -> Requirements Analysis -> Implementation -> Deployment -> Testing"
      ],
      "answer": 1,
      "explanation": "L'ordre classique va de l'étude de faisabilité et planification, puis analyse des besoins, conception, implémentation, tests, jusqu'au déploiement et à la maintenance.",
      "source": "SE Exam 2021 (Q2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Feasibility Study",
      "question": "Which of the following questions are treated in a software project feasibility study?",
      "options": [
        "Project scope, technical feasibility, and expected benefits",
        "Expected costs, timetable, and resource availability",
        "Risk analysis",
        "Detailed unit test assertions for every class"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Une étude de faisabilité examine le périmètre, la faisabilité technique et les bénéfices, les coûts, le calendrier, les ressources disponibles et l'analyse des risques.",
      "source": "SE Exam 2021 (Q3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "UI Design (Mockups & Wireframes)",
      "question": "What is the main difference between a Mockup and a Wireframe?",
      "options": [
        "A mockup is a fully working backend prototype, while a wireframe is production code",
        "A mockup provides visual details (colors, typography) looking like the final UI, whereas a wireframe is a low-fidelity skeletal blueprint with placeholders",
        "A wireframe includes colors and final fonts, whereas a mockup has only boxes",
        "There is no difference; both terms are strict synonyms"
      ],
      "answer": 1,
      "explanation": "Le wireframe est un schéma squelettique basse fidélité centré sur la disposition des éléments, tandis que le mockup intègre les détails visuels (couleurs, typographie) sans logique fonctionnelle.",
      "source": "SE Exam 2021 (Q4)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Process Models (Waterfall)",
      "question": "What is the core difference between the classic Waterfall model and the Modified Waterfall model?",
      "options": [
        "Modified Waterfall skips the testing phase",
        "In Modified Waterfall, feedback is given at the end of each phase and going back to previous phases is allowed",
        "Classic Waterfall allows parallel execution of all phases simultaneously",
        "Modified Waterfall forbids documentation"
      ],
      "answer": 1,
      "explanation": "Contrairement au modèle en cascade strictement séquentiel, la version modifiée autorise les retours en arrière grâce au feedback en fin de chaque phase.",
      "source": "SE Exam 2021 (Q5)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Process Models (Iterative)",
      "question": "What is the core idea of 'Iterative development'?",
      "options": [
        "Completing 100% of requirements and design before writing a single line of code",
        "Developing a system through repeated cycles of prototyping, testing, analyzing, and refining",
        "Deploying directly to production without testing",
        "Using a single monolithic commit at the end of the project"
      ],
      "answer": 1,
      "explanation": "Le développement itératif construit et affine le système par cycles répétés de prototypage, test, analyse et amélioration.",
      "source": "SE Exam 2021 (Q6)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Agile Methodologies",
      "question": "Match each Agile methodology with its core characteristics:",
      "pairs": [
        [
          "Scrum",
          "Lightweight heuristic framework with self-organizing cross-functional teams tackling complex products"
        ],
        [
          "Kanban",
          "Lean method visualizing work items on a board to balance demand/capacity and manage bottlenecks incrementally"
        ]
      ],
      "explanation": "Scrum repose sur l'auto-organisation et les itérations sur des produits complexes ; Kanban (issu de Toyota) visualise les tâches sur un tableau pour limiter le travail en cours.",
      "source": "SE Exam 2021 (Q7)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Continuous Integration",
      "question": "What is Continuous Integration (CI), and which practice is essential to realize it?",
      "options": [
        "Merging code manually once a month without running tests",
        "Automating build and running all tests on every commit so problematic commits are immediately caught and only error-free commits reach the main branch",
        "Using Docker instead of Git for version control",
        "Writing UI mockups after deployment"
      ],
      "answer": 1,
      "explanation": "L'intégration continue automatise la compilation et l'exécution des tests à chaque commit séparé ; la branche principale n'accepte que les commits sans erreur.",
      "source": "SE Exam 2021 (Q8)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Containers & Docker",
      "question": "What is Docker and why is it important in software engineering?",
      "options": [
        "A static code analysis tool for Java",
        "A platform to package and run applications inside isolated containers, ensuring consistent execution and testing without harming the host environment",
        "A browser automation tool for UI tests",
        "A replacement for JUnit assertions"
      ],
      "answer": 1,
      "explanation": "Docker empaquette l'application et ses dépendances dans un conteneur isolé, facilitant les tests reproductibles sans perturber la machine hôte.",
      "source": "SE Exam 2021 (Q9)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Version Control (Git)",
      "question": "What are branches in Git and how are they typically used?",
      "options": [
        "Encrypted backups stored only on the central server",
        "Independent lines of development allowing developers to add features in isolation without disturbing the main codebase",
        "Automatic test suites run before compilation",
        "Containers used to isolate OS kernels"
      ],
      "answer": 1,
      "explanation": "Les branches Git offrent des lignes de développement indépendantes permettant à plusieurs développeurs de travailler isolément sans affecter le code principal.",
      "source": "SE Exam 2021 (Q10)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Software Engineering Tools",
      "question": "Which of the following statements about software engineering tools are true?",
      "options": [
        "SonarQube is a tool that helps to guarantee code quality and security.",
        "Gerrit is an automatic debugging software.",
        "Maven is a more modern replacement for Git.",
        "Maven and Gradle have a similar functionality.",
        "Mockito does not realize UI mockups."
      ],
      "answer": [
        0,
        3,
        4
      ],
      "explanation": "SonarQube analyse la qualité/sécurité, Maven et Gradle sont des outils de build/dépendances similaires (pas des remplaçants de Git), Gerrit sert à la revue de code, et Mockito crée des mocks de test (pas des mockups UI).",
      "source": "SE Exam 2021 (Q11)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Testing (Selenium)",
      "question": "What is the main use case for Selenium?",
      "options": [
        "Creating mock Java interfaces in unit tests",
        "Automating web browser interactions to simulate user behavior for web application testing",
        "Managing Git branches and pull requests",
        "Packaging applications into lightweight Linux containers"
      ],
      "answer": 1,
      "explanation": "Selenium est une suite d'automatisation de navigateurs web simulant des scénarios utilisateurs (clics, saisie, attentes) pour tester les applications web.",
      "source": "SE Exam 2021 (Q12)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Testing (JUnit)",
      "question": "What is the typical usage of JUnit?",
      "options": [
        "Testing individual Java classes/units in isolation without needing to run the entire project",
        "Designing low-fidelity wireframes",
        "Orchestrating Docker containers in production",
        "Automating web browser clicks"
      ],
      "answer": 0,
      "explanation": "JUnit est un framework de tests unitaires Java permettant de vérifier le comportement de chaque classe/méthode isolément.",
      "source": "SE Exam 2021 (Q13)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Testing (Mockito)",
      "question": "Why is Mockito useful and in what context is it typically used?",
      "options": [
        "To draw high-fidelity UI mockups for client approval",
        "To create dummy/mock implementations of external dependencies in unit tests, define their outputs, and verify interactions with the class under test",
        "To replace Git branching during Continuous Integration",
        "To measure code coverage in SQL databases"
      ],
      "answer": 1,
      "explanation": "Mockito simplifie les tests unitaires de classes ayant des dépendances externes en créant des objets simulacres (mocks) dont on contrôle les retours et vérifie les appels.",
      "source": "SE Exam 2021 (Q14)",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "web_development": [
    {
      "type": "match",
      "unit": "HTML Elements",
      "question": "Match each HTML element with its purpose:",
      "pairs": [
        [
          "<meta>",
          "Provides document metadata (charset, viewport, description) not rendered on the page"
        ],
        [
          "<section>",
          "Defines a thematic grouping of content, typically with a heading"
        ],
        [
          "<article>",
          "Represents self-contained, independently distributable content (e.g., blog post)"
        ],
        [
          "<input type=\"checkbox\">",
          "Creates a toggleable box allowing multiple independent selections in a form"
        ]
      ],
      "explanation": "<meta> contient les métadonnées, <section> regroupe un thème, <article> encapsule un contenu autonome, et checkbox permet des sélections multiples.",
      "source": "Web Development Exam Trial (09/11/2024, Section 1 Q2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "HTML Structure",
      "question": "Which HTML structure is standard for a semantic navigation bar containing a list of links ('Home', 'About', 'Contact')?",
      "options": [
        "<header><p><a href='#'>Home</a></p></header>",
        "<nav><ul><li><a href='#'>Home</a></li><li><a href='#'>About</a></li><li><a href='#'>Contact</a></li></ul></nav>",
        "<section><meta href='#'>Home</meta></section>",
        "<article><input type='link' value='Home'></article>"
      ],
      "answer": 1,
      "explanation": "Une barre de navigation sémantique utilise la balise <nav> contenant une liste <ul> avec des éléments <li> et des liens <a>.",
      "source": "Web Development Exam Trial (09/11/2024, Section 1 Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "CSS Styling & Selectors",
      "question": "In CSS, how do you arrange list items horizontally inside `nav ul li` and change link color to light blue on mouse hover?",
      "options": [
        "nav ul li { display: block; } and nav ul li a:active { color: lightblue; }",
        "nav ul li { display: inline; } and nav ul li a:hover { color: lightblue; }",
        "nav ul li { list-style: horizontal; } and nav ul li a:focus { background: lightblue; }",
        "nav ul li { float: center; } and nav ul li a:visited { color: lightblue; }"
      ],
      "answer": 1,
      "explanation": "display: inline (ou flex sur ul) place les éléments <li> côte à côte, et la pseudo-classe :hover cible le lien lors du survol par la souris.",
      "source": "Web Development Exam Trial (09/11/2024, Section 2 Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "CSS Concepts",
      "question": "What is CSS Flexbox (`display: flex`) primarily used for?",
      "options": [
        "A 1D layout model for aligning and distributing space among items in a row or column",
        "Defining conditional stylesheets based on screen resolution",
        "Selecting elements based on their DOM interaction state",
        "Encrypting form inputs before HTTP submission"
      ],
      "answer": 0,
      "explanation": "Flexbox est un modèle de mise en page unidimensionnel (ligne ou colonne) facilitant l'alignement et la répartition de l'espace entre éléments.",
      "source": "Web Development Exam Trial (09/11/2024, Section 2 Q2.1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "CSS Concepts",
      "question": "What is a CSS pseudo-class (such as `:hover`, `:focus`, or `:first-child`)?",
      "options": [
        "A JavaScript class instantiated inside React",
        "A keyword added to a selector that specifies a special state or structural position of the selected element",
        "An HTML attribute used inside <meta> tags",
        "A rule that applies styles only when printing"
      ],
      "answer": 1,
      "explanation": "Une pseudo-classe (:hover, :nth-child, etc.) permet de styler un élément selon son état ou sa position sans ajouter de classe HTML.",
      "source": "Web Development Exam Trial (09/11/2024, Section 2 Q2.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "CSS Concepts",
      "question": "What is the role of a CSS Media Query (e.g., `@media (max-width: 768px) { ... }`)?",
      "options": [
        "To embed audio and video files directly in CSS",
        "To apply CSS rules conditionally depending on viewport dimensions or device characteristics for responsive design",
        "To query a SQL database from the browser",
        "To validate JavaScript form inputs"
      ],
      "answer": 1,
      "explanation": "Les media queries adaptent les styles CSS selon la taille de l'écran ou les caractéristiques de l'appareil (design responsive).",
      "source": "Web Development Exam Trial (09/11/2024, Section 2 Q2.3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "JavaScript DOM & Forms",
      "question": "In `validateForm()`, after `const name = document.getElementById(\"name\").value;`, which condition properly checks that the name field is not empty (ignoring whitespace)?",
      "options": [
        "if (name.length > 0) alert(\"Name is required!\");",
        "if (name.trim() === \"\") alert(\"Name is required!\"); else alert(\"Form submitted successfully!\");",
        "if (name == null) alert(\"Form submitted successfully!\");",
        "if (!document.getElementById(\"name\")) alert(\"Name is required!\");"
      ],
      "answer": 1,
      "explanation": "La propriété .value renvoie une chaîne ; name.trim() === \"\" vérifie qu'elle n'est ni vide ni composée uniquement d'espaces.",
      "source": "Web Development Exam Trial (09/11/2024, Section 3 Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "JavaScript Scope",
      "question": "What will be the console output of the following JavaScript code snippet?",
      "code": "function testScope() {\n  let x = 10;\n  if (true) {\n    let x = 20;\n    console.log(x);\n  }\n  console.log(x);\n}\ntestScope();",
      "options": [
        "20 then 20",
        "10 then 10",
        "20 then 10",
        "ReferenceError"
      ],
      "answer": 2,
      "explanation": "let a une portée de bloc (block scope) : le let x = 20 interne masque le x externe uniquement dans le bloc if (affiche 20), puis le console.log externe affiche 10.",
      "source": "Web Development Exam Trial (09/11/2024, Section 3 Q2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "JavaScript Fundamentals",
      "question": "What is the key difference between `let` and `var` in JavaScript?",
      "options": [
        "`let` is function-scoped and hoisted as undefined, while `var` is block-scoped",
        "`let` is block-scoped (with Temporal Dead Zone before declaration), whereas `var` is function-scoped and hoisted as undefined",
        "`var` creates immutable constants, while `let` allows reassignment",
        "There is no difference between `let` and `var`"
      ],
      "answer": 1,
      "explanation": "let est limité au bloc {} (et non accessible avant sa déclaration), alors que var a une portée de fonction et est hissé (hoisted) avec la valeur undefined.",
      "source": "Web Development Exam Trial (09/11/2024, Section 3 Q3.1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "JavaScript Functions",
      "question": "How do Arrow functions differ from Regular functions in JavaScript?",
      "options": [
        "Arrow functions have their own dynamic `this` binding, while regular functions inherit lexical `this`",
        "Arrow functions do not have their own `this` (they capture lexical `this` from the enclosing scope), lack `arguments`, and cannot be called with `new`",
        "Regular functions cannot return objects",
        "Arrow functions cannot take parameters"
      ],
      "answer": 1,
      "explanation": "Une fonction fléchée hérite du `this` lexical de son contexte englobant, ne possède pas son propre objet `arguments` et ne peut pas servir de constructeur.",
      "source": "Web Development Exam Trial (09/11/2024, Section 3 Q3.2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "JavaScript Operators",
      "question": "What is the difference between `==` and `===` in JavaScript?",
      "options": [
        "`==` checks strict equality of type and value, while `===` converts types first",
        "`==` performs type coercion before comparing values, whereas `===` (strict equality) requires both value and type to match without coercion",
        "`===` only works for numbers",
        "`==` assigns a value while `===` compares"
      ],
      "answer": 1,
      "explanation": "`==` effectue une conversion implicite de type (ex: 5 == '5' est vrai), tandis que `===` compare la valeur et le type sans conversion (5 === '5' est faux).",
      "source": "Web Development Exam Trial (09/11/2024, Section 3 Q3.3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "JavaScript Operators",
      "question": "In JavaScript, the expression `0 == \"0\"` evaluates to `true`, whereas `0 === \"0\"` evaluates to `false`.",
      "answer": true,
      "explanation": "Vrai : `==` convertit la chaîne \"0\" en nombre 0, tandis que `===` compare un number et un string et renvoie false.",
      "source": "Web Development Exam Trial (09/11/2024, Section 3 Q3.3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "React State & Events",
      "question": "In the `SubjectSelector` React component below, how should `handleChange` be completed to update state AND log the selected subject when the dropdown changes?",
      "code": "function SubjectSelector() {\n  const [subject, setSubject] = useState(\"\");\n  const handleChange = (e) => {\n    setSubject(e.target.value);\n    // missing line\n  };\n  return (\n    <select onChange={handleChange} value={subject}>\n      <option value=\"HTML\">HTML</option>\n    </select>\n  );\n}",
      "options": [
        "console.log(subject);",
        "console.log(e.target.value);",
        "this.state.subject = e.target.value;",
        "useState(e.target.value);"
      ],
      "answer": 1,
      "explanation": "Les mises à jour de setSubject étant asynchrones, `subject` vaut encore l'ancienne valeur dans handleChange ; il faut afficher `e.target.value`.",
      "source": "Web Development Exam Trial (09/11/2024, Section 4 Q1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "React Props",
      "question": "What is the purpose of `Props` in React?",
      "options": [
        "Mutable internal variables that trigger re-renders when directly mutated",
        "Read-only inputs passed from a parent component to a child component to pass data or callbacks down the component tree",
        "Global CSS selectors applied by Vite",
        "Lifecycle hooks for asynchronous database queries"
      ],
      "answer": 1,
      "explanation": "Les props (properties) sont des arguments en lecture seule transmis d'un composant parent vers un composant enfant pour le configurer et lui fournir des données.",
      "source": "Web Development Exam Trial (09/11/2024, Section 4 Q2)",
      "isGenerated": false,
      "difficulty": 1
    }
  ]
};

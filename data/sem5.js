/* ==========================================================================
   BinfoLingo — Semestre 5 Question Bank (100% authentic past exams)
   ========================================================================== */
window.BinfoData.questions.s5 = {
  "big_data": [
    {
      "type": "mcq",
      "unit": "Introduction to Big Data",
      "question": "What are the 3V's of Big Data?",
      "options": [
        "Vanquish, Vastness, Verbosity",
        "Variable, Valuable, Verify",
        "Volume, Velocity, Variety",
        "Vacuity, Valance, Valid"
      ],
      "answer": 2,
      "explanation": "Les 3V historiques du Big Data définis dans le cours sont Volume, Velocity (Vélocité) et Variety (Variété).",
      "source": "Exam-Big-Data.pdf (Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Introduction to Big Data",
      "question": "How much is 1 Terabyte?",
      "options": [
        "10^6 bytes",
        "10^9 bytes",
        "10^12 bytes",
        "10^15 bytes"
      ],
      "answer": 2,
      "explanation": "1 Téraoctet (TB) équivaut à 10^12 octets (1 000 000 000 000 bytes).",
      "source": "Exam-Big-Data.pdf (Q2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Introduction to Big Data",
      "question": "Which of these data formats are unstructured?",
      "options": [
        "CSV files",
        "PDF files",
        "SQL databases",
        "Social profiles"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Les fichiers PDF et les profils/publications sur les réseaux sociaux n'ont pas de schéma structurel inhérent, contrairement aux CSV (semi-structurés/tabulaires) et aux bases SQL (structurées).",
      "source": "Exam-Big-Data.pdf (Q3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Relational databases - reminders",
      "question": "What is a database?",
      "options": [
        "a software that can organize collections of data",
        "a software that can run as a managed system service",
        "a software that can query data with the SQL language",
        "a software that can distribute data across a cluster"
      ],
      "answer": 0,
      "explanation": "Une base de données est un logiciel qui organise des collections de données (ex. PostgreSQL, SQLite, MongoDB, Datomic, Neo4j) ; toutes n'utilisent pas SQL, un service système ou un cluster.",
      "source": "Exam-Big-Data.pdf (Q4)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Relational databases - reminders",
      "question": "Which schema constraints can be applied to a relation column?",
      "options": [
        "a type (e.g., integer, string, boolean...)",
        "a file location (e.g., stored in /var/databases/users.sqlite)",
        "a maximum size (e.g. 0 < id < 65535, name < 255 characters)",
        "a referential integrity (e.g., must reference an existing record)"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "Un schéma abstrait les définitions logiques de l'implémentation physique : on peut spécifier type, taille maximale et intégrité référentielle, mais pas l'emplacement fichier.",
      "source": "Exam-Big-Data.pdf (Q5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Relational databases - reminders",
      "question": "What are the goals of database normalization?",
      "options": [
        "to improve data integrity (e.g., an entry should be determined only by its primary key)",
        "to improve query performances by creating column indexes that speed up read accesses",
        "to avoid data anomalies (e.g., when a course is deleted, the lecture must also be deleted)",
        "to reduce data redundancy by preventing the same information to be expressed in multiple rows"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "La normalisation améliore la structure logique (intégrité, suppression des anomalies et de la redondance), souvent au détriment de la performance brute de lecture (les index relèvent du niveau physique).",
      "source": "Exam-Big-Data.pdf (Q6)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Relational databases - reminders",
      "question": "Which of these languages are valid aspects of SQL?",
      "options": [
        "DQL: Data Query Language",
        "DCL: Data Control Language",
        "DDL: Data Definition Language",
        "DTL: Data Transaction Language"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "DQL, DCL, DDL et DTL (ou TCL) sont tous des sous-langages valides de SQL.",
      "source": "Exam-Big-Data.pdf (Q7)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Relational databases - reminders",
      "question": "Which SQLite operator should be used to restrict the maximum number of records returned by a SELECT query?",
      "options": [
        "WHERE",
        "EXCEPT",
        "LIMIT",
        "INTERSECT"
      ],
      "answer": 2,
      "explanation": "LIMIT permet de restreindre le nombre maximal de lignes renvoyées par un SELECT (ex. SELECT name FROM students LIMIT 10).",
      "source": "Exam-Big-Data.pdf (Q8)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Relational databases - internals",
      "question": "Why is it better to store records by attributes / columns (DSM) instead of tuples / rows (NSM)?",
      "options": [
        "to support records with variable sizes",
        "to write intensive application (insert)",
        "to perform data aggregation (e.g., min, avg)",
        "to retrieve a whole record by its primary key (id)"
      ],
      "answer": 2,
      "explanation": "Le stockage en colonnes (DSM) permet de lire rapidement un seul attribut pour effectuer des agrégations (min, avg). Il est moins adapté aux écritures intensives ou à la lecture d'un tuple complet.",
      "source": "Exam-Big-Data.pdf (Q9)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Relational databases - internals",
      "question": "What is the worst case algorithmic complexity of retrieving a single tuple in a relation of size N where there is no index?",
      "options": [
        "O(1) (you can access the tuple in almost an instant)",
        "O(N) (you have to read the whole relation at most once)",
        "O(log N) (you can divide the search space by 2 at each step)",
        "O(N^2) (you have to read the whole relation multiple times)"
      ],
      "answer": 1,
      "explanation": "Sans index, il faut parcourir séquentiellement la relation au pire jusqu'au N-ième élément, soit une complexité O(N).",
      "source": "Exam-Big-Data.pdf (Q10)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Relational databases - internals",
      "question": "Which sentence defines the Durability property of ACID?",
      "options": [
        "Any transaction will bring the database from one valid state to another valid state",
        "If one part of the transaction fails, the entire transaction fails and the database state is left unchanged.",
        "Once a transaction has been committed, it will remain so, even in the event of a power loss, crash or error.",
        "The concurrent execution of transaction results in a state that would be obtained if they were executed serially."
      ],
      "answer": 2,
      "explanation": "La Durabilité (D d'ACID) garantit qu'une transaction validée (committed) reste persistante même en cas de panne ou coupure de courant.",
      "source": "Exam-Big-Data.pdf (Q11)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Relational databases - internals",
      "question": "Which of these relational algebra operators can remove columns from a relation?",
      "options": [
        "UNION",
        "SELECTION",
        "DIFFERENCE",
        "PROJECTION"
      ],
      "answer": 3,
      "explanation": "L'opérateur PROJECTION sélectionne un sous-ensemble de colonnes d'une relation, contrairement à SELECTION qui filtre des lignes.",
      "source": "Exam-Big-Data.pdf (Q12)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Relational databases - internals",
      "question": "Given these two relations: STUDENT(studentid, name, age) with 30 tuples and GRADE(studentid, class, score) with 20 tuples. What is the total number of tuples generated by JOIN(STUDENT, GRADE)?",
      "options": [
        "20",
        "30",
        "50",
        "600"
      ],
      "answer": 3,
      "explanation": "Selon la définition du cours pour JOIN sans prédicat (produit cartésien), |STUDENT| x |GRADE| = 30 x 20 = 600 tuples.",
      "source": "Exam-Big-Data.pdf (Q13)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "NoSQL and NewSQL databases",
      "question": "What are the main benefits of NoSQL databases?",
      "options": [
        "to better support ACID properties and transactions",
        "to support schema and constraints in data definitions",
        "to improve read/write performance through horizontal scaling",
        "to partition records across multiple computers (i.e., clusters)"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "NoSQL vise avant tout à améliorer les performances et la scalabilité en lecture/écriture par mise à l'échelle horizontale et partitionnement des données sur des clusters.",
      "source": "Exam-Big-Data.pdf (Q14)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "NoSQL and NewSQL databases",
      "question": "Which sentence defines the Availability property of the CAP theorem?",
      "options": [
        "Availability is not a property of the CAP theorem",
        "all clients have the same view of the data at any time",
        "the system has to continue working even under arbitrary partitions",
        "every request to a non-failed node must result in a correct response"
      ],
      "answer": 3,
      "explanation": "Dans le théorème CAP, la disponibilité (Availability) signifie que chaque requête reçue par un nœud non défaillant doit recevoir une réponse (sans erreur).",
      "source": "Exam-Big-Data.pdf (Q15)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "NoSQL and NewSQL databases",
      "question": "What is horizontal scaling?",
      "options": [
        "the ability to add commodity hardware to a cluster",
        "the ability to increase the resources of a single server",
        "the ability to stack more servers horizontally on a rack",
        "the ability to extend the number of columns in a relation"
      ],
      "answer": 0,
      "explanation": "La scalabilité horizontale (scale-out) consiste à ajouter des machines standard (commodity hardware) à un cluster, contrairement à la scalabilité verticale.",
      "source": "Exam-Big-Data.pdf (Q16)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "NoSQL and NewSQL databases",
      "question": "What is the data model of a document database such as MongoDB?",
      "options": [
        "single key -> single value",
        "(collection, key) -> value",
        "(row, column, time) -> value",
        "a graph G with vertices V and edges E: G = (V, E)"
      ],
      "answer": 1,
      "explanation": "MongoDB stocke des documents regroupés dans des collections et indexés par une clé primaire : (collection, key) -> value.",
      "source": "Exam-Big-Data.pdf (Q17)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "NoSQL and NewSQL databases",
      "question": "What does this MongoDB query do: student.find({'age': 1}, {}) ?",
      "options": [
        "find the age of all students",
        "find all students whose age is 1",
        "find all students sorted by their age",
        "increment the age of all students by 1"
      ],
      "answer": 1,
      "explanation": "Le premier paramètre {'age': 1} est la clause de sélection (filtre les étudiants dont age == 1) et le second {} est la projection.",
      "source": "Exam-Big-Data.pdf (Q18)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "MapReduce model",
      "question": "What is MapReduce?",
      "options": [
        "a system designed for batch processing",
        "a system designed for streaming processing",
        "a model based on the functional programming paradigm",
        "a framework that supports distributed data processing"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "MapReduce est un modèle inspiré de la programmation fonctionnelle et un framework conçu pour le traitement distribué par lots (batch), et non pour le streaming.",
      "source": "Exam-Big-Data.pdf (Q19)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "MapReduce model",
      "question": "How can a system based on MapReduce scale?",
      "options": [
        "by adding more computers to the cluster",
        "by enforcing ACID properties on transactions",
        "by improving the hardware of existing machines",
        "by switching the execution from CPU to GPU cards"
      ],
      "answer": 0,
      "explanation": "MapReduce passe à l'échelle horizontalement en ajoutant davantage de machines peu coûteuses au cluster.",
      "source": "Exam-Big-Data.pdf (Q20)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "MapReduce model",
      "question": "Which one of these systems has the lowest storage latency?",
      "options": [
        "rack disk",
        "local disk",
        "local DRAM",
        "datacenter DRAM"
      ],
      "answer": 2,
      "explanation": "La mémoire vive locale (local DRAM) offre la latence d'accès la plus faible devant la DRAM distante et les disques.",
      "source": "Exam-Big-Data.pdf (Q21)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "MapReduce model",
      "question": "What is the goal of the Reduce function in MapReduce?",
      "options": [
        "to apply a function on every element of a collection",
        "to group values in a collection that are identified by a key",
        "to accumulate a result from a collection with a given function",
        "to remove every element when the output of a predicate function is true"
      ],
      "answer": 2,
      "explanation": "La fonction Reduce agrège/accumule les valeurs associées à une même clé à l'aide d'une fonction (ex. addition).",
      "source": "Exam-Big-Data.pdf (Q22)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "MapReduce model",
      "question": "Which map function should be used to count the total number of characters in a collection of words?",
      "options": [
        "lambda word: [word, 1]",
        "lambda word: ['cnt', 1]",
        "lambda word: [word, len(word)]",
        "lambda word: ['cnt', len(word)]"
      ],
      "answer": 3,
      "explanation": "Il faut associer la longueur de chaque mot (len(word)) à une clé commune ('cnt') afin que le Reduce puisse sommer toutes les longueurs.",
      "source": "Exam-Big-Data.pdf (Q23)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Hadoop and Spark",
      "question": "What are the main improvements of Spark over Hadoop?",
      "options": [
        "Spark can retain intermediate results in RAM",
        "Spark can process very large datasets in parallel",
        "Spark can work with a cluster of computers instead of a single computer",
        "Spark provides convenient functions such as filter, flatmap, and takeSample"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Hadoop gère déjà les clusters et le parallélisme ; Spark apporte surtout la conservation des résultats intermédiaires en RAM et une API haut niveau riche (filter, flatmap, takeSample).",
      "source": "Exam-Big-Data.pdf (Q24)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Hadoop and Spark",
      "question": "What are the properties of a Resilient Distributed Dataset (RDD)?",
      "options": [
        "mutable (can be changed)",
        "can be processed in parallel",
        "represents a collection of data",
        "can be distributed across multiple computers"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explanation": "Un RDD est une collection de données immuable (non mutable) distribuée sur plusieurs machines et traitée en parallèle.",
      "source": "Exam-Big-Data.pdf (Q25)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Hadoop and Spark",
      "question": "Which types of operation can be performed on a RDD?",
      "options": [
        "actions",
        "extractions",
        "visualizations",
        "transformations"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Sur un RDD, on effectue des transformations (paresseuses, créant un nouveau RDD comme filter) et des actions (déclenchant le calcul et produisant un résultat comme take).",
      "source": "Exam-Big-Data.pdf (Q26)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Hadoop and Spark",
      "question": "What is the correct definition of Lazy Evaluation?",
      "options": [
        "the system only supports batch processing",
        "the system will not compute unless it has to",
        "the teacher procrastinates to prepare the exam",
        "the system requires a cluster of at least 2 computers"
      ],
      "answer": 1,
      "explanation": "L'évaluation paresseuse (Lazy Evaluation) diffère l'exécution des transformations jusqu'à ce qu'une action exige réellement le résultat.",
      "source": "Exam-Big-Data.pdf (Q27)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Hadoop and Spark",
      "question": "What is the output of map(lambda x: [x, 1]) applied to [\"big data big\"]?",
      "options": [
        "[[\"big data big\", 1]]",
        "[[\"big\", 2], [\"data\", 1]]",
        "[[\"big\", 1], [\"data\", \"1\"], [\"big\", 1]]",
        "The function will raise an error"
      ],
      "answer": 0,
      "explanation": "La liste ne contient qu'une seule chaîne de caractères ; map applique la fonction à cet unique élément sans le découper.",
      "source": "Exam-Big-Data.pdf (Q28)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Datalog model",
      "question": "Which information are required to represent a fact?",
      "options": [
        "an entity (e.g. Bob)",
        "an attribute (e.g., loves)",
        "a value (e.g., pizza)",
        "a time stamp (e.g., today at 10am)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "Dans le modèle Datalog/Datomic du cours, un fait (datom) comprend une entité, un attribut, une valeur et un horodatage (timestamp).",
      "source": "Exam-Big-Data.pdf (Q29)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Datalog model",
      "question": "Which types of transaction are supported by Datalog systems?",
      "options": [
        "add a fact",
        "update a fact",
        "delete a fact",
        "retract a fact"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Les faits sont immuables : on ne peut ni les modifier ni les supprimer, seulement ajouter un fait ou rétracter (retract) un fait qui n'est plus vrai.",
      "source": "Exam-Big-Data.pdf (Q30)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Datalog model",
      "question": "What does this Datalog clause do: [42 :email ?email] ?",
      "options": [
        "find the list of emails",
        "find the email of a particular person",
        "find the list of persons with 42 emails",
        "find the list of persons with an email attribute"
      ],
      "answer": 1,
      "explanation": "L'entité (42) et l'attribut (:email) étant fixés, la variable logique ?email récupère l'e-mail de la personne d'identifiant 42.",
      "source": "Exam-Big-Data.pdf (Q31)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Distributed streaming",
      "question": "Which concepts are specific to the Actor Model?",
      "options": [
        "methods",
        "messages",
        "mailboxes",
        "asynchronous"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explanation": "Les acteurs communiquent via l'envoi asynchrone de messages placés dans des boîtes aux lettres (mailboxes), et non par appels de méthodes.",
      "source": "Exam-Big-Data.pdf (Q32)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Distributed streaming",
      "question": "Which sentence defines a concurrent execution model?",
      "options": [
        "doing a lot of things at once",
        "dealing with one task after the other",
        "dealing with a lot of tasks at once",
        "maintaining a competition between workers"
      ],
      "answer": 2,
      "explanation": "La concurrence consiste à gérer plusieurs tâches en même temps (en entrelaçant leur exécution), tandis que le parallélisme consiste à en exécuter plusieurs simultanément.",
      "source": "Exam-Big-Data.pdf (Q33)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Distributed streaming",
      "question": "Which of these components are required by a distributed streaming system?",
      "options": [
        "NoSQL databases",
        "Message brokers",
        "Worker processes",
        "MapReduce algorithms"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Un système de streaming distribué repose sur des message brokers (qui stockent et distribuent les messages) et des processus workers qui les traitent.",
      "source": "Exam-Big-Data.pdf (Q34)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Statistics and data analysis",
      "question": "What is the definition of statistics?",
      "options": [
        "the science of creating useful datasets",
        "the science of producing research studies",
        "the science of drawing conclusion from data",
        "the science of creating nice-looking visualization"
      ],
      "answer": 2,
      "explanation": "La statistique est la science permettant de tirer des conclusions et des métriques pertinentes à partir de données.",
      "source": "Exam-Big-Data.pdf (Q35)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Statistics and data analysis",
      "question": "Which of these measures can quantify the centrality of a distribution?",
      "options": [
        "mean",
        "median",
        "standard deviation",
        "inter-quartile range"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "La moyenne (mean) et la médiane (median) mesurent la tendance centrale, alors que l'écart-type et l'écart interquartile mesurent la dispersion.",
      "source": "Exam-Big-Data.pdf (Q36)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Statistics and data analysis",
      "question": "Which of these measures are statistically robust?",
      "options": [
        "mean",
        "median",
        "standard deviation",
        "inter-quartile range"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "La médiane et l'écart interquartile (IQR) sont robustes aux valeurs aberrantes (outliers), contrairement à la moyenne et à l'écart-type.",
      "source": "Exam-Big-Data.pdf (Q37)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Statistics and data analysis",
      "question": "What is the percentile value associated with the 3rd quartile (Q3)?",
      "options": [
        "3",
        "25",
        "66",
        "75"
      ],
      "answer": 3,
      "explanation": "Le troisième quartile (Q3) correspond au 75e centile (75 % des valeurs sont inférieures ou égales à Q3).",
      "source": "Exam-Big-Data.pdf (Q38)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Statistics and data analysis",
      "question": "Which method is used to compute the Pearson-r coefficient?",
      "options": [
        "corr",
        "crosstab",
        "describe",
        "value_counts"
      ],
      "answer": 0,
      "explanation": "La méthode corr() (en pandas) calcule le coefficient de corrélation linéaire de Pearson entre variables.",
      "source": "Exam-Big-Data.pdf (Q39)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Communication and visualization",
      "question": "Which visual attributes can be used to represent nominal/categorical variables?",
      "options": [
        "size",
        "shape",
        "texture",
        "position"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explanation": "La forme (shape), la texture et la position encodent naturellement des catégories nominales, tandis que la taille (size) suggère un ordre ou une grandeur quantitative.",
      "source": "Exam-Big-Data.pdf (Q40)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Communication and visualization",
      "question": "Which problems are linked with the Curse of Dimensionality?",
      "options": [
        "difficult to plot : it is much harder to visualize information",
        "concentration of distances: distances become numerically similar",
        "computer limitation: a dataset can not have more than 3 dimensions",
        "impossible to analyze: no technique can reduce the number of dimensions"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "En haute dimension, la visualisation devient difficile et les distances deviennent numériquement très proches ; des techniques comme la PCA permettent toutefois de réduire les dimensions.",
      "source": "Exam-Big-Data.pdf (Q41)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Communication and visualization",
      "question": "Which one of these plots is commonly used to present the statistical measures of a data distribution?",
      "options": [
        "a bar plot",
        "a box plot",
        "a jitter plot",
        "a contour plot"
      ],
      "answer": 1,
      "explanation": "La boîte à moustaches (box plot) synthétise médiane, quartiles, minimum et maximum d'une distribution.",
      "source": "Exam-Big-Data.pdf (Q42)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Machine Learning: supervised learning",
      "question": "Which of these tasks are associated to Supervised Learning?",
      "options": [
        "clustering",
        "regression",
        "classification",
        "reinforcement learning"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "La régression (valeurs continues) et la classification (classes discrètes) sont des tâches d'apprentissage supervisé ; le clustering est non supervisé.",
      "source": "Exam-Big-Data.pdf (Q43)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Machine Learning: supervised learning",
      "question": "What does the K parameter of the K-Nearest Neighbor algorithm refer to?",
      "options": [
        "the number of centers in the dataset",
        "the number of classes in the dataset",
        "the number of features in the dataset",
        "something independent of the dataset"
      ],
      "answer": 3,
      "explanation": "K est un hyperparamètre choisi indépendamment du jeu de données qui indique combien de plus proches voisins sont pris en compte.",
      "source": "Exam-Big-Data.pdf (Q44)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Machine Learning: supervised learning",
      "question": "Which of these problems are associated with over-fitting?",
      "options": [
        "high bias",
        "high variance",
        "high training error",
        "high testing error"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Le sur-apprentissage (over-fitting) se traduit par une variance élevée et une forte erreur sur le jeu de test (mauvaise généralisation) malgré une faible erreur d'entraînement.",
      "source": "Exam-Big-Data.pdf (Q45)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Machine Learning: supervised learning",
      "question": "What can you change to improve the prediction of a supervised machine learning model?",
      "options": [
        "the target output",
        "the input features",
        "the training algorithm",
        "the programming language"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "On peut améliorer le modèle en modifiant les features d'entrée ou l'algorithme d'entraînement ; changer la cible change le problème et changer de langage n'a pas d'effet sur la prédiction.",
      "source": "Exam-Big-Data.pdf (Q46)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Machine Learning: supervised learning",
      "question": "Which features would you keep to predict the surviving passengers of the Titanic disaster?",
      "options": [
        "passenger age",
        "passenger sex",
        "passenger name",
        "passenger class"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explanation": "L'âge, le sexe et la classe sont des variables prédictives pertinentes, tandis que le nom du passager est trop spécifique/unique pour généraliser.",
      "source": "Exam-Big-Data.pdf (Q47)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Machine learning: unsupervised learning",
      "question": "What is the concept of Feature Pruning?",
      "options": [
        "to remove bad features",
        "to select good features",
        "to create random features",
        "to normalize all features"
      ],
      "answer": 0,
      "explanation": "Le Feature Pruning consiste à supprimer les mauvaises variables (bruitées, aléatoires, valeurs extrêmes/aberrantes).",
      "source": "Exam-Big-Data.pdf (Q48)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Machine learning: unsupervised learning",
      "question": "What are the benefits of normalizing features?",
      "options": [
        "to remove entries that contain outliers",
        "to fill columns that contain missing values",
        "to convert features to human readable numbers",
        "to rescale features so they have the same magnitude"
      ],
      "answer": 3,
      "explanation": "La normalisation remet à l'échelle les variables afin qu'elles aient des ordres de grandeur comparables.",
      "source": "Exam-Big-Data.pdf (Q49)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Machine learning: unsupervised learning",
      "question": "What is the difference between supervised and unsupervised learning?",
      "options": [
        "features are not available in unsupervised learning",
        "algorithms are not available in unsupervised learning",
        "target labels are not available in unsupervised learning",
        "human supervision is not available in unsupervised learning"
      ],
      "answer": 2,
      "explanation": "Contrairement à l'apprentissage supervisé, l'apprentissage non supervisé ne dispose pas d'étiquettes cibles (target labels) pour l'entraînement.",
      "source": "Exam-Big-Data.pdf (Q50)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Machine learning: unsupervised learning",
      "question": "When does the K-Means algorithm converge?",
      "options": [
        "when the validation score reaches 100",
        "when the cluster centers stay the same",
        "when all data points are associated with a cluster",
        "when the distance between cluster centers reaches 0"
      ],
      "answer": 1,
      "explanation": "K-Means converge lorsque les centroïdes (centres de clusters) ne changent plus entre deux itérations.",
      "source": "Exam-Big-Data.pdf (Q51)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Machine learning: unsupervised learning",
      "question": "Which steps are performed by the K-Means algorithm?",
      "options": [
        "assign each point to its closest center",
        "initialize the cluster centers at random",
        "find the k nearest neighbors for each point",
        "update the cluster centers based on the points associated to them"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explanation": "K-Means initialise les centres aléatoirement, affecte chaque point au centre le plus proche, puis recalcule les centres selon les points affectés (sans chercher les k-NN).",
      "source": "Exam-Big-Data.pdf (Q52)",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "cloud_apps": [
    {
      "type": "multi",
      "unit": "Cloud Models",
      "question": "Please mark all advantages of cloud computing in the list below.",
      "options": [
        "Resources of a public cloud are delivered over the Internet.",
        "Cloud offers rapid elasticity.",
        "A hybrid cloud mixes computers with Windows and Linux OS.",
        "Scaling of applications does not give significant advantages to administrators, since it adds lot's of additional work.",
        "Private clouds are focusing on private persons, not enterprises.",
        "Many cloud service providers apply on-demand self-service, which allows easy scaling."
      ],
      "answer": [
        0,
        1,
        5
      ],
      "explanation": "Les clouds publics délivrent des ressources via Internet, le cloud offre l'élasticité rapide et le libre-service à la demande. Un cloud hybride combine cloud privé et public (pas des OS), et un cloud privé s'adresse à une organisation dédiée.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Cloud Models (IaaS)",
      "question": "Explain the full name of IaaS and its core properties. Sélectionnez les propositions exactes :",
      "options": [
        "IaaS signifie Infrastructure as a Service",
        "IaaS signifie Integration as a Service",
        "Le fournisseur met à disposition des ressources virtualisées de calcul (VM), stockage et réseau à la demande",
        "Le client gère lui-même le système d'exploitation, le runtime et ses applications, tandis que le fournisseur gère le matériel physique et l'hyperviseur",
        "Le client ne gère que son code applicatif sans jamais accéder au système d'exploitation"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "IaaS (Infrastructure as a Service) fournit des ressources d'infrastructure virtualisées (VM, réseau, stockage) facturées à l'usage ; le client administre l'OS et les applications.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Distributed File Systems",
      "question": "What is a \"distributed file system\"? List the names of 3 different such file systems. Sélectionnez la définition et les exemples valides :",
      "options": [
        "Un système de fichiers permettant de stocker et d'accéder à des fichiers répartis sur plusieurs nœuds d'un réseau de manière transparente, avec tolérance aux pannes et réplication",
        "Un système de fichiers uniquement chiffré sur un disque local unique",
        "Exemples valides : HDFS (Hadoop Distributed File System), GFS (Google File System), CephFS / GlusterFS / NFS",
        "Exemples valides : NTFS, FAT32, ext4"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Un DFS répartit les fichiers sur plusieurs serveurs en réseau tout en offrant une vue unifiée. HDFS, GFS, CephFS, GlusterFS ou NFS sont des DFS, contrairement à NTFS/ext4/FAT32 (locaux).",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "MapReduce",
      "question": "Explain the core idea of \"Map-Reduce\" with a practical example. Quelle description résume fidèlement MapReduce ?",
      "options": [
        "Diviser les données en blocs traités en parallèle par une phase Map (transformation en paires clé-valeur), puis regrouper et agréger ces valeurs par clé dans une phase Reduce (ex. comptage de mots : Map émet (mot, 1) et Reduce somme les occurrences)",
        "Exécuter toutes les requêtes séquentiellement sur une base SQL centrale avant de répliquer le résultat",
        "Compresser les fichiers dans un archiveur puis les transférer via FTP vers un serveur unique",
        "Remplacer le système d'exploitation par des conteneurs éphémères sans état"
      ],
      "answer": 0,
      "explanation": "MapReduce repose sur deux étapes distribuées : Map produit des paires (clé, valeur) sur chaque partition, le framework trie/regroupe par clé (Shuffle), et Reduce agrège les valeurs (ex. WordCount).",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q4)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Big Data & CAP Theorem",
      "question": "What do the terms \"consistency\" and \"availability\" mean in the big data domain? Sélectionnez les définitions exactes :",
      "options": [
        "Consistency (Cohérence) : tous les nœuds voient les mêmes données au même instant (toute lecture retourne la dernière écriture effectuée)",
        "Consistency (Cohérence) : le serveur reste joignable même si le réseau est coupé",
        "Availability (Disponibilité) : chaque requête adressée à un nœud non défaillant reçoit une réponse (sans garantie qu'elle contienne l'écriture la plus récente)",
        "Availability (Disponibilité) : les données sont systématiquement chiffrées au repos sur disque"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Dans le théorème CAP, la cohérence garantit une vue identique et à jour des données pour tous les clients, tandis que la disponibilité garantit que toute requête à un nœud actif reçoit une réponse.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Hadoop HDFS",
      "question": "Describe the general structure of the design of the Hadoop FS (how is availability of data efficiently realized?). Sélectionnez les éléments exacts :",
      "options": [
        "Architecture maître-esclave avec un NameNode (métadonnées et arbre des fichiers) et plusieurs DataNodes (stockage des blocs)",
        "Les fichiers sont découpés en gros blocs (ex. 64 ou 128 Mo) répliqués sur plusieurs DataNodes/racks (facteur 3 par défaut) pour assurer la disponibilité en cas de panne",
        "Chaque fichier entier est stocké en un seul exemplaire sur le NameNode pour éviter la latence réseau",
        "En cas de perte d'un DataNode, le NameNode détecte l'absence de heartbeat et déclenche la re-réplication des blocs manquants"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explanation": "HDFS sépare métadonnées (NameNode) et données (DataNodes) et assure la disponibilité grâce au découpage en blocs et à leur réplication multi-nœuds/multi-racks.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q6)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Containerization (Docker)",
      "question": "Mark all correct statements about Docker.",
      "options": [
        "Docker applications always consist of a single container",
        "A Docker image is a read-only template used to build containers",
        "A Docker container is a standardized, encapsulated environment that runs applications",
        "Docker containers are limited to Linux hosts",
        "Docker usage is only possible during software development, for testing",
        "Docker uses OS-level virtualization to deliver software in packages called containers"
      ],
      "answer": [
        1,
        2,
        5
      ],
      "explanation": "Une image Docker est un modèle en lecture seule, un conteneur est un environnement encapsulé d'exécution, et Docker utilise la virtualisation au niveau du noyau (OS-level). Docker fonctionne aussi en production, en multi-conteneurs et sur Windows/macOS.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q7)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "SOA",
      "question": "Describe the term \"SOA\". What does the acronym stand for, what are the core ideas behind it, and how can SOA be realized in practice?",
      "options": [
        "SOA signifie Service-Oriented Architecture (Architecture Orientée Services)",
        "Idée centrale : structurer les applications en services autonomes, réutilisables, faiblement couplés et interopérables communiquant via un réseau",
        "Réalisation pratique : Web Services (SOAP/WSDL, REST), schémas XML/JSON et souvent un Enterprise Service Bus (ESB)",
        "Idée centrale : regrouper toute la logique et la base de données dans un unique exécutable monolithique sans réseau"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "SOA (Service-Oriented Architecture) découpe le système en services réutilisables et faiblement couplés exposant des interfaces standardisées (SOAP, REST, ESB).",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q8)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Microservices",
      "question": "How do microservices relate to SOA, and what are some of their main characteristics?",
      "options": [
        "Les microservices sont une évolution/spécialisation de SOA privilégiant des services très fins et indépendants",
        "Chaque microservice possède généralement son propre stockage de données, est déployable et scalable indépendamment",
        "Ils privilégient une communication légère (REST/HTTP, gRPC, files de messages) et des « smart endpoints, dumb pipes » plutôt qu'un ESB centralisé",
        "Les microservices imposent de partager une seule base de données relationnelle commune et de tout déployer simultanément"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Issues des principes SOA, les architectures microservices découpent l'application en petits services autonomes (déploiement, scaling et base de données indépendants) communiquant par protocoles légers.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q9)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "match",
      "unit": "Cloud Automation",
      "question": "Explain shortly the two terms \"orchestration\" and \"provisioning\". Associez chaque terme à sa définition :",
      "pairs": [
        [
          "Provisioning",
          "Allouer et configurer les ressources d'infrastructure (VM, réseau, stockage, OS) nécessaires à l'exécution d'une charge de travail"
        ],
        [
          "Orchestration",
          "Automatiser la coordination, la planification (scheduling), le scaling et le cycle de vie de multiples conteneurs ou services"
        ]
      ],
      "explanation": "Le provisioning prépare l'infrastructure brute, tandis que l'orchestration coordonne dynamiquement les conteneurs/services déployés sur cette infrastructure (ex. Kubernetes).",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q10)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "match",
      "unit": "Kubernetes Architecture",
      "question": "Explain shortly the following terms used in the Kubernetes world: Kubelet, Pod, Kube-controller-manager.",
      "pairs": [
        [
          "Kubelet",
          "Agent s'exécutant sur chaque nœud worker qui veille à ce que les conteneurs décrits dans les PodSpecs soient démarrés et sains"
        ],
        [
          "Pod",
          "Plus petite unité déployable dans Kubernetes, regroupant un ou plusieurs conteneurs partageant réseau (IP) et volumes"
        ],
        [
          "Kube-controller-manager",
          "Composant du control plane qui exécute les boucles de contrôle (Node, Replication, Endpoints) pour maintenir l'état désiré du cluster"
        ]
      ],
      "explanation": "Pod = unité d'exécution ; Kubelet = agent local sur chaque nœud ; Kube-controller-manager = contrôleurs du plan de contrôle surveillant l'état du cluster.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q11)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Kubernetes Networking",
      "question": "Explain the core idea how networking is realized in a Kubernetes cluster. Sélectionnez les principes exacts :",
      "options": [
        "Modèle réseau plat où chaque Pod reçoit sa propre adresse IP unique et peut communiquer directement avec tout autre Pod sans NAT",
        "Des plugins CNI (Container Network Interface) assurent la connectivité inter-nœuds des Pods",
        "Les objets Service fournissent une IP virtuelle stable (ClusterIP) et un DNS interne, routés par kube-proxy vers des Pods éphémères",
        "Chaque conteneur d'un même Pod reçoit une adresse IP publique distincte et communique via NAT obligatoire"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Dans Kubernetes, les conteneurs d'un même Pod partagent la même IP (localhost), chaque Pod possède une IP unique routable sans NAT via CNI, et les Services abstraient les Pods éphémères.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q12)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "mcq",
      "unit": "MapReduce & Fault Tolerance",
      "question": "What are stragglers? In which context do we have to take care of stragglers, and how is this done?",
      "options": [
        "Des tâches MapReduce anormalement lentes qui retardent la fin d'un job distribué ; gérées par l'exécution spéculative (lancement de copies de secours sur d'autres nœuds)",
        "Des nœuds Kubernetes déconnectés définitivement ; gérés par suppression immédiate du Pod sans remplacement",
        "Des documents JSON mal formés dans MongoDB ; gérés par conversion forcée en CSV",
        "Des requêtes SQL bloquées par un deadlock ; gérées par augmentation de la RAM du NameNode"
      ],
      "answer": 0,
      "explanation": "En traitement distribué (MapReduce/Spark), un straggler est une tâche lente (matériel dégradé, asymétrie de données). L'exécution spéculative lance une tâche dupliquée en parallèle et conserve la première terminée.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q13)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Hadoop Ecosystem (Pig & Hive)",
      "question": "Explain shortly the similarities and the differences of PIG and HIVE. What are they used for?",
      "options": [
        "Similitude : les deux sont des abstractions haut niveau au-dessus de Hadoop/MapReduce permettant d'analyser de grands volumes de données sans écrire de code Java MapReduce",
        "Différence de langage : Hive utilise un langage déclaratif proche du SQL (HiveQL), tandis que Pig utilise un langage procédural de flux de données (Pig Latin)",
        "Différence d'usage : Hive vise plutôt l'entreposage de données structurées (data warehousing / analystes), tandis que Pig facilite les pipelines ETL sur données semi-structurées ou brutes",
        "Différence : Hive ne fonctionne que sur un seul nœud local alors que Pig fonctionne uniquement sur Kubernetes"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Hive (HiveQL, proche de SQL, orienté BI/entrepôt avec Metastore) et Pig (Pig Latin, orienté flux ETL) compilent tous deux leurs traitements vers des jobs Hadoop distribués.",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q14)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "NoSQL (MongoDB)",
      "question": "What is MongoDB? What data format is used in MongoDB?",
      "options": [
        "Une base de données NoSQL orientée documents utilisant le format BSON (Binary JSON)",
        "Une base de données relationnelle SQL utilisant exclusivement des tables CSV",
        "Un système de fichiers distribué stockant des blocs bruts sans métadonnées",
        "Un orchestrateur de conteneurs utilisant exclusivement des fichiers INI"
      ],
      "answer": 0,
      "explanation": "MongoDB est une base NoSQL orientée documents qui stocke et indexe des documents similaires à JSON au format binaire BSON (Binary JSON).",
      "source": "Cloud-Based Applications Exam – Jan 2022 (Q15)",
      "isGenerated": false,
      "difficulty": 1
    }
  ],
  "design_patterns": [
    {
      "type": "tf",
      "unit": "Creational Patterns (Builder)",
      "question": "The main idea of the \"Builder\" Design Pattern (DP) is to abstract the creation process of new objects by making it an object by itself in order to provide more flexibility in this process, for example by giving the possibility to create large and/or complex objects step by step.",
      "answer": true,
      "explanation": "Vrai : le patron Builder sépare la construction d'un objet complexe de sa représentation en encapsulant les étapes de création dans un objet Builder dédié.",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q1.1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Structural Patterns (Composite)",
      "question": "The \"Composite\" DP assembles objects into a depth-variable tree structure, made of primitive (leaf) and composite (node) objects and allows the Client to apply global operators on the full structure.",
      "answer": true,
      "explanation": "Vrai : Composite compose des objets en arborescence (feuilles et nœuds composites) afin que le client traite uniformément les objets individuels et les compositions.",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q1.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Behavioral Patterns (Strategy)",
      "question": "The \"Strategy\" DP defines a family of algorithms, encapsulates each one, and makes them interchangeable.",
      "answer": true,
      "explanation": "Vrai : c'est la définition exacte du patron Strategy (GoF), permettant de varier l'algorithme indépendamment des clients qui l'utilisent.",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q1.3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "tf",
      "unit": "Structural Patterns (Flyweight)",
      "question": "The \"Flyweight\" DP allows a software to work with many individual but similar objects while restricting the use of system resources from a memory space's point of view; however, it implies a cost at the level of the software's running speed.",
      "answer": true,
      "explanation": "Vrai : Flyweight réduit fortement l'empreinte mémoire en partageant l'état intrinsèque, au prix d'un léger surcoût CPU (gestion/calcul de l'état extrinsèque et recherche dans le pool).",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q1.4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Creational Patterns (Singleton)",
      "question": "Consider the single-thread Singleton UML diagram (private static theInstance, private constructor Singleton(), public static getInstance()). What are the software design objectives behind this DP?",
      "options": [
        "Garantir qu'une classe ne possède qu'une seule et unique instance en mémoire",
        "Fournir un point d'accès global et contrôlé à cette instance unique via getInstance()",
        "Empêcher toute instanciation directe depuis l'extérieur grâce au constructeur privé",
        "Permettre à chaque client de créer librement de nouvelles sous-instances avec l'opérateur new"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Le Singleton assure l'unicité de l'instance (constructeur privé + attribut statique privé) et offre un point d'accès global unique (getInstance()).",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q2.1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Creational Patterns (Singleton)",
      "question": "When is the Singleton Design Pattern suited while developing new software?",
      "options": [
        "Lorsqu'il faut exactement une instance pour coordonner des ressources partagées (ex. gestionnaire de configuration, logger, pool de connexions, pilote matériel)",
        "Lorsque le contrôle d'accès concurrent/global à une ressource unique doit être centralisé",
        "Lorsque l'on souhaite créer de nombreuses entités indépendantes ayant chacune leur propre état (ex. utilisateurs, commandes)",
        "Lorsque la création de l'objet doit être différée jusqu'à sa première utilisation (lazy initialization) tout en restant unique"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explanation": "Singleton convient aux ressources uniques partagées (logger, config, driver, pool) et à l'initialisation paresseuse contrôlée, mais pas aux objets métier multiples.",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q2.2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Creational Patterns (Prototype)",
      "question": "Explain briefly the principles behind the \"Prototype\" DP and what advantages it offers compared to the \"new\" operator (design flexibility and runtime efficiency).",
      "options": [
        "Principe : créer de nouveaux objets en clonant/copiant une instance prototype existante plutôt qu'en appelant directement le constructeur via new",
        "Avantage design : découpler le client des classes concrètes et permettre d'ajouter/configurer dynamiquement des types d'objets à l'exécution sans multiplier les sous-classes Factory",
        "Avantage runtime : le clonage d'un prototype déjà initialisé évite de répéter une création coûteuse (calculs lourds, requêtes BD, E/S)",
        "Avantage : forcer l'unicité absolue d'une seule instance dans toute l'application"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Prototype repose sur le clonage d'instances modèles (flexibilité dynamique et gain de performance à l'exécution lorsque l'instanciation initiale est coûteuse).",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Structural Patterns (Adapter)",
      "question": "In LinkedListAdapter implementing Stack with adaptee LinkedList, how should boolean push(Object o) be implemented?",
      "code": "interface Stack {\n  boolean push(Object o); // returns true if possible, false otherwise\n  Object pop();\n  Object top();\n}\nclass LinkedList {\n  void insertHead(Object o) throws MemoryOverflowException { ... }\n  void removeHead() { ... }\n  Object getHead() { ... }\n}",
      "options": [
        "try { adaptee.insertHead(o); return true; } catch (MemoryOverflowException e) { return false; }",
        "adaptee.insertHead(o); return true;",
        "if (adaptee.getHead() == null) { adaptee.insertHead(o); return true; } return false;",
        "adaptee.removeHead(); return false;"
      ],
      "answer": 0,
      "explanation": "insertHead() lève MemoryOverflowException si la mémoire est pleine, alors que Stack.push() doit renvoyer un booléen : il faut donc capturer l'exception pour retourner false, et true en cas de succès.",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Structural Patterns (Adapter)",
      "question": "In LinkedListAdapter implementing Stack with adaptee LinkedList, how must Object pop() be implemented?",
      "code": "// Stack.pop(): removes and returns the object on top of the stack if it exists, returns null otherwise\n// LinkedList: void removeHead() (deletes first node if exists, does nothing otherwise), Object getHead() (returns first object or null)",
      "options": [
        "Object o = adaptee.getHead(); adaptee.removeHead(); return o;",
        "adaptee.removeHead(); return adaptee.getHead();",
        "return adaptee.removeHead();",
        "if (adaptee.getHead() != null) return adaptee.getHead(); else return null;"
      ],
      "answer": 0,
      "explanation": "Comme removeHead() renvoie void et supprime le nœud de tête, il faut d'abord sauvegarder adaptee.getHead() dans une variable locale, puis appeler removeHead(), et enfin retourner l'objet sauvegardé (ou null si vide).",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Behavioral Patterns (Observer)",
      "question": "An important principle in Design Patterns is to favor loose coupling between objects. Explain why and how this principle is included in the Observer DP.",
      "options": [
        "Pourquoi : un couplage faible réduit les dépendances entre classes, facilitant la maintenance, la réutilisation et l'évolution indépendante des composants",
        "Comment : le Subject ne connaît que l'interface abstraite Observer (avec update()), jamais les classes concrètes Observer_1..Observer_N",
        "Comment : les observateurs peuvent s'enregistrer (register) ou se désinscrire (remove) dynamiquement à l'exécution sans modifier le code du Subject",
        "Comment : le Subject appelle directement les méthodes privées spécifiques de chaque classe concrète Observer_i"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Dans Observer, Subject et Observers interagissent uniquement via l'interface Observer et les méthodes register/remove/update, permettant d'ajouter ou modifier des observateurs sans toucher au Subject.",
      "source": "Design Patterns – Final Examination (Jan 15, 2025, Q5)",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "it_security": [
    {
      "type": "multi",
      "unit": "Cryptography (Asymmetric)",
      "question": "Explain the logic of public-key (asymmetric) cryptography.",
      "options": [
        "Chaque utilisateur possède une paire de clés mathématiquement liées : une clé publique (diffusée) et une clé privée (gardée secrète)",
        "Pour la confidentialité, l'expéditeur chiffre avec la clé publique du destinataire ; seul le destinataire peut déchiffrer avec sa clé privée",
        "Pour l'authenticité (signature numérique), l'expéditeur signe avec sa clé privée et chacun vérifie avec sa clé publique",
        "La même clé secrète partagée sert à la fois au chiffrement et au déchiffrement"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "La cryptographie asymétrique utilise deux clés distinctes (publique/privée) : chiffrer avec la clé publique assure la confidentialité, signer avec la clé privée assure l'authenticité et la non-répudiation.",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Cryptography (Symmetric vs Asymmetric)",
      "question": "Compare the pros and cons of symmetric vs asymmetric encryption by matching each characteristic:",
      "pairs": [
        [
          "Chiffrement symétrique (AES, DES)",
          "Très rapide et efficace pour de gros volumes, mais pose le problème de distribution sécurisée de la clé partagée"
        ],
        [
          "Chiffrement asymétrique (RSA)",
          "Résout le problème de distribution des clés et permet les signatures numériques, mais est beaucoup plus lent (coûteux en calcul)"
        ],
        [
          "Chiffrement hybride (enveloppe numérique)",
          "Utilise l'asymétrique pour échanger la clé de session, puis le symétrique pour chiffrer les données"
        ]
      ],
      "explanation": "Symétrique = rapidité mais échange de clé difficile ; Asymétrique = échange sécurisé et signatures mais lent ; la combinaison hybride réunit les deux avantages.",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Cryptographic Hash Functions",
      "question": "What is the role of cryptographic hash functions in IT security?",
      "options": [
        "Vérifier l'intégrité des données/messages grâce à une empreinte de taille fixe (toute modification change le hash)",
        "Stocker les mots de passe de manière sécurisée (avec un sel / salt) sans conserver le texte en clair",
        "Produire une empreinte compacte pour les signatures numériques et l'authentification (HMAC)",
        "Permettre de retrouver facilement le message original par simple inversion mathématique"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Une fonction de hachage cryptographique est à sens unique (pré-image impossible) et résistante aux collisions : elle garantit l'intégrité, protège les mots de passe et accélère la signature numérique.",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Cryptanalysis",
      "question": "What is the difference between cryptanalytic and brute-force attacks?",
      "pairs": [
        [
          "Brute-force attack",
          "Tester systématiquement toutes les clés possibles jusqu'à obtenir un texte clair intelligible (dépend de la taille de l'espace des clés)"
        ],
        [
          "Cryptanalytic attack",
          "Exploiter la nature mathématique de l'algorithme et des connaissances sur le texte clair/chiffré pour déduire la clé ou le message plus vite qu'en force brute"
        ]
      ],
      "explanation": "La force brute essaie exhaustivement toutes les clés ; la cryptanalyse exploite des faiblesses structurelles ou statistiques du chiffrement.",
      "source": "Introduction to IT Security Exam – Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "input",
      "unit": "RSA Encryption",
      "question": "Using RSA with n = 187, e = 7 and coding A=01, B=02, ..., I=09, ..., T=20 (encrypt each letter separately via C = M^e mod n), give the ciphertext of the word \"IT\" (format: C1 C2).",
      "answer": [
        "70 147",
        "070 147",
        "70, 147",
        "70,147"
      ],
      "explanation": "I = 09 : 9^7 mod 187 = (9^4 * 9^2 * 9) mod 187 = (16 * 81 * 9) mod 187 = 70. T = 20 : 20^7 mod 187 = (115 * 26 * 20) mod 187 = (-2 * 20) mod 187 = 147.",
      "source": "Introduction to IT Security Exam – Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "multi",
      "unit": "Access Control (RBAC)",
      "question": "In the hospital RBAC setting with hierarchy RH = {(pediatricSurgeon, surgeon), (pediatricSurgeon, pediatrician), (surgeon, doctor), (pediatrician, doctor), (doctor, medicalStaff), (pediatricNurse, nurse), (nurse, medicalStaff)}, suppose we add PA := PA U {(doctor, examinePatient)}. Does a pediatrician have this right now too?",
      "options": [
        "Oui, car (pediatrician, doctor) appartient à la hiérarchie RH",
        "Un rôle senior (pediatrician) hérite automatiquement de toutes les permissions assignées à son rôle junior (doctor)",
        "Non, car PA ne mentionne pas explicitement le couple (pediatrician, examinePatient)",
        "Oui, mais uniquement si les infirmières (nurse) reçoivent aussi cette permission"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "En RBAC hiérarchique, (pediatrician, doctor) signifie que pediatrician hérite de toutes les permissions de doctor, dont examinePatient.",
      "source": "Introduction to IT Security Exam – Jan 31, 2022 (RBAC a)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Access Control (RBAC)",
      "question": "In the same hospital RBAC hierarchy (RH: pediatricSurgeon -> surgeon/pediatrician -> doctor -> medicalStaff; pediatricNurse -> nurse -> medicalStaff), how should you adjust PA so that all doctors, surgeons, pediatricians, and pediatricSurgeons receive a new permission \"deleteMI\" (without giving it to nurses)?",
      "options": [
        "Ajouter uniquement (doctor, deleteMI) à PA (les sous-rôles surgeon, pediatrician et pediatricSurgeon en héritent)",
        "Ajouter (medicalStaff, deleteMI) à PA",
        "Ajouter (pediatricSurgeon, deleteMI) uniquement à PA",
        "Ajouter (patient, deleteMI) à PA"
      ],
      "answer": 0,
      "explanation": "Comme surgeon, pediatrician et pediatricSurgeon héritent tous de doctor dans RH, assigner (doctor, deleteMI) donne la permission exactement aux 4 rôles voulus sans l'accorder aux infirmières (medicalStaff).",
      "source": "Introduction to IT Security Exam – Jan 31, 2022 (RBAC b)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Firewalls (Packet Filtering)",
      "question": "In the packet filter firewall ruleset below (evaluated top-down for network 192.168.1.0/24), what happens to outbound traffic originating from host 192.168.1.1?",
      "code": "Rule | Src IP      | Src Port | Dst IP      | Dst Port | Action\n1    | Any         | Any      | 192.168.1.0 | >1023    | Allow\n2    | 192.168.1.1 | Any      | Any         | Any      | Deny\n3    | Any         | Any      | 192.168.1.1 | Any      | Deny\n4    | 192.168.1.0 | Any      | Any         | Any      | Allow\n5    | Any         | Any      | 192.168.1.2 | SMTP     | Allow\n6    | Any         | Any      | 192.168.1.3 | HTTP     | Allow\n7    | Any         | Any      | Any         | Any      | Deny",
      "options": [
        "Il est bloqué par la règle 2 car les règles sont évaluées de haut en bas et la règle 2 précède la règle 4",
        "Il est autorisé par la règle 4 qui s'applique à tout le sous-réseau 192.168.1.0/24",
        "Il est autorisé uniquement sur les ports >1023 grâce à la règle 1",
        "Il est redirigé vers le serveur SMTP 192.168.1.2 (règle 5)"
      ],
      "answer": 0,
      "explanation": "Les règles de pare-feu sont évaluées séquentiellement (first match) : la règle 2 bloque tout trafic sortant de 192.168.1.1 avant même d'atteindre la règle 4.",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Firewalls (Packet Filtering)",
      "question": "In a packet filter firewall ruleset, why must the last rule (Rule 7: Any | Any | Any | Any | Deny) always be present?",
      "options": [
        "Pour appliquer une politique « default-deny » (tout ce qui n'est pas explicitement autorisé par les règles précédentes est bloqué)",
        "Pour autoriser par défaut tout le trafic non listé afin d'éviter les coupures réseau",
        "Pour chiffrer automatiquement les paquets rejetés avant de les renvoyer",
        "Pour accélérer la table de routage en ignorant les règles 1 à 6"
      ],
      "answer": 0,
      "explanation": "La règle finale Deny-All garantit un comportement par défaut sécurisé (whitelist / default-deny) : aucun trafic imprévu ne passe.",
      "source": "Introduction to IT Security Exam – Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Firewalls (Rules Creation)",
      "question": "For an outbound firewall on subnet 169.64.98.0/24 (where outbound traffic is allowed by default), which rules correctly enforce: (1) block Facebook for all, (2) allow all outbound ICMP, (3) block messages to DePaul?",
      "options": [
        "Rule 1: Protocol TCP (or Any), Reject, Src 169.64.98.0/24, Src Port Any, Dst <Facebook IP/range>, Dst Port 80/443 (or Any)",
        "Rule 2: Protocol ICMP, Accept, Src 169.64.98.0/24, Src Port Any, Dst Any, Dst Port Any",
        "Rule 3: Protocol Any, Reject, Src 169.64.98.0/24, Src Port Any, Dst <DePaul IP/range>, Dst Port Any",
        "Rule 1: Protocol Any, Accept, Src Any, Dst 169.64.98.0/24"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Pour des règles sortantes (outbound), l'IP source est le réseau interne 169.64.98.0/24 ; on rejette les destinations Facebook et DePaul, et on accepte explicitement le protocole ICMP sortant.",
      "source": "Introduction to IT Security Exam – Jan 22, 2021",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "match",
      "unit": "CIA Triad & Vulnerabilities",
      "question": "Match each CIA Triad concept with its corresponding system resource vulnerability:",
      "pairs": [
        [
          "Confidentiality (Confidentialité)",
          "Le système devient « leaky » (fuite / divulgation non autorisée de données)"
        ],
        [
          "Integrity (Intégrité)",
          "Le système ou ses données sont « corrupted » (altération non autorisée)"
        ],
        [
          "Availability (Disponibilité)",
          "Le système devient « unavailable » (indisponibilité / refus de service aux utilisateurs légitimes)"
        ]
      ],
      "explanation": "Les trois vulnérabilités d'une ressource correspondent directement à la triade CIA : fuite (Confidentialité), corruption (Intégrité) et indisponibilité (Disponibilité).",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Attack Taxonomy",
      "question": "Match each attack classification term with its definition:",
      "pairs": [
        [
          "Passive attack",
          "Observation/écoute du trafic ou des données sans modifier les ressources du système (vise la confidentialité)"
        ],
        [
          "Active attack",
          "Modification des ressources, injection ou perturbation du fonctionnement du système (vise intégrité/disponibilité)"
        ],
        [
          "Insider attack",
          "Attaque menée par un utilisateur autorisé de l'intérieur de l'organisation abusant de ses privilèges"
        ],
        [
          "Outsider attack",
          "Attaque initiée depuis l'extérieur du périmètre de l'organisation par un acteur non autorisé"
        ]
      ],
      "explanation": "Les attaques se classent selon leur mode d'action (passif vs actif) et l'origine de l'attaquant (interne vs externe).",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Risk Management (Case Study)",
      "question": "In the Silver Star Mines case study (management accepts only Moderate or lower risks; Stored data integrity = Extreme risk; SCADA = High risk; Financial/Maintenance servers unpatched = High/Medium; Email = High), what next steps and mitigations should be proposed?",
      "options": [
        "Traiter en priorité les risques au-dessus du seuil d'acceptation (Extreme sur l'intégrité des données stockées, puis High sur SCADA, serveurs critiques et messagerie)",
        "Pour les données stockées (Extreme) : contrôle d'accès strict, chiffrement, journalisation/audit, sauvegardes régulières et tests de restauration",
        "Pour SCADA et serveurs critiques (High) : durcissement, application régulière des correctifs (patching), segmentation réseau stricte / pare-feu / IDS et contrôle des accès distants",
        "Accepter sans action le risque Extreme puisque l'entreprise minière est peu ciblée"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Le management n'acceptant que des risques modérés ou faibles, il faut prioritairement réduire le risque Extrême (intégrité des données) et les risques Élevés (SCADA, serveurs non patchés, e-mail) via des contrôles techniques et organisationnels.",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 (Silver Star Mines)",
      "isGenerated": false,
      "difficulty": 3
    },
    {
      "type": "multi",
      "unit": "Network Attacks (DoS & Flooding)",
      "question": "What is a DoS attack and a Flooding Attack?",
      "options": [
        "DoS (Denial of Service) : attaque visant à rendre un service, système ou réseau indisponible pour ses utilisateurs légitimes",
        "Flooding Attack : forme de DoS consistant à saturer la bande passante, le CPU ou les tables de connexion par un volume massif de requêtes/paquets (ex. SYN flood, ICMP flood)",
        "Un DDoS amplifie ce principe en utilisant de multiples machines compromises (botnet) simultanément",
        "Une attaque par inondation (flooding) vise uniquement à déchiffrer silencieusement une clé RSA sans perturber le réseau"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Un DoS perturbe la disponibilité ; le flooding est une technique de saturation par volume de trafic (souvent distribuée en DDoS).",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Network Security Protocols (SSL/TLS vs IPsec)",
      "question": "Explain SSL/TLS and IPsec and the key differences between the two:",
      "options": [
        "IPsec opère au niveau de la couche Réseau (Couche 3) et protège tout le trafic IP entre hôtes/passerelles (idéal pour les VPN), de manière transparente pour les applications",
        "SSL/TLS opère au-dessus de TCP (couche Transport/Session) et sécurise des connexions applicatives spécifiques (HTTPS, SMTPS) de bout en bout",
        "SSL/TLS nécessite que les applications soient adaptées pour utiliser TLS, alors qu'IPsec fonctionne au niveau du noyau/réseau sans modifier les applications",
        "IPsec ne chiffre jamais les paquets IP et ne fonctionne que sur les navigateurs web"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Différence majeure : IPsec sécurise tout le trafic IP à la couche 3 (transparent pour les apps, VPN), tandis que SSL/TLS sécurise les flux TCP par application (HTTPS, etc.).",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Risk Management",
      "question": "What is a risk analysis in security risk management?",
      "options": [
        "Le processus consistant à identifier les actifs critiques, les menaces et vulnérabilités, puis à estimer leur vraisemblance (likelihood) et leur impact (consequence) pour évaluer le niveau de risque (matrice de risques) et guider les contre-mesures",
        "L'installation d'un antivirus gratuit sur tous les postes sans inventaire préalable",
        "La seule suppression physique de toute connexion Internet",
        "La rédaction d'un algorithme de hachage propriétaire"
      ],
      "answer": 0,
      "explanation": "L'analyse des risques évalue actifs, menaces, vulnérabilités, probabilité et gravité afin de classer les risques (matrice) et décider du traitement (réduire, transférer, éviter, accepter).",
      "source": "Introduction to IT Security Exam – Jan 22, 2021 & Jan 31, 2022",
      "isGenerated": false,
      "difficulty": 1
    }
  ],
  "java_enterprise": [
    {
      "type": "multi",
      "unit": "JSF & CDI Named Beans",
      "question": "For a named bean \"BusDriver\" used in a JSF page for driver input and navigation, which elements are required or standard in Jakarta EE?",
      "options": [
        "Annoter la classe avec @Named et une annotation de portée (ex. @RequestScoped ou @SessionScoped) et fournir des getters/setters pour ses attributs (ex. name, licenseNumber)",
        "Référencer les attributs et méthodes dans la page JSF XHTML via EL : #{busDriver.name} et #{busDriver.save()}",
        "Implémenter une méthode d'action (contrôleur) retournant une chaîne de caractères (ex. \"confirmation\") indiquant la vue de navigation suivante",
        "Faire hériter la classe de java.sql.Connection et utiliser des scriptlets <% ... %> dans le XHTML"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Un bean @Named sert de contrôleur/modèle pour JSF : ses propriétés et méthodes d'action (retournant l'outcome de navigation) sont liées dans la vue via #{busDriver...}.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q1a)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "CDI Scopes",
      "question": "What is the meaning of a \"scope\" for a named bean in Jakarta EE / CDI and how is it defined?",
      "options": [
        "La portée (scope) détermine la durée de vie et le partage d'une instance de bean (ex. par requête, vue, session ou application) ; elle se définit par des annotations comme @RequestScoped, @ViewScoped, @SessionScoped ou @ApplicationScoped",
        "La portée définit uniquement la visibilité Java (public/private) des méthodes du bean",
        "La portée correspond au nombre maximal de colonnes dans la base de données",
        "La portée se configure obligatoirement en SQL dans persistence.xml"
      ],
      "answer": 0,
      "explanation": "Un scope CDI/JSF contrôle le cycle de vie et l'isolation de l'instance du bean (requête HTTP, vue JSF, session utilisateur ou application entière) via une annotation sur la classe.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q1b)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Input Validation",
      "question": "Explain the importance of \"input validation\" and identify the three alternatives to realize it in Jakarta EE.",
      "options": [
        "Importance : empêcher les données corrompues/incohérentes, protéger contre les injections/attaques et fournir un retour rapide à l'utilisateur",
        "Alternative 1 (JSF View) : attribut required=\"true\", validateurs standards (<f:validateLength>, <f:validateRegex>) ou interface Validator personnalisée",
        "Alternative 2 (Bean Validation) : annotations Jakarta Bean Validation sur le modèle/bean (@NotNull, @Size, @Pattern, @Min/@Max)",
        "Alternative 3 (Programmatique) : vérification explicite dans le code Java du backing bean ou de la couche métier (avec FacesMessage en cas d'erreur)",
        "Alternative 4 : désactiver HTTPS pour accélérer le parsing des formulaires"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "La validation garantit sécurité et intégrité ; Jakarta EE propose la validation JSF dans la vue, les annotations Bean Validation (@NotNull/@Size) et la validation programmatique.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q2)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Unified Expression Language (EL)",
      "question": "Explain the main ideas behind the \"Unified Expression Language\" (EL) for JSF: what is it typically used for and where can it NOT be used?",
      "options": [
        "Idée centrale : syntaxe simple (#{...}) reliant de façon déclarative les composants JSF aux propriétés et méthodes des beans sans écrire de code Java dans la vue",
        "Usages typiques : lire/écrire des propriétés (#{bean.name}), invoquer des méthodes d'action (#{bean.submit()}) et évaluer des expressions simples",
        "Limites (non utilisable pour) : logique métier complexe, boucles/structures de contrôle Java complètes (for/while), déclarations de classes/variables ou requêtes SQL directes",
        "Usages typiques : remplacer entièrement le compilateur javac et les EntityManager JPA"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "L'EL unifié (#{...}) permet le binding vue-modèle et les appels d'actions simples en JSF, mais n'est pas conçu pour la logique métier complexe ni les déclarations Java.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q3)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "EJB (Stateful Session Bean)",
      "question": "Which code structure correctly defines a Stateful Session Bean that can be used remotely, and what is its scope?",
      "options": [
        "Annoter l'interface métier avec @Remote et la classe avec @Stateful (et optionnellement @Remove sur la méthode de clôture) ; son scope est conversationnel/lié à la session du client spécifique (l'état est conservé entre appels du même client)",
        "Annoter la classe avec @Stateless uniquement ; toutes les instances sont partagées dans un pool anonyme sans état client",
        "Annoter la classe avec @Entity et @Table ; sa portée est globale à toute la base de données",
        "Annoter la classe avec @ApplicationScoped sans aucune annotation EJB"
      ],
      "answer": 0,
      "explanation": "Un @Stateful session bean avec interface @Remote maintient un état conversationnel dédié à un client donné jusqu'à l'appel d'une méthode @Remove ou expiration.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q4)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Dependency Injection (DI)",
      "question": "What is the main advantage of \"Dependency Injection\" (e.g., via @Inject or @EJB)?",
      "options": [
        "Réduire le couplage fort (loose coupling) et améliorer la testabilité/maintenabilité en laissant le conteneur instancier et fournir les dépendances au lieu d'utiliser new en dur",
        "Éviter d'utiliser des interfaces Java dans toute l'application",
        "Compiler le code Java directement en JavaScript côté navigateur",
        "Supprimer totalement le besoin d'un serveur d'application ou d'un framework"
      ],
      "answer": 0,
      "explanation": "L'injection de dépendances délègue l'instanciation au conteneur (@Inject service), ce qui découple les classes concrètes et facilite le remplacement par des mocks lors des tests.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q5)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Java Persistence (JPA)",
      "question": "What is \"Java persistence\" and how is it realized in Jakarta EE compared to Spring Boot?",
      "options": [
        "Java Persistence (JPA) est la spécification ORM standard mappant les entités Java (@Entity) vers des tables relationnelles via un EntityManager et JPQL",
        "En Jakarta EE : le serveur d'application fournit l'implémentation JPA (EclipseLink/Hibernate) et injecte l'EntityManager avec @PersistenceContext et des transactions JTA",
        "En Spring Boot : spring-boot-starter-data-jpa auto-configure Hibernate/DataSource et permet d'utiliser des interfaces JpaRepository réduisant le code DAO répétitif",
        "En Spring Boot : JPA est interdit et remplacé exclusivement par des fichiers XML plats"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "JPA standardise le mapping objet-relationnel ; Jakarta EE s'appuie sur @PersistenceContext EntityManager + JTA, tandis que Spring Boot ajoute l'auto-configuration et Spring Data JpaRepository.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q6)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Web Services vs JMS",
      "question": "What is the major difference between usage of Web Services (REST/SOAP) and usage of JMS (Jakarta Messaging) in Jakarta EE?",
      "options": [
        "Les Web Services sont typiquement synchrones (requête-réponse directe, couplage temporel), tandis que JMS est asynchrone via un broker (Queues/Topics), offrant un découplage temporel et une livraison garantie même si le récepteur est temporairement hors ligne",
        "JMS fonctionne uniquement par requêtes HTTP GET synchrones dans le navigateur",
        "Les Web Services ne peuvent jamais utiliser HTTP",
        "JMS remplace la base de données relationnelle pour le stockage permanent à long terme"
      ],
      "answer": 0,
      "explanation": "Web Services = communication synchrone point-à-point ; JMS = messagerie asynchrone via un courtier (file/topic) permettant résilience et découplage temporel.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q7)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "RESTful Web Services",
      "question": "What is a major use case for RESTful web services, their main advantages over older systems (SOAP/RPC), and how to expose 25 different methods in Jakarta EE?",
      "options": [
        "Cas d'usage majeur : API légères et sans état pour applications web/mobiles et intégration de microservices",
        "Avantages : simplicité, faible surcharge (JSON sur HTTP), utilisation standard des verbes HTTP (GET/POST/PUT/DELETE) et bonne mise en cache",
        "Pour 25 méthodes (JAX-RS) : utiliser @Path distincts (sur classes ressources et méthodes) combinés aux annotations HTTP (@GET, @POST, @PUT, @DELETE) et @PathParam/@QueryParam",
        "Pour 25 méthodes : il est impossible d'avoir plus de 4 méthodes dans une application JAX-RS"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "REST exploite HTTP/JSON de façon simple et sans état ; en JAX-RS, on expose 25 opérations en combinant plusieurs @Path (ressources/sous-chemins) et méthodes HTTP.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q8)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "REST vs GraphQL",
      "question": "What is a major difference of REST endpoints compared to GraphQL endpoints?",
      "options": [
        "REST expose de multiples endpoints par ressource avec une structure de réponse fixe (risque d'over-fetching ou d'under-fetching), tandis que GraphQL expose généralement un endpoint unique (/graphql) où le client spécifie exactement les champs souhaités",
        "GraphQL ne fonctionne qu'avec XML et SOAP, tandis que REST n'accepte que du binaire",
        "REST n'utilise qu'un seul endpoint pour toute l'application et GraphQL un endpoint par champ",
        "GraphQL ne supporte que les requêtes en lecture seule sans mutations"
      ],
      "answer": 0,
      "explanation": "REST multiplie les URLs (/users, /orders) à format fixe ; GraphQL centralise sur un point d'entrée typé où la requête dicte exactement les données retournées.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q9)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Jakarta EE vs Spring Boot",
      "question": "Identify two major differences between Jakarta EE and Spring Boot.",
      "options": [
        "Jakarta EE est une spécification standardisée multi-fournisseurs nécessitant un serveur d'application compatible (WildFly, Payara, OpenLiberty), alors que Spring Boot est un framework opinionated livrant un exécutable autonome avec serveur embarqué (Tomcat/Jetty)",
        "Jakarta EE repose sur les API standardisées jakarta.* (CDI, EJB, JAX-RS, JPA) configurées par le serveur, tandis que Spring Boot mise sur les starters et l'auto-configuration Spring",
        "Spring Boot ne permet pas d'utiliser Java alors que Jakarta EE si",
        "Jakarta EE ne peut s'exécuter que sur Windows tandis que Spring Boot ne fonctionne que sur Linux"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Jakarta EE = standard d'entreprise déployé sur serveur d'application ; Spring Boot = framework autonome avec serveur embarqué, starters et auto-configuration.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q10)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "mcq",
      "unit": "Cloud-Native Java (Quarkus / Spring Boot Native)",
      "question": "What are the main improvements of Quarkus or Spring Boot Native compared to normal Spring Boot applications, and what main use case do they target?",
      "options": [
        "Compilation Ahead-Of-Time (AOT via GraalVM) en exécutable natif et câblage au build : temps de démarrage ultra-rapide (millisecondes) et empreinte mémoire fortement réduite ; cible idéale : microservices conteneurisés (Kubernetes) et Serverless/FaaS",
        "Augmentation volontaire du temps de démarrage pour chauffer la JVM JIT ; cible idéale : applications desktop Swing lourdes",
        "Remplacement de Java par Python à l'exécution ; cible idéale : bases de données relationnelles monolithiques sur mainframe",
        "Suppression du support HTTP/REST ; cible idéale : scripts batch hors ligne uniquement"
      ],
      "answer": 0,
      "explanation": "Quarkus et Spring Boot Native éliminent la surcharge de démarrage/RAM de la JVM grâce au traitement au build et à GraalVM Native Image, ce qui est optimal pour le Cloud, Kubernetes et le Serverless.",
      "source": "Final Exam Java for Enterprise Applications – Winter 2023-2024 (Q11)",
      "isGenerated": false,
      "difficulty": 2
    }
  ],
  "vie_professionnelle": [
    {
      "type": "mcq",
      "unit": "Recrutement",
      "question": "Quel est l'ordre exact des 5 étapes du processus de recrutement ?",
      "options": [
        "1. Définition du besoin -> 2. Méthodes de sélection -> 3. Publication d'une annonce -> 4. Sélection des candidats -> 5. Entretien de recrutement",
        "1. Entretien de recrutement -> 2. Publication d'une annonce -> 3. Définition du besoin -> 4. Méthodes de sélection -> 5. Sélection des candidats",
        "1. Publication d'une annonce -> 2. Définition du besoin -> 3. Entretien -> 4. Sélection -> 5. Méthodes de sélection",
        "1. Sélection des candidats -> 2. Définition du besoin -> 3. Publication -> 4. Entretien -> 5. Méthodes de sélection"
      ],
      "answer": 0,
      "explanation": "Le processus suit : 1. Définition du besoin, 2. Méthodes de sélection, 3. Publication d'une annonce, 4. Sélection des candidats, 5. Entretien de recrutement.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Motivation au travail",
      "question": "Associez chaque niveau de la pyramide des besoins au travail (Maslow), de la base au sommet, à sa signification :",
      "pairs": [
        [
          "1. Survie (base)",
          "Salaire pour subsister"
        ],
        [
          "2. Sécurité",
          "Stabilité de l'emploi"
        ],
        [
          "3. Appartenance",
          "Identification à l'entreprise"
        ],
        [
          "4. Estime",
          "Reconnaissance de son travail"
        ],
        [
          "5. Accomplissement (sommet)",
          "Réalisation personnelle"
        ]
      ],
      "explanation": "La pyramide de Maslow appliquée au travail va de la survie (salaire) et sécurité (stabilité) jusqu'à l'appartenance, l'estime et l'accomplissement personnel.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Achats & Fournisseurs",
      "question": "Associez chaque critère de sélection d'un fournisseur à ses indicateurs correspondants :",
      "pairs": [
        [
          "Délais",
          "Durée, respect, niveau des retards"
        ],
        [
          "Qualité",
          "Constance, fiabilité, % rebuts"
        ],
        [
          "Prix",
          "Niveau, conditions de paiement"
        ],
        [
          "Services",
          "Service après-vente, flexibilité"
        ],
        [
          "Localisation",
          "Prise en charge des frais logistiques"
        ]
      ],
      "explanation": "Les 5 critères d'évaluation fournisseur vus en cours sont Délais, Qualité, Prix, Services et Localisation.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Économie du Luxembourg",
      "question": "Why do enterprises choose to lodge in Luxembourg? Sélectionnez les facteurs d'attractivité exacts :",
      "options": [
        "Position géographique centrale en Europe offrant un accès direct au marché unique européen",
        "Stabilité politique, économique et sociale élevée",
        "Main-d'œuvre qualifiée et multilingue (français, allemand, anglais, luxembourgeois)",
        "Cadre fiscal compétitif et écosystème financier et numérique très développé",
        "Coût immobilier le plus bas d'Europe et absence totale de réglementation du travail"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "Le Luxembourg attire les entreprises par sa stabilité, sa position centrale en UE, sa main-d'œuvre multilingue, son cadre fiscal/réglementaire et ses infrastructures financières et TIC.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Entretien d'embauche",
      "question": "Quelles sont les questions pertinentes à poser aux Ressources humaines en fin d'entretien (section 6.1) ?",
      "options": [
        "Pourquoi avez-vous retenu ma candidature ?",
        "Quelles perspectives de carrières s'offrent à moi ?",
        "Quels sont les projets futurs de l'entreprise ?",
        "Quel est le salaire exact et la situation familiale du DRH ?"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Les trois questions recommandées portent sur les raisons de la sélection de votre candidature, les perspectives d'évolution et les projets futurs de l'entreprise.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Entretien d'embauche",
      "question": "Parmi ces questions, lesquelles sont des « questions tabous » (illégales/discriminatoires) qu'un recruteur n'a pas le droit de poser en entretien ?",
      "options": [
        "Nationalité d'origine, pratique d'une religion ou appartenance politique/syndicale",
        "État de santé, grossesse, désir de mariage ou d'enfants",
        "Situation financière, profession du conjoint ou statut de fumeur",
        "Expériences professionnelles passées et maîtrise technique d'un langage de programmation"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "Toute question relevant de la vie privée, origine, santé/grossesse, religion, opinions politiques/syndicales, situation familiale ou financière est interdite car discriminatoire.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.3) & Fiches_revision_questions_exam.pdf (p.3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Ressources Humaines",
      "question": "Quelles sont les 5 missions des ressources humaines présentées dans le cycle RH ?",
      "options": [
        "Stratégie",
        "Recrutement",
        "Formation",
        "Bien-être",
        "Administration",
        "Audit fiscal externe"
      ],
      "answer": [
        0,
        1,
        2,
        3,
        4
      ],
      "explanation": "Les 5 missions des RH sont : 1. Stratégie, 2. Recrutement, 3. Formation, 4. Bien-être, 5. Administration.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.4)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Droit du travail (CDD)",
      "question": "Quelles raisons/tâches justifient légalement le recrutement d'un salarié en CDD (Contrat à Durée Déterminée) ?",
      "options": [
        "Remplacement d'un salarié absent (congé maternité, parental, maladie longue durée)",
        "Accroissement temporaire du volume de travail ou activité saisonnière",
        "Gestion d'un projet spécifique limité dans le temps ou travaux urgents exceptionnels",
        "Recrutement de personnes inscrites à l'ADEM ou poste où le CDI n'est pas d'usage",
        "Pourvoir de façon permanente un emploi durable lié à l'activité normale de l'entreprise"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "Un CDD répond à un besoin précis et temporaire (remplacement, pic d'activité, saisonnier, projet limité, urgence, ADEM), jamais à un emploi permanent normal.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.4) & Fiches_revision_questions_exam.pdf (p.2-3)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Droit du travail (Rupture)",
      "question": "Quels motifs constituent une faute grave de l'employeur justifiant une démission sans préavis du salarié ?",
      "options": [
        "Pas d'affiliation du salarié à la sécurité sociale",
        "Non-paiement ou paiement tardif répété des salaires",
        "Refus de congés répété et systématique",
        "Harcèlement d'un salarié non pris en compte par l'employeur",
        "Refus d'accorder une augmentation de salaire non contractuelle"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "L'absence d'affiliation sociale, le non-paiement répété des salaires, le refus systématique de congés et l'inaction face au harcèlement sont des fautes graves de l'employeur.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.5)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Droit du travail (Rupture)",
      "question": "Quels sont les motifs légitimes d'un licenciement avec préavis ?",
      "options": [
        "Performance insuffisante par rapport à la fonction",
        "Absences fréquentes pour cause de maladie",
        "Comportement inadéquat avec ses collègues ou les clients",
        "Raisons économiques dues à des difficultés financières",
        "Appartenance à un syndicat ou grossesse de la salariée"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "Un licenciement avec préavis peut être fondé sur l'insuffisance professionnelle, des absences maladie fréquentes perturbant le service, un comportement inadéquat ou des raisons économiques.",
      "source": "Introduction à la vie professionnelle Exam – 20.12.2023 (p.5)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Fonction Achat",
      "question": "Distinguez les rôles de la fonction « Achats » et de la fonction « Approvisionnement » :",
      "pairs": [
        [
          "Achats (moyen et long terme)",
          "Définition de la politique d'achat, anticipation des besoins/budgets, prospection/sélection fournisseurs, analyse du marché, négociation des prix et conditions (orientation externe)"
        ],
        [
          "Approvisionnement (court terme)",
          "Gestion des commandes et des stocks, suivi régulier des fournisseurs, réponse aux demandes d'achat, gestion des litiges et respect des délais (orientation interne)"
        ]
      ],
      "explanation": "Les Achats ont une vision stratégique externe (moyen/long terme, négociation, fournisseurs), tandis que l'Approvisionnement gère l'opérationnel interne à court terme (commandes, stocks, délais).",
      "source": "Fiches_revision_questions_exam.pdf (p.1)",
      "isGenerated": false,
      "difficulty": 2
    },
    {
      "type": "multi",
      "unit": "Digitalisation Finance",
      "question": "Comment se manifeste la digitalisation de la fonction Finance ?",
      "options": [
        "Envoi automatisé de rappels de paiement",
        "Robot-conseillers proposant des investissements personnalisés",
        "Opérations bancaires en ligne et via smartphone",
        "Machine learning pour calculer le risque de crédit et détection automatique des fraudes",
        "Suppression de toute comptabilité et paiement uniquement en espèces"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "La digitalisation financière englobe automatisation des rappels, robo-advisors, banque mobile/en ligne, scoring crédit par ML et détection de fraude.",
      "source": "Fiches_revision_questions_exam.pdf (p.1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "mcq",
      "unit": "Recrutement",
      "question": "Qu'est-ce qu'un Assessment Center ?",
      "options": [
        "Un centre spécialisé évaluant les candidats via tests psychologiques, mises en situation concrètes, gestion du stress, résolution de problèmes, interaction de groupe et adhésion aux valeurs",
        "Un organisme public chargé uniquement de verser les allocations de chômage",
        "Un logiciel comptable servant à calculer automatiquement la TVA mensuelle",
        "Une plateforme d'achat de matériel informatique pour les entreprises"
      ],
      "answer": 0,
      "explanation": "Un Assessment Center soumet les candidats à des simulations, tests psychotechniques et travaux de groupe pour observer leurs compétences comportementales et décisionnelles.",
      "source": "Fiches_revision_questions_exam.pdf (p.1)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Économie du Luxembourg",
      "question": "Citez les principaux secteurs d'activité au Luxembourg vus en cours :",
      "options": [
        "Finance et assurances",
        "Technologies de l'information et de la communication (TIC)",
        "Logistique et transport / Commerce et e-commerce",
        "Industrie / production, Artisanat, Santé et Services",
        "Exploitation pétrolière offshore et construction navale océanique"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "Les 8 secteurs clés listés dans la fiche sont : Artisanat, Commerce/e-commerce, Logistique/transport, Finance/assurances, Santé, Industrie/production, TIC et Services.",
      "source": "Fiches_revision_questions_exam.pdf (p.1-2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Personal Branding",
      "question": "Associez les 5 composantes du Personal Branding à leur rôle :",
      "pairs": [
        [
          "Objectif",
          "Se démarquer de la concurrence"
        ],
        [
          "Identité",
          "Mettre en avant ses spécificités"
        ],
        [
          "Style",
          "Choix du positionnement professionnel"
        ],
        [
          "Communication",
          "Message et image véhiculés"
        ],
        [
          "E-réputation",
          "Image visible sur Internet"
        ]
      ],
      "explanation": "Le Personal Branding combine objectif de différenciation, identité, style, communication et e-réputation.",
      "source": "Fiches_revision_questions_exam.pdf (p.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Droit du travail (Contrat)",
      "question": "Quelles sont les composantes obligatoires ou usuelles d'un contrat de travail ?",
      "options": [
        "Identité des parties, date de début et lieu de travail",
        "Nature de l'emploi et durée du travail",
        "Salaire et avantages éventuels, congés payés",
        "Délais de préavis, durée de la période d'essai et clauses spécifiques (non-concurrence, mobilité)",
        "Relevé complet des opinions politiques et religieuses du salarié"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "Un contrat de travail précise parties, date/lieu, fonction, horaires, rémunération, congés, préavis, période d'essai et éventuelles clauses (non-concurrence, mobilité).",
      "source": "Fiches_revision_questions_exam.pdf (p.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "multi",
      "unit": "Entrepreneuriat (Luxembourg)",
      "question": "Quels services ou concepts propose la House of Entrepreneurship au Luxembourg ?",
      "options": [
        "Accompagnement des créateurs d'entreprise",
        "Information sur les démarches administratives",
        "Conseil juridique et financier",
        "Aide à l'élaboration du business plan et orientation vers les aides et subventions disponibles",
        "Gestion obligatoire de la paie de toutes les banques européennes"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "La House of Entrepreneurship est le guichet d'accompagnement des entrepreneurs (démarches, conseils juridiques/financiers, business plan, subventions).",
      "source": "Fiches_revision_questions_exam.pdf (p.2)",
      "isGenerated": false,
      "difficulty": 1
    },
    {
      "type": "match",
      "unit": "Création d'entreprise (Luxembourg)",
      "question": "Associez chaque étape de la création d'une entreprise au Luxembourg à son délai indicatif :",
      "pairs": [
        [
          "Autorisation d'établissement",
          "1 à 4 semaines"
        ],
        [
          "Inscription au Registre de Commerce et des Sociétés (RCS)",
          "24 heures"
        ],
        [
          "Affiliation au Centre Commun de la Sécurité Sociale (CCSS)",
          "1 semaine"
        ],
        [
          "Inscription à la TVA",
          "2 à 4 semaines"
        ]
      ],
      "explanation": "Les 4 étapes administratives et leurs délais typiques au Luxembourg : autorisation d'établissement (1-4 sem.), RCS (24h), CCSS (1 sem.), TVA (2-4 sem.).",
      "source": "Fiches_revision_questions_exam.pdf (p.3)",
      "isGenerated": false,
      "difficulty": 2
    }
  ]
};

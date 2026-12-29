/* ==========================================================================
   BinfoLingo — Semester & Subject Registry (Semestres 1 à 5)
   ========================================================================== */
window.BinfoData = {
  questions: {
    s1: {},
    s2: {},
    s3: {},
    s4: {},
    s5: {}
  },
  semesters: [
    {
      id: "s1",
      short: "S1",
      name: "Semestre 1",
      emoji: "🌱",
      desc: "Fondamentaux : Maths, OS1, Stats & Programmation",
      color: "#58CC02",
      colorDark: "#46A302",
      subjects: [
        {
          id: "maths_discretes_1",
          name: "Maths Discrètes 1",
          emoji: "🔢",
          color: "#58CC02",
          colorDark: "#46A302",
          desc: "Logique, ensembles, récurrence, combinatoire, modulo et graphes"
        },
        {
          id: "calculus",
          name: "Calculus",
          emoji: "∫",
          color: "#1CB0F6",
          colorDark: "#1899D6",
          desc: "Limites, dérivées, intégrales, séries et équations différentielles"
        },
        {
          id: "operating_systems_1",
          name: "Operating Systems 1",
          emoji: "🖥️",
          color: "#FF9600",
          colorDark: "#DC7F00",
          desc: "Processus, threads, ordonnancement, mémoire et fichiers"
        },
        {
          id: "statistiques",
          name: "Statistiques",
          emoji: "📊",
          color: "#CE82FF",
          colorDark: "#A552DB",
          desc: "Moyenne, variance, lois usuelles, tests et corrélation"
        },
        {
          id: "intro_informatique",
          name: "Intro à l'Informatique",
          emoji: "💡",
          color: "#00CD9C",
          colorDark: "#00A37C",
          desc: "Représentation binaire, architecture de base et concepts clés"
        },
        {
          id: "programming_1",
          name: "Programming 1",
          emoji: "💻",
          color: "#FF4B4B",
          colorDark: "#EA2B2B",
          desc: "Types, boucles, fonctions, tableaux et récursivité"
        },
        {
          id: "programming_1_bonus",
          name: "Programming 1 — Bonus",
          emoji: "🎁",
          color: "#FF5A5F",
          colorDark: "#C93F44",
          desc: "Campagne bonus basée sur les exemples des lectures et les exercices des labs"
        }
      ]
    },
    {
      id: "s2",
      short: "S2",
      name: "Semestre 2",
      emoji: "🚀",
      desc: "Algèbre, probabilités, algo, POO et graphisme",
      color: "#1CB0F6",
      colorDark: "#1899D6",
      subjects: [
        {
          id: "algorithms_1",
          name: "Algorithms 1",
          emoji: "⚡",
          color: "#FF9600",
          colorDark: "#DC7F00",
          desc: "Complexité, tris, récursivité et structures de données"
        },
        {
          id: "discrete_maths_2",
          name: "Discrete Maths 2",
          emoji: "🕸️",
          color: "#58CC02",
          colorDark: "#46A302",
          desc: "Graphes, arbres, chemins, relations et combinatoire avancée"
        },
        {
          id: "linear_algebra",
          name: "Linear Algebra",
          emoji: "📐",
          color: "#1CB0F6",
          colorDark: "#1899D6",
          desc: "Matrices, déterminants, espaces vectoriels et valeurs propres"
        },
        {
          id: "probabilites",
          name: "Probabilités",
          emoji: "🎲",
          color: "#CE82FF",
          colorDark: "#A552DB",
          desc: "Bayes, variables aléatoires, espérance et distributions"
        },
        {
          id: "intro_graphics",
          name: "Intro to Graphics",
          emoji: "🎨",
          color: "#FF86D0",
          colorDark: "#E062AD",
          desc: "Transformations 2D/3D, pipeline graphique, éclairage et couleurs"
        },
        {
          id: "programming_2",
          name: "Programming 2",
          emoji: "🧩",
          color: "#00CD9C",
          colorDark: "#00A37C",
          desc: "POO, héritage, interfaces, exceptions et collections"
        }
      ]
    },
    {
      id: "s3",
      short: "S3",
      name: "Semestre 3",
      emoji: "⚙️",
      desc: "Systèmes, réseaux, génie logiciel, web & Java GUI",
      color: "#FF9600",
      colorDark: "#DC7F00",
      subjects: [
        {
          id: "os_2",
          name: "Operating Systems 2",
          emoji: "🧵",
          color: "#FF9600",
          colorDark: "#DC7F00",
          desc: "Synchronisation, deadlocks, mémoire virtuelle et systèmes de fichiers"
        },
        {
          id: "algorithms_2",
          name: "Algorithms 2",
          emoji: "🗺️",
          color: "#58CC02",
          colorDark: "#46A302",
          desc: "Programmation dynamique, gloutons, graphes et NP-complétude"
        },
        {
          id: "networks_1",
          name: "Networks 1",
          emoji: "🌐",
          color: "#1CB0F6",
          colorDark: "#1899D6",
          desc: "OSI/TCP-IP, subnetting, routage, DNS, HTTP et couche transport"
        },
        {
          id: "programming_3",
          name: "Programming 3",
          emoji: "📱",
          color: "#CE82FF",
          colorDark: "#A552DB",
          desc: "Java Swing, événements, threads UI et fondamentaux Android"
        },
        {
          id: "software_engineering",
          name: "Software Engineering",
          emoji: "🏗️",
          color: "#00CD9C",
          colorDark: "#00A37C",
          desc: "Modèles de cycle de vie, UML, Agile, exigences et architecture"
        },
        {
          id: "web_development",
          name: "Web Development",
          emoji: "🌍",
          color: "#FF4B4B",
          colorDark: "#EA2B2B",
          desc: "HTML, CSS, JavaScript, DOM, HTTP, REST et sécurité web"
        }
      ]
    },
    {
      id: "s4",
      short: "S4",
      name: "Semestre 4",
      emoji: "🔬",
      desc: "Data Science, tests logiciels, UX et psycho de groupe",
      color: "#CE82FF",
      colorDark: "#A552DB",
      subjects: [
        {
          id: "datascience",
          name: "Data Science",
          emoji: "📈",
          color: "#1CB0F6",
          colorDark: "#1899D6",
          desc: "Machine Learning, métriques, prétraitement, régression et clustering"
        },
        {
          id: "software_testing",
          name: "Software Testing",
          emoji: "🧪",
          color: "#58CC02",
          colorDark: "#46A302",
          desc: "Boîte noire/blanche, couverture, JUnit, mutation et régression"
        },
        {
          id: "interaction_design",
          name: "Interaction Design",
          emoji: "🖱️",
          color: "#FF86D0",
          colorDark: "#E062AD",
          desc: "Heuristiques de Nielsen, affordance, prototypage et évaluation UX"
        },
        {
          id: "psychologie",
          name: "Psychologie du groupe",
          emoji: "🧠",
          color: "#CE82FF",
          colorDark: "#A552DB",
          desc: "Dynamique de groupe, biais décisionnels, conflits et gouvernance"
        }
      ]
    },
    {
      id: "s5",
      short: "S5",
      name: "Semestre 5",
      emoji: "🎓",
      desc: "Spécialisation : Cloud, Big Data, Sécurité & Design Patterns",
      color: "#00CD9C",
      colorDark: "#00A37C",
      subjects: [
        {
          id: "big_data",
          name: "Big Data",
          emoji: "🗄️",
          color: "#FF9600",
          colorDark: "#DC7F00",
          desc: "Hadoop, MapReduce, Spark, HDFS, NoSQL et streaming"
        },
        {
          id: "cloud_apps",
          name: "Cloud-Based Apps",
          emoji: "☁️",
          color: "#1CB0F6",
          colorDark: "#1899D6",
          desc: "IaaS/PaaS/SaaS, Docker, microservices, scalabilité et résilience"
        },
        {
          id: "design_patterns",
          name: "Design Patterns",
          emoji: "🧱",
          color: "#58CC02",
          colorDark: "#46A302",
          desc: "Patterns GoF créationnels, structurels, comportementaux et SOLID"
        },
        {
          id: "it_security",
          name: "IT Security",
          emoji: "🔐",
          color: "#FF4B4B",
          colorDark: "#EA2B2B",
          desc: "Cryptographie, CIA, attaques web, authentification et protocoles"
        },
        {
          id: "java_enterprise",
          name: "Java Enterprise",
          emoji: "☕",
          color: "#CE82FF",
          colorDark: "#A552DB",
          desc: "Jakarta EE, CDI, JPA, Servlets, REST (JAX-RS) et transactions"
        },
        {
          id: "vie_professionnelle",
          name: "Vie Professionnelle",
          emoji: "💼",
          color: "#00CD9C",
          colorDark: "#00A37C",
          desc: "Droit du travail, RGPD, éthique IT, gestion de projet et entreprise"
        }
      ]
    }
  ]
};

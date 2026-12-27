# BinfoLingo

BinfoLingo est une application web de révision pour les étudiants en BINFO. Elle transforme les questions des cours et des examens en leçons courtes et interactives, dans un parcours inspiré des applications d'apprentissage gamifiées.

## Aperçu

<div align="center">
  <img src="screenshots/parcours.png" width="49%" alt="Parcours de révision de Calculus avec ses unités et leçons" />
  <img src="screenshots/question-maths.png" width="49%" alt="Question de Calculus avec une formule mathématique" />
</div>

## Fonctionnalités

- **Semestres 1 à 5** : choix d'un semestre et d'une matière, avec chargement des banques de questions à la demande.
- **Leçons guidées** : questions regroupées par unité, avec un défi de synthèse en fin de parcours.
- **Cinq formats de quiz** : choix multiple, réponses multiples, vrai/faux, réponse écrite et associations.
- **Révisions personnalisées** : entraînement rapide, mélange par semestre et reprise des erreurs.
- **Progression** : XP, objectif quotidien, série de jours, vies, suivi des leçons et badges.
- **Confort d'utilisation** : affichage des formules avec KaTeX, thèmes clair/sombre, effets sonores et interface adaptée au mobile.
- **Progression enregistrée localement** dans le navigateur (`localStorage`).

Les questions sont identifiées comme annales ou exercices générés dans l'interface afin de distinguer leur source.

## Démarrer le site

Le projet est une application statique : aucune compilation ni installation de dépendances n'est requise. Depuis la racine du dépôt, lance un serveur local :

```bash
python3 -m http.server 8000
```

Ouvre ensuite [http://localhost:8000](http://localhost:8000).

Une connexion Internet est nécessaire pour charger les polices et KaTeX depuis leurs CDN. Les fichiers de l'application et les banques de questions restent dans le dépôt.

## Structure du projet

```text
.
├── index.html          # Point d'entrée de l'application
├── styles.css          # Styles et mise en page responsive
├── data/
│   ├── registry.js     # Catalogue des semestres et matières
│   └── sem1.js ...     # Banques de questions par semestre
├── js/
│   ├── app.js          # Interface et moteur de quiz
│   ├── storage.js      # Progression et badges
│   ├── sound.js        # Effets sonores
│   └── mascot.js       # Mascotte et confettis
└── screenshots/        # Captures intégrées à ce README
```

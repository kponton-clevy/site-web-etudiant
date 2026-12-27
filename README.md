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
- **Mode examen chronométré** : durée configurable, score et historique des sessions.
- **Recherche multicritère** : filtre par semestre, matière, difficulté, origine et année.
- **Révision espacée et favoris** : questions à revoir automatiquement, quiz et fiches de mémorisation.
- **Statistiques détaillées** : maîtrise par matière, thèmes à retravailler et résultats d'examen.
- **Sauvegarde de progression** : export JSON, import validé avec confirmation de remplacement et réinitialisation depuis les paramètres.
- **Progression enregistrée localement** dans le navigateur (`localStorage`), sans compte ni envoi vers un serveur.
- **Application installable et utilisable hors ligne** : après une première ouverture sur HTTPS ou localhost, le site, les banques et les formules restent disponibles hors connexion.
- **Confort d'utilisation** : formules rendues localement avec KaTeX, thèmes clair/sombre, effets sonores et interface adaptée au mobile.

Les questions sont identifiées comme annales ou exercices générés dans l'interface afin de distinguer leur source.

## Démarrer le site

Le projet est une application statique : aucune compilation ni installation de dépendances n'est requise. Depuis la racine du dépôt, lance un serveur local :

```bash
python3 -m http.server 8000
```

Ouvre ensuite [http://localhost:8000](http://localhost:8000).

Le service worker met en cache l'application et les banques lors de la première ouverture. Les polices web demandent une connexion, mais une police système de remplacement est utilisée hors ligne.

## Applications de bureau bêta

BinfoLingo peut aussi être lancé comme application de bureau Electron :

- **Windows** : installateur NSIS `.exe` (x64).
- **macOS** : image `.dmg` universelle (Apple Silicon et Intel).
- **Linux** : `.AppImage` et paquet Debian `.deb` (x64).

Les versions bêta sont construites séparément sur des runners natifs Windows, macOS et Linux par GitHub Actions. Après un push sur `main`, télécharge les installateurs depuis les artefacts du workflow **Build desktop beta**. Les builds bêta ne sont pas signés : Windows et macOS peuvent afficher un avertissement de sécurité au premier lancement.

Pour démarrer l'application en développement, installe Node.js 22 ou ultérieur, puis lance :

```bash
npm ci
npm start
```

Pour construire localement, utilise `npm run build:win`, `npm run build:mac` ou `npm run build:linux` sur le système correspondant.

## Structure du projet

```text
.
├── index.html          # Point d'entrée de l'application
├── desktop/main.cjs    # Fenêtre Electron et sécurité du rendu
├── package.json        # Scripts et configuration des installateurs
├── package-lock.json   # Versions reproductibles des outils de build
├── .github/workflows/  # Builds bêta natifs pour les trois systèmes
├── assets/             # Icônes web et icônes natives
├── manifest.webmanifest # Métadonnées d'installation PWA
├── sw.js               # Cache hors ligne de l'application et des banques
├── styles.css          # Styles et mise en page responsive
├── data/
│   ├── registry.js     # Catalogue des semestres et matières
│   └── sem1.js ...     # Banques de questions par semestre
├── js/
│   ├── app.js          # Interface et moteur de quiz
│   ├── storage.js      # Progression et badges
│   ├── sound.js        # Effets sonores
│   └── mascot.js       # Mascotte et confettis
├── vendor/katex/       # KaTeX et polices pour les maths hors ligne (licence incluse)
└── screenshots/        # Captures intégrées à ce README
```

# BinfoLingo

BinfoLingo est une application de bureau multiplateforme pour réviser les cours et examens BINFO. Elle transforme les questions en leçons courtes et interactives, dans un parcours inspiré des applications d'apprentissage gamifiées. La progression est conservée localement, sans compte.

Des installateurs bêta sont disponibles pour Windows, macOS et Linux. Une version navigateur/PWA reste aussi utilisable.

## Aperçu

<div align="center">
  <img src="screenshots/parcours.png" width="49%" alt="Parcours de révision de Calculus avec ses unités et leçons" />
  <img src="screenshots/question-maths.png" width="49%" alt="Question de Calculus avec une formule mathématique" />
</div>

## Fonctionnalités

- **Semestres 1 à 5** : choix d'un semestre et d'une matière, avec chargement des banques de questions à la demande.
- **Leçons guidées** : questions regroupées par unité, avec un défi de synthèse en fin de parcours.
- **Questions mélangées** à chaque lancement de quiz, sans modifier l'organisation du parcours.
- **Français / English** : choix de la langue au premier lancement, modifiable ensuite dans les paramètres; questions et interface suivent la langue choisie.
- **Cinq formats de quiz** : choix multiple, réponses multiples, vrai/faux, réponse écrite et associations.
- **Vies** : les erreurs et questions passées coûtent une vie en leçon; les entraînements et révisions terminés rendent jusqu'à deux vies.
- **Révisions personnalisées** : entraînement rapide, mélange par semestre et reprise des erreurs.
- **Mode examen chronométré** : durée configurable, score et historique des sessions.
- **Recherche multicritère** : filtre par semestre, matière, difficulté, origine et année.
- **Révision espacée et favoris** : questions à revoir automatiquement, quiz et fiches de mémorisation.
- **Statistiques détaillées** : maîtrise par matière, thèmes à retravailler et résultats d'examen.
- **Sauvegarde de progression** : export JSON, import validé avec confirmation de remplacement et réinitialisation depuis les paramètres.
- **Progression enregistrée localement** sur l'appareil (`localStorage`), sans compte ni envoi vers un serveur.
- **Utilisation hors ligne** : l'application de bureau embarque les banques et les formules; la version PWA les met en cache après une première ouverture sur HTTPS ou localhost.
- **Confort d'utilisation** : formules rendues localement avec KaTeX, thèmes clair/sombre, effets sonores et interface adaptée au mobile.

Les questions sont identifiées comme annales ou exercices générés dans l'interface afin de distinguer leur source.

## Télécharger l'application

La dernière version bêta est publiée sur [GitHub Releases](https://github.com/kponton-clevy/site-web-etudiant/releases/tag/v0.1.0-beta.3) :

- **Windows** : installateur `.exe` (x64).
- **macOS** : image `.dmg` universelle pour Intel et Apple Silicon.
- **Linux** : `.AppImage` ou paquet Debian `.deb` (x64).
- **Android** : APK bêta installable manuellement (Android 7.0 ou ultérieur).

L’APK Android est une version bêta à installer manuellement, non destinée au Play Store. Les installateurs Windows et macOS ne sont pas signés; le système peut afficher un avertissement au premier lancement. Cette version est une bêta.

## Utiliser la version navigateur/PWA

Le dépôt contient aussi une version statique, utilisable dans un navigateur et installable comme PWA. Aucune dépendance n'est requise pour la servir localement :

```bash
python3 -m http.server 8000
```

Ouvre ensuite [http://localhost:8000](http://localhost:8000). Le service worker met en cache l'application et les banques après la première ouverture. Les polices web demandent une connexion; une police système de remplacement est utilisée hors ligne.

## Développement de l'application de bureau

Installe Node.js 22 ou ultérieur, puis lance Electron en mode développement :

```bash
npm ci
npm start
```

Pour construire un installateur localement, utilise `npm run build:win`, `npm run build:mac` ou `npm run build:linux` sur le système correspondant. Les versions distribuées sont générées par GitHub Actions sur des runners natifs.

## Structure du projet

```text
.
├── index.html          # Interface partagée avec la version navigateur/PWA
├── desktop/main.cjs    # Point d'entrée Electron et sécurité du rendu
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

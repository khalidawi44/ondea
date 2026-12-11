# Ondéa : règles du dépôt

- Appli web (PWA) servie par GitHub Pages depuis `main` à la racine : https://khalidawi44.github.io/ondea/
- À chaque modification : incrémenter `VERSION` dans `sw.js` (et `APPV` dans `app.js`), sinon les téléphones gardent l'ancienne version. Ajouter tout nouveau fichier de l'interface à `SHELL` dans `sw.js`.
- Vérifier `node --check app.js` et `node --check sw.js`, puis tester au format iPhone (390 × 844) avec Playwright avant de pousser.
- Sources : catalogue libre (Internet Archive netlabels avec `licenseurl`, Jamendo via l'API Openverse), fichiers importés par l'utilisateur, et YouTube uniquement par le lecteur officiel (IFrame API, clé personnelle de l'utilisateur gardée sur son téléphone). Ne jamais ajouter d'enregistrement, de capture ou de téléchargement de YouTube ou de musique protégée. Le lecteur YouTube reste visible (au moins 200 × 200 px).
- Mise à jour : automatique (service worker), et manuelle par appui long de deux secondes en haut de l'écran ou en tirant la page vers le bas.
- Données de l'utilisateur dans IndexedDB `ondea` (stores kv, blobs, cache) : ne jamais changer les clés sans migration.
- Textes en français simple, sans tiret long.

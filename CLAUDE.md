# Ondéa : règles du dépôt

- Appli web (PWA) servie par GitHub Pages depuis `main` à la racine : https://khalidawi44.github.io/ondea/
- À chaque modification : incrémenter `VERSION` dans `sw.js` (et `APPV` dans `app.js`), sinon les téléphones gardent l'ancienne version. Ajouter tout nouveau fichier de l'interface à `SHELL` dans `sw.js`.
- Vérifier `node --check app.js` et `node --check sw.js`, puis tester au format iPhone (390 × 844) avec Playwright avant de pousser.
- Musique : uniquement des sources libres (Internet Archive netlabels avec `licenseurl`). Ne jamais ajouter d'enregistrement ou de téléchargement de musique protégée (YouTube, etc.).
- Données de l'utilisateur dans IndexedDB `ondea` (stores kv, blobs, cache) : ne jamais changer les clés sans migration.
- Textes en français simple, sans tiret long.

# Portfolio de Nour Azouzi

Site statique (Vite + JavaScript, aucune dépendance autre que Vite), publié gratuitement avec GitHub Pages.
Chaque `git push` sur la branche `main` reconstruit et redéploie le site automatiquement (voir `.github/workflows/deploy.yml`).

## Où modifier le contenu
- `index.html` : textes, compétences, formation, contact
- `src/main.js` : le parcours (tableau `ROLES` en haut du fichier)
- `src/style.css` : couleurs (variables en haut) et mise en page
- `public/CV_NourAzouzi-fr.pdf` : remplace le fichier par ta nouvelle version en gardant le même nom

## Tester sur ton ordinateur (facultatif, Node.js 20+ requis)
```
npm install
npm run dev       # aperçu en direct sur http://localhost:5173
npm run build     # génère le dossier dist/
npm run preview   # teste la version construite
```

## Publier
1. Crée un dépôt public sur github.com (sans README ni .gitignore).
2. Dans le dépôt : Settings > Pages > Source : GitHub Actions.
3. Dans ce dossier :
```
git init
git add .
git commit -m "Premier commit : portfolio"
git branch -M main
git remote add origin https://github.com/TON-PSEUDO/NOM-DU-DEPOT.git
git push -u origin main
```
4. Onglet Actions : attends la coche verte. Le site est à https://TON-PSEUDO.github.io/NOM-DU-DEPOT/
   (ou https://TON-PSEUDO.github.io/ si le dépôt s'appelle TON-PSEUDO.github.io).

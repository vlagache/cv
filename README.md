# CV de Vincent Lagache

Une page HTML simple, en ligne ici : https://vlagache.github.io/cv/

![Aperçu du CV](cv.png)

- Le contenu est dans `index.html`.
- La mise en page est dans `style.css`.

## Lancer en local

```
npm install
npm run dev
```

La page est servie sur http://localhost:5173/cv/ et se recharge à chaque modification.

Pour refaire le PDF en local (avec `npm run dev` lancé dans un autre terminal) :

```
npm run pdf
```

## Mettre en ligne

Un `git push` sur `master` suffit : GitHub Actions génère le PDF
(`scripts/generatePdf.js`), construit le site et le publie sur GitHub Pages.

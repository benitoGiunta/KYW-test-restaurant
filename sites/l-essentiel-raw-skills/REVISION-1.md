# Révision 1 · L'Essentiel (raw-skills), d'après REVUE-1.md

Périmètre : F0, F1, F2. Les F3 ne sont pas traités. Vérifications : `pnpm build:site` (OK), mesures Playwright ciblées, 0 erreur console.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | règle `.panneau.vu` ajoutée dans la media query (`mouvement.css`) | 390, 768, 1440 : `clip-path: inset(0px)`, image chargée |
| F1-1 | corrigé | HTML neutre (horaires + lien fermetures), état et jour surligné calculés chez le visiteur à l'heure de Bruxelles (`Etat.astro`, `site.ts`, `infos.astro`) | horloge au 01/01, 07/01, 25/02 et 12/11/2027 : état exact ; sans JS : texte neutre |
| F1-2 | corrigé | `slice` retiré ; toutes les périodes non terminées, les passées retirées côté client (`infos.astro`) | 7 périodes au 01/01, dont 07–11/11 et à partir du 19/12 |
| F1-3 | corrigé | `--entete: 5.875rem` sous 52rem (`global.css`) | en-tête 94 px, sous-navigation à `top: 94px` |
| F1-4 | corrigé | citation entre « » et sourcée (`index.astro`) | capture `salle-390.png` |
| F1-5 | corrigé | SVG supprimé, bloc adresse et itinéraire, titre « Nous trouver » (`infos.astro`, `global.css`) | « Plan stylisé » absent de `dist/` |
| F2-1 | corrigé | le masque porte sur le tracé, plus sur la boîte observée (`mouvement.css`) | 390, 768, 1440 : `vu` et tracé visible |
| F2-2 | corrigé | remplissages retirés ou remplacés ; terrasse sur les jardins (dossier, fait 9) ; « 800 m » retiré de la phrase sous le titre (`maison.astro`, `site.ts`, `index.astro`, `carte.astro`) | grep dans `dist/` : 0 occurrence des anciennes phrases |
| F2-3 | corrigé | sous 40rem, sous-navigation sur deux colonnes (`global.css`) | 360, 390, 620 : 4 liens visibles, pas de débordement |
| F2-4 | corrigé | sous 30rem, supplément sous le nom (`global.css`) | homard : nom sur 100 % de la ligne à 360 et 390 |
| F2-5 | corrigé | photos des chambres empilées en grand, chambres en liste, numéros retirés (`maison.astro`, `global.css`, `DESIGN.md`) | 626 px à 1440, 350 px à 390, images chargées |
| F2-6 | corrigé | « » avec espaces insécables (`index.astro`, `maison.astro`) | captures accueil et maison |

À noter : les captures pleine page de `/maison/` peuvent montrer des photos vides (chargement différé + révélation au défilement). En défilant jusqu'à chaque photo, elles sont chargées à 390 et 1440.

Reste : F3-1 à F3-4. Le script temporaire `scripts/l-essentiel-rev-check.mjs` n'a pas été supprimé (suppression refusée par le contrôle de permissions) ; à retirer à la main.

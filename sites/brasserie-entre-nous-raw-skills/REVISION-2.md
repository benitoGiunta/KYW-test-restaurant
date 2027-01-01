# Révision raw-skills · Brasserie Entre Nous · passe 2 (révision de REVUE-2)

5 corrigés (0 F0, 3 F1, 2 F2), 0 refusé, 0 impossible. F3 (S06 à S11) non traités : hors périmètre.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| S01 | corrigé | seul « Rue » passe en minuscule (`src/pages/index.astro`) | `meta description` et `og:description` de `dist/` : « au 83, rue des Carmes » |
| S02 | corrigé | `soir&nbsp;?` (`src/pages/carte.astro`) | « soir ? » sur la même ligne à 360, 390, 768, 1440 |
| S03 | corrigé | « familiale » retiré du h1 et de la description ; h1 « Une brasserie belge, à Namur » (`src/pages/maison.astro`, `generer-visuels.mjs`) ; `og/maison.jpg` régénérée | grep « familial » dans les HTML de `dist/` : 0 ; image OG relue |
| S04 | corrigé | vignette retirée de « La maison », remplacée par une phrase (terrasse, événements privés) et un lien vers « Venir » (`src/pages/maison.astro`, `DESIGN.md`) | la liste des services n'est plus que sur `infos/` ; capture du bloc à 390 et 1440 |
| S05 | corrigé | retour forcé avant « rue » sous 40rem, « rue des Carmes » insécable, h1 d'accueil réduit à `min(3.25rem, 12.5vw)` au téléphone (`src/pages/index.astro`, `src/styles/global.css`) | lignes mesurées à 360 et 390 : « rue des Carmes » entier (h1 et h2) ; à 320, 360, 390, 640 aucun bord droit au-delà de la fenêtre |

Hypothèse : « belge » reste souligné à la place de « familiale » (le dossier dit « brasserie belge traditionnelle »).

Constaté, non traité (F3) : à 360 px, la flèche du bouton « Réserver par téléphone » passe à la ligne sur l'accueil.

Build : `pnpm build:site` via `scripts/q.sh`, 5 pages ; aucune ressource `_astro` citée ne manque. Pas de QA complète, pas de commit ni de publication : `data/suivi.html` et `dist/suivi/index.html` sont en conflit de fusion dans l'arbre partagé (hors de ce site, non touchés).

# Leçons · portfolio-anti-slop (rôle 06c, v5.1)

Créé le 27/12/2026 avec la v5.1 : leçons du chantier anti-slop des restaurants (`agents/lecons/anti-slop.md`) qui valent
pour tout corps de métier ; les pièges majeurs sont déjà dans le rôle et dans `REGLES.md` (garde-fous de méthode).

- 2026-12-27 · repris des restaurants : `npx -y impeccable@4.13.20 detect` échoue parfois (« impeccable: not found ») ; passer par `scripts/impeccable-distincts.mjs` (qui écrit `npx -y -p impeccable@4.13.20 impeccable detect`) ; le hook refuse un heredoc qui contient `npx -y -p`.
- 2026-12-27 · repris des restaurants : Impeccable compte un défaut du CSS commun sur chaque page : comparer les défauts distincts, jamais le total brut.
- 2026-12-27 · repris des restaurants : une capture pleine page montre des images lazy ou révélées au défilement comme des blocs vides : faire défiler jusqu'au bloc avant de conclure.
- 2026-12-27 · repris des restaurants : `.form input:focus { outline: none }` bat `:focus-visible` : rétablir le contour par `input:focus-visible`.
- 2026-12-27 · repris des restaurants : passer des titres de pied de h3 à h2 déclenche `flat-type-hierarchy` : utiliser `<p>` pour un libellé de pied.
- 2026-12-27 · repris des restaurants : un conteneur 404 en grid dans un `main` en `flex: 1` étire le bouton sur toute la hauteur (invisible à Impeccable) : `align-content: start`, et capturer la 404.
- 2026-12-27 · repris des restaurants : un chiffre géant en vw dans une colonne peut recouvrir la colonne voisine sans débordement horizontal : le borner en `cqi` et regarder la capture 1440.
- 2026-12-27 · repris des restaurants : un `low-contrast :hover` d'Impeccable peut être un vrai défaut (règle de survol locale qui change le fond sans la couleur du texte, `a:hover` global qui recolore le lien d'évitement) : vérifier au navigateur avant de le déclarer faux positif.
- 2026-12-27 · repris des restaurants : `scripts/planche.py` prend l'image de SORTIE en premier argument (pas d'option `--out`) ; sinon la première capture est écrasée.
- 2026-12-27 · repris des restaurants : un fait faux corrigé dans un gabarit (« chaque projet comprend… ») vient souvent du socle ou des données communes : le chercher par grep dans les autres gabarits et le noter en « Tics communs » plutôt que de le corriger N fois.

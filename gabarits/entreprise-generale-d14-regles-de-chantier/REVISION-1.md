# Révision 1 : entreprise-generale-d14-regles-de-chantier

Entrée : `JURY-1.md` (6,9 critique, A_REVISER, 1 F1, 6 F2, 3 F3). Build du 22/12/2026 OK (`scripts/q.sh rev-d14-build`).
Preuves : captures ciblées dans `/tmp/claude-0/s/467410499116/scratchpad/rev-d14/` (scratchpad de la session, éphémère)
et `grep` sur `dist/gabarits/entreprise-generale-d14-regles-de-chantier/`. Pas de QA complète (passe de jury suivante).

| # | Correction | État | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F1 contenu · méthode de chantier absente | fait | Section « Méthode de chantier » sur l'accueil, après le bloc devis : 5 étapes de `site.methode`, numéro rouge en colonne 1 (comme les règles), titre en League Gothic en colonne 2, texte en colonnes 3-4 ; étapes 1, 3, 5 badgées « exemple » ; aucune durée. Mobile : numéro à gauche, titre et texte empilés. | `home-methode-d.png`, `home-methode-m.png` ; `grep` : 1 « Méthode de chantier », 3 badges « exemple » dans `index.html` |
| 2 | F2 design · filets à travers le texte courant | fait | Les cellules de `.quatre` ont un fond blanc retiré de 1 px sur chaque bord (le filet de bord de cellule reste continu, ceux qu'elles couvrent disparaissent) et s'étirent sur la hauteur du rang ; paragraphes des têtes de page et preuve des règles sur fond blanc à la largeur du texte. Les grands titres croisent toujours les filets (affiche). | `services-1-d.png` (« envergure », « nivellement », « pierre bleue » sans filet, filet à 50 % continu entre nom et texte), `devis-coord-d.png` (« 5020 » propre), `chantiers-d.png` (« confirmer » : filet interrompu derrière le texte) |
| 3 | F2 contenu · zone d'intervention invisible | fait | Ligne « Zone d'intervention : Malonne, province de Namur, province de Hainaut, Brabant wallon. » dans le bloc devis de l'accueil, et 4e colonne du pied (jusqu'ici vide) sur chaque page ; texte tiré de `site.zone.communes` (`zoneLigne()`). | `home-devis-d.png`, `footer-d.png` ; `grep` : présent sur les 5 pages |
| 4 | F2 usabilité · survols en couleur seule | fait | Une seule réponse de survol, instantanée (M0 tenu) : inversion noire et filet rouge de 6 px de la règle sous la cible (`box-shadow` inset) pour nav, sommaire, liens, téléphone d'en-tête et d'affiche, numéro géant, boutons, rangs, `summary`, barre « Devis » ; boutons pleins noirs : fond rouge et filet noir. Le filet n'est pas une couleur seule pour `shoot.mjs` (propriété `boxShadow`). | `hover-nav.png`, `hover-lien.png`, `hover-sommaire.png` |
| 5 | F2 design · cellules et bandes mortes | fait en partie | `.section` : marge basse 6u → 2u et dernier paragraphe sans marge (bande sous « Aides » de ~88 à ~32 px ; vide sous « Le détail des services » réduit d'autant en mobile). Le « filet doublé sous l'en-tête » de `services/d-06` est la bordure de section qui passe sous l'en-tête collant à cette position de défilement : non corrigé (pas un défaut de mise en page). | `services-aides-d.png`, `home-services-m.png` |
| 6 | F2 créativité · manifeste limité à l'accueil | fait | Numéro rouge en League Gothic (`.num-rouge`) au-dessus des titres : blocs du devis 01 Votre projet / 02 Coordonnées / 03 Questions, services 01 à 06, chantiers 01 à 07 en colonne Type ; plus la méthode numérotée sur l'accueil. Tout le site est numéroté comme les règles. | `devis-form-d.png`, `devis-coord-d.png`, `services-1-d.png`, `chantiers-d.png` ; `grep num-rouge` : 3, 6, 7 |
| 7 | F2 design · accent de RÈGLE sur le 00 de la 404 | fait | `.tete--vide .regle__num { margin-bottom: 0.12em }`. | `404-d.png` (accent dégagé) |
| 8 | F3 usabilité · vignettes de chantiers à 240 px | fait | Photo principale à 400 × 300 px en bureau (sources de 960 px). | `chantiers-d.png` |
| 9 | F3 design · zéros barrés d'Atkinson | non fait | Le zéro barré est le dessin par défaut d'Atkinson Hyperlegible (pas de variante désactivable) ; recomposer adresse, heures et TVA en League Gothic coûte plus d'une ligne. | — |
| 10 | F3 responsive · note collée au formulaire en mobile | fait | `.quatre > .form { margin-top: 3u }` sous 768 px. | `devis-form-m.png` |

Fichiers touchés : `src/data/site.ts` (`zoneLigne`, `deux`, textes `methode`, `zone`), `src/pages/index.astro`,
`devis.astro`, `services.astro`, `chantiers.astro`, `src/components/Footer.astro`, `src/styles/base.css`.
À vérifier par le jury 2 : `colorOnly` (attendu 0 sur les cibles principales), axe sur l'accueil (nouvelle `ol`), LCP
de `/chantiers/` (photo critique plus grande).

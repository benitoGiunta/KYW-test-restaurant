# Révision 2 · entreprise-generale-d14-regles-de-chantier

Entrée : `JURY-2.md` (7,35, A_REVISER ; 0 F0, 0 F1, 3 F2, 6 F3). 22/12/2026. Build OK
(`pnpm build:site gabarits/entreprise-generale-d14-regles-de-chantier`, journal `.logs/rev2-build2.log`).
Captures ciblées : `/tmp/claude-0/s/467410499116/scratchpad/rev2-*.png` (planches `rev2-p1.png`, `rev2-p2.png`),
script `scratchpad/cap.mjs` (serveur local port 4531). Débordement horizontal : `false` sur les 8 captures (1440 et 390).

| # | Correction | Statut | Preuve |
|---|---|---|---|
| 1 | F2 design · photo-preuve de la règle en vignette 240 px sous une bande blanche | **fait** | `base.css` : en bureau, `.regle__preuve` devient une grille de 3 colonnes calée sur les filets (marge −u, cellules à +u) : texte en colonne 2, photo sur les colonnes 3-4 (`grid-column: 2 / 4`, ~650 px), `align-items: start`, tous deux juste sous le filet rouge. `rev2-r1.png`, `rev2-r3.png` : plus de bande vide, photo bord à bord sur deux colonnes. Mobile inchangé (`rev2-r1-m.png`). Photos sources 960 px : pas d'agrandissement. |
| 2 | F2 design · filets coupés par les blocs blancs (accueil bloc devis, formulaire de devis) | **fait** | Masque retiré des cellules larges peu remplies (`.bloc-devis .quatre > *, .quatre > .form { background: none }`) ; seule la ligne « Zone d'intervention » garde un fond (`width: fit-content`), le titre croise la grille comme l'affiche. Formulaire recalé sur les colonnes de la page (3 colonnes, `column-gap: 0`, champs à +u) : les filets tombent entre les champs. `rev2-devis-bloc.png`, `rev2-form.png` : filets continus du haut au bas des deux sections. Les cellules pleines (services col. 3-4, étapes) gardent leur masque (boîte de texte). |
| 3 | F2 créativité · le manifeste s'arrête à l'accueil (services, devis) | **fait** | Services : titres composés comme la règle 3 (`services.astro`, « A et B » → A / et / B, sinon 1er mot en grand corps et le reste en liaison ; `--xl` sur le mot le plus long, plafond 9rem, liaison à 0,44) ; postes montés d'un cran (`.traits li` 1,2em). Devis : intitulés en League Gothic capitales, numérotés en rouge 01-08 par compteur CSS (`content: … / ''`, nom accessible inchangé : `getByRole('textbox', {name: 'Commune', exact})` = 1). `rev2-serv.png`, `rev2-serv-m.png`, `rev2-form.png`, `rev2-form-m.png`. |
| 4 | F3 contenu · corps des règles d'une ligne, ajouter une preuve à chaque règle | non fait | Plus d'une ligne, et contraire à l'écart assumé de DESIGN.md (règles 2, 4, 5 nues faute de preuve publiée par le client ; « Devis gratuit » ne prouve pas la transparence). La refonte n° 1 donne déjà plus de poids aux deux preuves existantes. |
| 5 | F3 design · filet doublé sous l'en-tête collant | non fait | Effet d'une position de défilement quelconque (le filet haut de section passe sous le filet de l'en-tête) ; pas de correctif d'une ligne sans retirer les filets de section. |
| 6 | F3 design · zéros barrés d'Atkinson | non fait | Dessin de la police (pas de variante OpenType de zéro dans la version auto-hébergée) ; composer ces chiffres en League Gothic demande un balisage dans 4 endroits. |
| 7 | F3 usabilité · sélecteur « Type de travaux » tronqué | **fait** | Le champ couvre 2 colonnes en bureau (`.form .deux`, classe posée dans `devis.astro`) : largeur 647 px pour 151 px de libellé le plus long (mesure canvas, `cap.mjs`). |
| 8 | F3 usabilité · logo sans retour au survol | **fait** | `.header__marque:hover` ajouté au survol commun (inversion noire + filet rouge 6 px) : fond `rgba(0,0,0,0)` → `rgb(11,11,11)`, `box-shadow inset 0 -6px rouge` mesurés. |
| 9 | F3 technique · changement de page en coupe franche | non fait (assumé) | Mouvement M0 acté dans DESIGN.md (« Mouvement ») : la page est un panneau posé. |

Reste pour le jury 3 : vérifier le rythme vertical de l'accueil (règles 1 et 3 plus hautes de ~250 px avec la photo
sur deux colonnes ; accueil 9 751 px au lieu de 9 135).

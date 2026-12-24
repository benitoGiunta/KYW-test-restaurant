# Révision 3 : entreprise-generale-d06-projet-en-quatre-questions (22-23/12/2026)

Entrées : `JURY-3.md` (10 corrections), `REVUE-COLLECTION.md` § 8 et § 9 (défauts communs 2, 3, 4, 5).
Vérification : build `scripts/q.sh build …`, serveur `serve.mjs dist --port 4598`, Playwright (chrome-headless-shell 1243)
sur les 7 pages (accueil, services, réalisations, l'entreprise, TVA et permis, contact, 404.html) à 1440, 390 et 360 px,
fiche vide puis fiche remplie (`renovation`, Malonne, plus de 10 ans, 20 à 50 m²).

## Corrections

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | **F1 design** : L'entreprise, TVA et permis, Contact sans la matière du bon | **fait** | Nouveau gabarit d'en-tête `.tete` (texte à gauche, ticket ardoise à droite, mêmes classes que la fiche : `fiche__tete`, cases numérotées, talon perforé à encoches). **TVA** : la case 3 en grand (carré 4,5 rem, valeur vivante `data-val="age"`, « vide » sinon), les quatre réponses et leur conséquence (la réponse choisie passe en vert, `data-choisi`), les deux renvois officiels en talon ; dessous, deux souches A (TVA) / B (permis) à ligne de détache, reprises de l'accueil. **L'entreprise** : carte « Fiche de visite » (qui vient, ce qu'il regarde, combien de temps — marqué « Durée d'exemple » —, ensuite), équipe dans le talon ; inscriptions en mini-fiche A/B sous les boutons (le vide de gauche est rempli) ; engagements en cases numérotées. **Contact** : en-tête à deux colonnes (titre + coordonnées en mini-fiche T/@/A/H, fiche en cours). Captures `scratchpad/d06r3/shots/{tva-et-permis,a-propos,contact}-{1440,390,360}.png` et `r-*` (fiche remplie). |
| 2 | F2 design : accueil, rythme uniforme | **fait** | Comparables : une grande photo (2 rangées) et deux petites, légendées en mono « type · commune » (« Construction neuve · Malonne », communes d'exemple annoncées dans le chapeau) ; à 390, la grande pleine largeur et deux petites côte à côte. Séparateur pointillé retiré des sections « suite » (`.section--suite` sur Projets comparables et TVA), gardé aux changements de partie (Deux voies, Ce qui se passe ensuite). `scratchpad/d06r3/acc-comp.png`, `mob2.png`. |
| 3 | F2 usabilité : Contact au téléphone, fiche sous le formulaire | **fait** | À 390, ordre : titre, coordonnées, fiche, puis « Votre message ». Fiche vide : cases « vide » et encadré « La fiche est vide : quatre réponses, une minute. » + bouton « Remplir le bon d'abord » (CSS `:has`, disparaît dès qu'une case est remplie). `mob.png` colonne 1. |
| 4 | F2 contenu : « Transparence du devis à la fin de chantier » | **fait** | `site.ts` → `engagements` : les cinq phrases du client, titre + preuve (« La transparence : des échanges clairs, du devis à la fin de chantier. »), affichées en deux lignes. Défaut commun n° 2 réglé pour d06. |
| 5 | F2 contenu métier : filtre par commune des réalisations | **fait** | Second groupe « 2 Commune (exemples) » (7 communes + Toutes), combiné au filtre par type, message « Aucun chantier de ce type dans cette commune » + « Tout afficher ». Mesuré : départ 7, Floreffe 1, Floreffe + Rénovation 0 (message visible), remise à zéro 7. |
| 6 | F3 : « À vérifier à la visite » en mono 14 px | **fait** | `.fiche__verifs ul` en grotesque de texte, interligne 1,45 ; la mono reste aux valeurs. |
| 7 | F3 : case d'option pleine au survol | **fait** | Survol mesuré : `box-shadow: inset 0 0 0 1px` (contour épaissi), carré plein réservé à `aria-pressed="true"`. |
| 8 | F3 : survols qui ne changent que la couleur | **fait** | `.btn:hover` : `translateY(-2px)` + ombre portée (mesuré `matrix(1,0,0,1,0,-2)`) ; `.link:hover` : `translateX(3px)` ; logo : `translateX(2px)` ; neutralisés en mouvement réduit. |
| 9 | F3 + défaut commun 4 : images sans variante mobile | **fait** | 26 variantes 800 px (sharp, webp q72, 936 Ko au total) dans `public/photos/800/` pour les originaux de plus de 800 px ; `Photo.astro` sert `srcset` 800w / original + `sizes` (réalisations `50vw / 33vw`, comparables `60vw / 30vw`). À 390 : accueil 4, services 5, réalisations 26 images servies en 800. |
| 10 | F3 : h1 de l'accueil | non fait | Choix de la révision 2 (étiquette mono en h1) conservé ; demande une refonte du titre du bon, hors budget de cette passe. |

Défauts communs : n° 3 (signature sur les pages intérieures) traité par le n° 1 ; n° 5 (débordement) contrôlé sur toutes les pages.

## Mesures (après la passe)

- `scrollWidth - innerWidth` = **0** sur les 7 pages × 1440 / 390 / 360, fiche vide et fiche remplie (42 mesures).
- **0** erreur console, **0** image cassée (après défilement complet, images paresseuses chargées), mêmes 42 mesures.
- `noindex`, mention « Maquette KYW, certaines données sont illustratives » et pied `kyw-footer` présents sur les 7 pages.
- Hauteur de page à 390 : L'entreprise 2 582 px, TVA 2 150 px, Contact 2 606 px (fiche vide), accueil 4 270 px.

## Amendements

- Rôle `08-revision.md` (outillage) : « Playwright du dépôt (1.64.1) cherche `chromium_headless_shell-1248`, absent ; lancer
  `chromium.launch({ executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell' })`
  plutôt que `playwright install`. »

# ANTISLOP : Le Brunchist, awwwards (copie `le-brunchist-as-awwwards`)

antislop actif : during (consigne de la session mère, R&D lot 2). Skills : antislop 4.1.4 (+ ui, copywriting, human, layoutmobile), frontend-design (anthropics/skills, main du 22/12/2026), avoid-ai-writing-fr 1.0.0.

Design Read : affiche interactive d'un café-brunch pour un public local et touristique, langage « mot-valise et cadran du service » en aplats jaune d'œuf / matcha / café, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## Mesure Impeccable 4.13.20 (5 pages)
| | total | slop | quality |
|---|---|---|---|
| avant (`dist/le-brunchist/awwwards/`) | 13 | 5 | 8 |
| après (`dist/le-brunchist-as/awwwards/`) | 0 | 0 | 0 |
Avant : low-contrast 6, repeating-stripes-gradient 5, cramped-padding 1, undersized-ui-text 1.

## Changements
1. Boutons : le remplissage au survol passe d'un dégradé de 0 px en fond à un pseudo-élément qui monte du bas ; couleur de texte calculée par état (`--on-fill`). Corrige un vrai défaut : « Nous trouver » du pied passait en blanc sur jaune (1,8:1) au survol, désormais café sur jaune (9,5:1).
2. Jours fermés : piste vide en pointillés au lieu des rayures diagonales décoratives.
3. Lettres effacées du mot-valise : #6b4a08 (4,4:1) → #5a3d05 (5,4:1) sur jaune.
4. « Le » du titre : plancher 1,25 rem ; disque du cadran avec marge interne ; menu mobile avec ses propres jetons d'encre (texte clair sur café).
5. Horaires de la semaine en chiffres tabulaires au lieu du mono (cliché « mono pour petites étiquettes ») ; mono gardé pour l'horloge du cadran.
6. Textes : 12 textes réécrits ; plat inventé « Tartine du jour » ramené à « Tartines » (cité par les avis), descriptions inventées retirées (« garniture du jour », « fruits de saison », « crudités »).

## Avoid AI Writing (FR), mode réécriture
Problèmes trouvés : « Un brunch n'est pas un plat, c'est un créneau » (parallélisme négatif, P1) ; « Un couple namurois, du local, du fait maison, une tasse… à la main » (liste nominale sans verbe, P1) ; « au cœur de la ville » (Tier 1) ; « L'idée tient dans le nom » (annonce) ; « sont évoquées par des sources tierces ; appelez pour en savoir plus » (lourdeur, point-virgule) ; « Les sources divergent… certaines… d'autres… » (formule distanciée).
Version réécrite (extraits) : « Le brunch est un créneau : l'heure où le petit-déjeuner rejoint le déjeuner. Au Brunchist, il va de 9 h 30 à 15 h 30, et ce site suit la même horloge. » ; « Un couple namurois qui cuisine local et fait maison, et sert du café de spécialité. » ; « Il est aujourd'hui place d'Armes, au centre de la ville, avec une terrasse. » ; « Réservation : un guide la conseille, le site de la maison dirait qu'elle n'est pas prise. Appelez pour être fixé. »
Second passage : pas de transition en tête de phrase, pas de Tier 1, pas de tiret cadratin (contrôle DOM 10 vues).

## frontend-design (liste de clichés)
- Palette jaune/matcha/café : propre au sujet, conservée. Pas de crème ni de terracotta.
- Mono pour petites étiquettes : retiré des horaires. Flèches ajoutées aux boutons : aucune. Eyebrows en capitales : aucun.
- « Trois moments » : vraie séquence horaire (9 h 30, 11 h, 13 h), pas un 01/02/03 décoratif.

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS (0 « — »). R-03 PASS : débordement 0 px à 375 et 1440 px sur 5 pages, cibles < 24 px : 0, menu mobile en plein écran.
- R-17 PASS avec réserve : prix illustratifs sous la mention globale KYW (hérité). Budget « 18 à 28 € » sourcé (Quefaireanamur).
- R-18 PASS : aucun avis affiché. R-23 PASS : aucun visuel créé (compositions typographiques). R-24 PASS : 0 lien ou ancre cassé.
- R-25 PASS : Impeccable 0 contraste faible ; états de survol recalculés (blanc/griotte 7,5:1, café/jaune 9,5:1, jaune/café en bouton creux).
- R-26 PASS : boutons tel:, carte, plan OSM, menu. R-27 N/A (statique). R-28 N/A. R-32 PASS : focus = remplissage + bordure. R-33 PASS.
- R-34 N/A. R-35 PASS : build OK, 10 vues sans erreur console ; survol des 3 types de boutons vérifié (couleurs ci-dessus) ; menu mobile s'ouvre et se ferme à Échap.
- R-36 PASS. R-37 PASS (DESIGN.md). R-38 PASS : plat et ingrédients inventés retirés. R-39 PASS : lang, un h1, landmarks, pointer partout, mouvement réduit respecté (transition du remplissage coupée). R-40 PASS : aucune image de contenu ; rien de mesuré n'est rapporté.
### Bloc 2, Purpose-Gate
- R-01 PASS : aplats par heure, plus aucun dégradé de fond. R-04 PASS : pas d'icônes. R-06 PASS : Cabinet pour l'affiche, mono réservé à l'horloge. R-07 PASS : rayures retirées. R-08 PASS. R-09 PASS. R-10 à R-13 PASS. R-14 PASS : lignes de carte, pas de cartes. R-19 PASS : un pilote de défilement (cadran) + titres découpés. R-22 PASS.
### Bloc 3, Liveliness
- 3/3/3 déclarés et tenus ; point focal (cadran, nom) ; un accent (griotte, au survol seulement) ; motif (cadran du service). PASS.
### Bloc 4, Craftsmanship & Quality Locks
- C-1 à C-5 PASS ; R-05, R-11 (une règle : pilules et disques), R-15, R-16, R-20, R-21, R-29, R-30, R-31 PASS.

**Verdict : PASS** (réserve R-17 héritée, documentée).

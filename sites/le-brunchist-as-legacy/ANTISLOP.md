# ANTISLOP : Le Brunchist, legacy (copie `le-brunchist-as-legacy`)

antislop actif : during (consigne de la session mère, R&D lot 2). Skills : antislop 4.1.4 (+ ui, copywriting, human, layoutmobile), frontend-design (anthropics/skills, main du 22/12/2026), avoid-ai-writing-fr 1.0.0.

Design Read : page unique d'un café de quartier pour des gens pressés (carte, horaires, appel), langage « feuille imprimée » gothique + outremer, dial ENERGY 1 / RHYTHM 2 / MOTION 1.

## Mesure Impeccable 4.13.20 (2 pages)
| | total | slop | quality |
|---|---|---|---|
| avant (`dist/le-brunchist/legacy/`) | 7 | 2 | 5 |
| après (`dist/le-brunchist-as/legacy/`) | 0 | 0 | 0 |
Avant : gray-on-color 5 (jours fermés et note en gris mélangé sur outremer), cream-palette 2.

## Changements
1. Papier crème oklch(94% 0.024 82) → papier journal gris clair oklch(95.5% 0.006 95), filets et encre sur bleu accordés.
2. Horaires : jours fermés en italique et en encre pleine (plus de gris mélangé sur bleu) ; note « Pour réserver » en encre pleine.
3. Légendes des photos Wikimedia : « photo d'illustration » ajouté ; le croissant est dit « pas un plat de la carte ».
4. Pied : liens de navigation et de contact à 44 px de cible.
5. Textes : 6 réécrits (légende ×3, accroche du lieu, deux descriptions de granola sans ingrédients inventés).

## Avoid AI Writing (FR), mode réécriture
Problèmes trouvés : « Ambiance décontractée et conviviale, vaisselle vintage, cuisine locale et faite maison » (liste nominale sans verbe, P1) ; « Granola fait maison, yaourt, fruits » et « fruits de saison » (spécificités inventées).
Version réécrite : « On y vient sans façons. Vaisselle vintage, cuisine locale et faite maison. » ; « Fait sur place » ; « Granola servi en bol ».
Second passage : texte court, aucun Tier 1, aucune transition, pas de tiret cadratin.

## frontend-design (liste de clichés)
- Crème + serif display : crème retiré ; la gothique reste (identité legacy, enseigne ancienne), l'accent est outremer, pas terracotta.
- Filets fins, angles 2 px : choix de la feuille imprimée, gardés et écrits dans DESIGN.md.
- Pas d'eyebrow, pas de numérotation, pas de flèche.

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS. R-03 PASS : débordement 0 px (375, 1440) ; cibles du pied portées à 44 px ; seuls restent < 24 px les noms de photographes dans la phrase de crédits (liens en ligne, exception WCAG 2.5.8).
- R-17 PASS : aucun prix ni chiffre affiché. R-18 PASS : deux avis Google réels, en anglais, attribués. R-23 PASS. R-24 PASS : 3 ancres existantes, 0 lien cassé.
- R-25 PASS : Impeccable 0 ; texte papier sur outremer > 9:1. R-26 PASS : onglets de carte, menu, tel:, itinéraire. R-27 N/A. R-28 N/A.
- R-32 PASS : onglets au clavier (flèche droite → « Sucré », panneau affiché), menu fermé à Échap, focus outremer 2 px.
- R-33 PASS. R-34 N/A. R-35 PASS : build OK, 4 vues sans erreur console, parcours ci-dessus. R-36 PASS. R-37 PASS. R-38 PASS : photos dites d'illustration, ingrédients inventés retirés.
- R-39 PASS : lang, un h1, landmarks, pointer partout. R-40 PASS : images dimensionnées, hero `fetchpriority="high"`.
### Bloc 2, Purpose-Gate
- R-01 PASS (aplat outremer = bloc horaires). R-04 PASS. R-06 PASS (gothique = enseigne, raison écrite). R-07 PASS (grain papier léger sur la section presse seulement, raison : feuille imprimée). R-08 à R-14 PASS. R-19 PASS (quasi statique). R-22 PASS.
### Bloc 3, Liveliness
- 1/2/1 déclarés et tenus ; point focal (titre gothique + photo) ; un accent (outremer) ; motif (filet double + ligne du jour). PASS.
### Bloc 4, Craftsmanship & Quality Locks
- C-1 à C-5 PASS ; R-05, R-11, R-15, R-16, R-20, R-21, R-29, R-30, R-31 PASS.

**Verdict : PASS.**

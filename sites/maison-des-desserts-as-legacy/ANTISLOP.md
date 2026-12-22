# ANTISLOP : maison-des-desserts, legacy (copie R&D)

Mode : *during* (consigne de la session R&D). Skills : antislop 4.1.4 (+ ui, copywriting, human, layoutmobile), frontend-design, avoid-ai-writing-fr 1.0.0.
Design Read : refonte fidèle du site du client pour sa clientèle locale, langage « épreuve sur passe-partout » (papier de chaux, encre brune, serif léger), dial ENERGY 1 / RHYTHM 2 / MOTION 1 (voir `DESIGN.md`).

## Ce qui a changé
- Papier beige `oklch(94.5% 0.010 76)` → papier de chaux froid `oklch(95% 0.003 240)` (et papier 2/3, cartes, filets).
- Trois barres colorées à gauche supprimées (onglet métier actif, rubrique de carte courante, jour du tableau d'horaires) : graisse + soulignement, ou fond.
- Interlignage des énoncés en serif léger relevé (1.06 → 1.3 pour l'adresse du pied, 1.2 pour l'énoncé d'histoire).
- Point médian de la légende d'horaires remplacé par deux-points.
- Texte (avoid-ai-writing-fr) : 7 textes réécrits ; promesse « Désabonnement en un clic » retirée (aucun système derrière).

## Delivery Gate
### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret cadratin dans les 6 pages.
- R-03 PASS : 390 px et 1440 px sans débordement ; boutons ≥ 48 px ; menu en popover.
- R-17 PASS : horaires, dates et 142 lignes de carte = données du client. R-18 PASS : aucun avis.
- R-23 PASS : aucun nouvel asset. R-24 PASS : 5 entrées + boutique, toutes réelles ; 54 liens internes, 0 cassé.
- R-25 PASS : encre `oklch(19%)` sur papier `oklch(95%)` ≈ 15:1 ; muted `oklch(47%)` ≥ 5:1 ; accent bleu sous texte clair ≥ 7:1.
- R-26 PASS : formulaires contact et emplois sans destination, mais étiquetés honnêtement (« L'envoi sera relié à la boîte de la maison à la mise en ligne. ») et le submit affiche « Rien n'a été envoyé… » : placeholder visible, pas de faux succès.
- R-27 PASS : tableau d'horaires calculé, état « aujourd'hui » et fermé ; formulaires avec erreurs de validation.
- R-28 PASS : la FAQ reprend les trois questions de commande du site du client (paiement, retrait, lieu).
- R-32 PASS : onglets métiers au clavier (flèches, `tabindex` géré), focus visible. R-33 PASS. R-34 PASS (pas de bascule).
- R-35 PASS : build OK ; Chromium desktop + mobile, 0 erreur console ; liens vérifiés par script. Clic manuel non fait : inspection du code.
- R-36 PASS : promesse de désabonnement retirée. R-37 PASS. R-38 PASS.
- R-39 PASS : `lang`, titres uniques, landmarks, `label` visibles ; `prefers-reduced-motion` respecté.
- R-40 PASS : héros dimensionné, eager. Web Vitals non mesurés.

### Bloc 2 : Purpose-Gate
- R-01 PASS (aucun dégradé). R-04 PASS. R-06 PASS (Sentient : didone légère proche de l'enseigne ; pas de capitales espacées). R-07 PASS. R-08 PASS. R-09 PASS.
- R-10 PASS. R-12 PASS : ombre de tirage seulement sur les épreuves photo (élévation d'un tirage posé). R-13 PASS. R-14 PASS (métiers en onglets, pas en cartes clones). R-19 PASS (révélation douce, survols). R-22 PASS.

### Bloc 3 : Liveliness
- Dials 1/2/1 tenus ; point focal : la façade sur passe-partout ; accent unique : bleu ardoise ; motif : légende au crayon sous les tirages. Tout PASS.

### Bloc 4 : Craftsmanship et Quality Locks
- C-1 à C-5 PASS. R-05 PASS (ordre du site d'origine : héros, salle, histoire, métiers, suggestions, commander, venir). R-11 PASS. R-15 PASS (« Voir la carte », « Commander en ligne », « Ouvrir la boutique »). R-16 PASS. R-20 PASS. R-21 PASS (clair fixe, matière Atelier). R-29 PASS. R-30 PASS. R-31 PASS.

**Résultat : PASS.** Réserve : 1 avertissement Impeccable `tight-leading` (énoncé display 60 px en serif léger à 1.2, gardé volontairement).

## Avoid AI Writing (FR), mode réécriture
| Avant | Pattern | Après |
| --- | --- | --- |
| h1 « Pâtisserie artisanale au cœur de Namur » | Tier 1 | « Pâtisserie artisanale dans le vieux Namur » |
| baseline (même phrase) | Tier 1 | idem |
| « Pâtissier-chocolatier de métier, la famille reprend la tradition artisanale avec passion. » | vocabulaire publicitaire (« avec passion ») | « La famille, pâtissière et chocolatière de métier, reprend l'affaire. » |
| « …quartier Saint-Loup, au cœur du vieux Namur, dans une bâtisse du 17e siècle. » | Tier 1 | « …dans une bâtisse du 17e siècle du quartier Saint-Loup, dans le vieux Namur. » |
| « trois générations, une même maison » | formule-slogan | « la troisième génération aujourd'hui » |
| « Nous vous prévenons dès qu'un poste est disponible. Désabonnement en un clic. » | promesse sans preuve | « Nous vous prévenons dès qu'un poste s'ouvre. Ce formulaire sera relié à la boîte de la maison à la mise en ligne. » |
| « Horaires d'ouverture · Ouvert… » | méta à point médian | « Horaires d'ouverture : Ouvert… » |
Second passage : plus de Tier 1 ni de formule promotionnelle ; aucun fait ajouté.

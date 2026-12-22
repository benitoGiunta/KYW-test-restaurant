# ANTISLOP : maison-des-desserts, portfolio (copie R&D)

Mode : *during* (consigne de la session R&D, pas de préférence enregistrée). Skills : antislop 4.1.4 (+ ui, copywriting, human, layoutmobile), frontend-design, avoid-ai-writing-fr 1.0.0.
Design Read : site vitrine de pâtisserie-salon de thé pour clients de quartier et touristes, langage « mur de flyers » (aplats, filets, étiquettes), dial ENERGY 3 / RHYTHM 3 / MOTION 2 (voir `DESIGN.md`).

## Ce qui a changé
- Titres : le mot isolé en italique retiré de tous les h1/h2 (16 titres) ; l'italique ne reste que dans la case-signature du logo et le « 1946 » du manifeste.
- Capitales espacées supprimées partout (nav, boutons, étiquettes, stickers, pastille d'état, légendes) ; `--t-xs` relevé de 11 à 13 px.
- Palette : écru crème `#f2eee6` → papier gris froid `#f3f3f0` ; noir teinté `#0b0b0b` → noir `#000`.
- Vagues SVG entre aplats retirées (bords droits d'affiche) ; CSS mort retiré (agenda ligné à rayures, équipe) ; easing à rebond remplacé ; pastille « ouvert » qui clignotait à l'infini figée ; dérive perpétuelle de la tasse supprimée.
- Stickers non interactifs : plus de `tabindex` ni de soulèvement au survol (ils ne sont pas des contrôles).
- Eyebrows retirés (« Repère · 1946 », « Fêtes 2026-2027 », « Par téléphone… ») ; marge latérale portée par les sections ; interlignage du texte courant ≥ 1.3.
- Texte (avoid-ai-writing-fr, mode réécriture) : 9 textes réécrits, détail plus bas.

## Delivery Gate
### Bloc 1 : Hard Gate (toutes les réponses doivent être « non »)
- R-02 PASS : 0 tiret cadratin dans les 6 pages construites (grep sur `dist/`).
- R-03 PASS : 390 px et 1440 px, `scrollWidth - innerWidth = 0` à l'accueil ; boutons `min-height: 44px` ; menu mobile en plein écran.
- R-17 PASS : aucun chiffre sans source ; dates, prix et horaires viennent de `src/data/site.ts` et `carte.json` (données client).
- R-18 PASS : pas de témoignages ; la section presse cite deux articles réels avec lien.
- R-23 PASS : aucun nouvel asset ; logo = nom en texte, photos du client.
- R-24 PASS : 5 entrées de nav, toutes vers des pages existantes ; vérif automatique : 141 liens internes, 0 cassé.
- R-25 PASS : encre `#000` sur papier `#f3f3f0` (≈19:1) ; sur aplats rose/jaune/bleu/cacao l'encre reste ≥ 6,8:1 ; gris doux remplacé par l'encre sur cacao.
- R-26 PASS : chaque bouton mène à une page, une ancre, `tel:`, `mailto:` ou la boutique en ligne réelle ; aucun formulaire factice.
- R-27 PASS : seule donnée dynamique = pastille d'ouverture ; vide et masquée sans JS (`.statut:empty`), calculée sinon.
- R-28 PASS : pas de FAQ.
- R-32 PASS : `:focus-visible` 3 px plein ; menu mobile `button` + Échap (moteur existant) ; stickers sortis de la tabulation.
- R-33 PASS : modifications faites dans les sources ; aucun script de patch laissé dans le dépôt.
- R-34 PASS : un seul thème (clair) ; pas de bascule livrée.
- R-35 PASS : build Astro OK ; Chromium : accueil desktop et mobile, 0 erreur console ; liens vérifiés par script (141/141). Clic manuel élément par élément non fait : vérification par inspection du code et des URL.
- R-36 PASS : aucune revendication inventée.
- R-37 PASS : direction = `DESIGN.md` réécrit depuis la direction existante.
- R-38 PASS : seule photo illustrative (chocolat) déjà marquée côté données.
- R-39 PASS : `lang="fr"`, titres uniques, landmarks, liens et boutons natifs, `alt` partout ; mouvement coupé sous `prefers-reduced-motion` ; plus aucune boucle infinie.
- R-40 PASS : héros `<img>` avec largeur/hauteur, `fetchpriority="high"`, non lazy ; aucun script tiers bloquant. Web Vitals non mesurés.

### Bloc 2 : Purpose-Gate
- R-01 PASS : pas de dégradé. R-04 PASS : une seule illustration (tasse du salon de thé, liée au contenu). R-06 PASS : Space Mono justifié (étiquettes de vitrine), plus de capitales espacées.
- R-07 PASS : aucun fond grille ou rayé (agenda à rayures supprimé). R-08 PASS : aucune flèche décorative. R-09 PASS : stickers = spécialités réelles de la carte, pas de pastille au-dessus du h1.
- R-10 PASS : pas de flou. R-12 PASS : ombre dure seulement sur post-it et photos d'activité (papier collé qui décolle), raison écrite. R-13 PASS : pas de glow.
- R-14 PASS : activités en aplats alternés texte/photo, tailles variées. R-19 PASS : révélations au défilement + logo qui colle la section, rebond et boucles retirés. R-22 PASS.

### Bloc 3 : Liveliness
- Dials déclarés (3/3/2) et tenus : 4 couleurs d'aplat, compositions alternées. Point focal par écran : le titre en cases sur la façade. Accent unique : le vert de l'enseigne. Motif : logo en cases qui colle la section. Design Read déclaré plus haut. Tout PASS.

### Bloc 4 : Craftsmanship et Quality Locks
- C-1 à C-5 PASS. R-05 PASS (pas de gabarit héro + 3 cartes ; pied de page à 2 colonnes réelles). R-11 PASS (angles vifs, stickers 4 px). R-15 PASS (« Commander en ligne », « Voir la carte », « Itinéraire »). R-16 PASS. R-20 PASS (logo en cases + aplats par métier). R-21 PASS (clair fixe : papier d'affiche, pas de raison produit pour un sombre). R-29 PASS (2 neutres + 4 aplats de métier + 1 accent, système écrit). R-30 PASS. R-31 PASS (raisons dans `DESIGN.md`).

**Résultat : PASS.** Réserve : 2 avertissements Impeccable `hard-offset-shadow` (advisory) gardés volontairement (post-it).

## Avoid AI Writing (FR), mode réécriture
| Avant | Pattern | Après |
| --- | --- | --- |
| « … salon de thé au cœur de Namur » (baseline) | Tier 1 « au cœur de » | « … salon de thé dans le vieux Namur » |
| « … quartier Saint-Loup, au cœur du vieux Namur. » | Tier 1 | « … quartier Saint-Loup, dans le vieux Namur. » |
| « Le pain, de la croûte » | titre gabarit à mot accentué | « Le pain, sous le même toit » |
| Post-it « Repères : La maison donne plusieurs dates… (voir Histoire) » | renvoi mort | « À savoir : la date de fondation varie selon les documents de la maison. Voir l'histoire » (lien réel) |
| « Repère · 1946 » | eyebrow + méta à point médian | supprimé (la bulle dit déjà 1946) |
| « Fêtes 2026-2027 » + « Commandes de Noël … Commandes du Nouvel An … » | eyebrow + phrases nominales | « Pour les fêtes 2026-2027, les commandes de Noël sont prises …, celles du Nouvel An … » |
| « Par téléphone, par e-mail ou en ligne » (capitales) | eyebrow | « Par téléphone ou par e-mail : » |
| « Du petit déjeuner aux coupes glacées, du pain aux pralines : toute la carte…, de la cuisine de midi aux fêtes. » | fausse amplitude ×3 | « Petit déjeuner, cuisine de midi, crêpes, glaces, pain, pralines et carte des fêtes, avec les prix. » |
| « …les repères ci-dessus en sont un résumé. » | formule molle | « Les documents de la maison ne donnent pas tous la même date de fondation. Les repères ci-dessus les résument. » |
Second passage : plus de « au cœur de », de fausse amplitude ni de formule de clôture ; aucun fait ajouté.

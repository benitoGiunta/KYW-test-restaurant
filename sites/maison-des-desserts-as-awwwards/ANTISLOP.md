# ANTISLOP : maison-des-desserts, awwwards (copie R&D)

Mode : *during* (consigne de la session R&D). Skills : antislop 4.1.4 (+ ui, copywriting, human, layoutmobile), frontend-design, avoid-ai-writing-fr 1.0.0.
Design Read : site vitrine de maison de quartier pour clients et curieux, langage « cadran de comptoir » (heures en colonne, fonds qui suivent la lumière), dial ENERGY 3 / RHYTHM 3 / MOTION 3 (voir `DESIGN.md`).

## Ce qui a changé
- Fond du matin crème `#e8e3da` → `#e6e7e2` (lumière froide sur la pierre) ; muted ajusté (6,9:1). Les tranches blé, caramel et cacao restent.
- Chiffre-héros « 142 » avec compteur animé retiré : remplacé par un titre (« La carte suit la journée. ») et une phrase qui donne le nombre de lignes.
- Rayures décoratives du rideau retirées ; règle du cadran redessinée en SVG (une graduation par heure de 8 h à 18 h) au lieu d'un dégradé répété.
- Libellés en capitales espacées (heures, pied, blocs) passés en casse normale ; titres de blocs de la page Commander agrandis (hiérarchie 13 px → `--t-l`).
- Lien de nav « Réservation » renommé « Commander et venir » : la maison ne prend pas de réservation de table, la page ne parlait que de commande et d'accès.
- En-tête du 404 posé sur son propre fond cacao (contraste réel, plus de texte clair sur fond clair à l'analyse).
- Texte (avoid-ai-writing-fr) : 12 textes réécrits.

## Delivery Gate
### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret cadratin dans les 5 pages.
- R-03 PASS : 390 px et 1440 px sans débordement ; menu plein écran sur téléphone ; CTA ≥ 44 px.
- R-17 PASS : le nombre de lignes de carte est calculé depuis `carte.ts` ; horaires et dates publiés par la maison.
- R-18 PASS : aucun témoignage. R-23 PASS : aucun nouvel asset.
- R-24 PASS : 3 entrées de nav + accueil, toutes existantes ; 96 liens internes vérifiés, 0 cassé ; libellé de nav aligné sur le contenu réel.
- R-25 PASS : `#231713` sur `#e6e7e2` ≈ 14:1 ; muted 6,9:1 ; tranches midi/goûter/soir inchangées (déjà vérifiées) ; Impeccable : 0 `low-contrast`.
- R-26 PASS : appels `tel:`, `mailto:`, plan OSM, boutique réelle ; pas de formulaire.
- R-27 PASS : pas de vue de données distante ; l'heure du cadran est décorative (`aria-hidden`).
- R-28 PASS : pas de FAQ. R-32 PASS : focus 2 px vert, menu fermable (Échap), lien d'évitement. R-33 PASS : sources modifiées directement.
- R-34 PASS : pas de bascule de thème (les fonds suivent l'heure, pas un mode).
- R-35 PASS : build OK ; Chromium desktop + mobile, 0 erreur console ; liens vérifiés par script. Clic manuel non fait : inspection du code.
- R-36 PASS. R-37 PASS (`DESIGN.md`). R-38 PASS.
- R-39 PASS : `lang`, titres uniques, landmarks, boutons natifs ; cadran et lumière coupés sous `prefers-reduced-motion` et sans JS ; compteur supprimé.
- R-40 PASS : héros en `<picture>` dimensionné, `fetchpriority="high"`, `loading="eager"`. Web Vitals non mesurés.

### Bloc 2 : Purpose-Gate
- R-01 PASS : le seul dégradé est le rai de lumière sur la façade (signature horaire, héros seul). R-04 PASS : aucune icône. R-06 PASS : serif à chiffres tabulaires = tableau d'horaires ; capitales retirées.
- R-07 PASS : plus aucun fond rayé ; graduations du cadran = échelle des heures. R-08 PASS : pas de flèches. R-09 PASS : pas de badge.
- R-10, R-12, R-13 PASS : ni flou, ni ombre, ni glow. R-14 PASS : pas de cartes. R-19 PASS : révélations, lumière, cadran ; compteur retiré. R-22 PASS.

### Bloc 3 : Liveliness
- Dials 3/3/3 tenus : tranches de fond différentes, compositions variées (paire asymétrique, liste horaire, mur d'entremets, plein cadre). Point focal : le titre et la façade. Accent unique : vert de l'enseigne (or le soir). Motif : la colonne des heures et le cadran. Tout PASS.

### Bloc 4 : Craftsmanship et Quality Locks
- C-1 à C-5 PASS. R-05 PASS (structure = la journée, pas un gabarit). R-11 PASS (angles vifs). R-15 PASS (« Appeler le 081… », « Lire la carte », « Commander et venir »). R-16 PASS. R-20 PASS. R-21 PASS (tranche soir sombre justifiée par l'heure). R-29 PASS (4 fonds horaires + 2 accents, système écrit). R-30 PASS. R-31 PASS.

**Résultat : PASS.** Impeccable après : 0 signalement.

## Avoid AI Writing (FR), mode réécriture
| Avant | Pattern | Après |
| --- | --- | --- |
| « …salon de thé rue Haute Marcelle au cœur du vieux Namur. » (méta accueil) | Tier 1 | « …rue Haute Marcelle, dans le vieux Namur. » |
| « Chocolat, rouge, doré : la vitrine d'entremets. » | titre à deux-points révélateur | « Les entremets de la vitrine. » |
| « …quartier Saint-Loup, au cœur du vieux Namur. » (énoncé 17 h 30) | Tier 1 | « …quartier Saint-Loup, dans le vieux Namur. » |
| « 142 » + « lignes à la carte, rangées dans l'ordre de la journée. » | chiffre-héros | « La carte suit la journée. » + « 142 lignes avec leurs prix, rangées par heure de service. » |
| « Venir ou commander » | CTA flou | « Commander et venir » (même nom que la page) |
| « Réservation » (nav, pied) ×2 | promesse fausse (pas de réservation) | « Commander et venir » |
| Description du site « au cœur du vieux Namur » | Tier 1 | « dans le vieux Namur » |
| Histoire 1993 « au cœur du vieux Namur » | Tier 1 | « dans le vieux Namur » |
| Méta histoire « De la chocolaterie… en 1946 au salon de thé… en 1993 : trois générations… au cœur du vieux Namur. » | fausse amplitude + Tier 1 | « La chocolaterie naît rue de Fer en 1946 ; le salon de thé ouvre en 1993… Trois générations depuis. » |
| « La carte des fêtes… l'affirme en toutes lettres : … Elle est signée Henry de Hucorne. » | emphase | « La carte des fêtes 2026-2027, signée Henry de Hucorne, le précise : … » |
| « Ailleurs » (titre de colonne) | libellé vague | « Liens » |
Second passage : aucun « au cœur de », aucune fausse amplitude restante ; aucun fait ajouté.

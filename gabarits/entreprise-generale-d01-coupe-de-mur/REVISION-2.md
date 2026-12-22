# Révision 2 : entreprise-generale-d01-coupe-de-mur (corrections de JURY-2)

Révision faite le 22/12/2026, dans le système de `DESIGN.md` : coupe et repères ronds, Gloock et Schibsted, palette
papier. Rebuild final : `scripts/q.sh d01rev2-build4 node scripts/build-site.mjs gabarits/entreprise-generale-d01-coupe-de-mur`,
OK (13 pages). J'ai vérifié sur un serveur au port 4523, arrêté ensuite, avec deux scripts Playwright ciblés
(`.logs/d01rev2-lcp*.log`, `.logs/d01rev2-shots2.log`, `.logs/d01rev2-une.log`). Les captures sont dans le scratchpad
de la session (`d01rev2-shots/`, planches `d01rev2-planche1..3.png`). Il n'y a pas eu de QA complète : elle revient à la
passe de jury suivante.

Le LCP a été mesuré comme le fait `shoot.mjs` : 390 × 844, DPR 2, CPU ralenti 4 fois, 4G lente (150 ms, 1,6 Mbit/s),
en deux passes.

**Bilan : les 10 corrections sont faites (1 F1, 5 F2, 4 F3).**

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 technique | LCP mobile de la fiche (4 312 ms) et des réalisations (3 324 ms) | **fait** | 78 variantes `x-480/800/1200.webp` ont été générées à côté des 29 photos, jamais plus larges que la source. `Photo.astro` sert maintenant `srcset` + `sizes`, et `critical` donne `loading="eager"` et `fetchpriority="high"`. Sur la fiche, la première photo est critique ; sur les réalisations, la première carte (eager et priorité haute) n'a plus de reveal `clip`. Mesures : **fiche 1 368 et 1 456 ms** (le LCP est désormais le `h1`), **réalisations 1 164 et 1 268 ms** (`annexe-05-800.webp`, 30 Ko). Ce qui retenait l'image, ce n'était pas son poids : avec le seul `srcset`, on restait à 2 560 ms. C'est le reveal `clip` de la carte qui retardait la peinture. Écart avec la demande du jury : la priorité haute ne va qu'à la première carte, pas aux trois premières. Sur 4G lente, trois images prioritaires se disputaient la bande passante ; les autres cartes restent en lazy et se chargent dès l'affichage en bureau. |
| 2 | F2 design | Page Entreprise réduite à des listes de texte | **fait** | La page a maintenant une tête `tete--coupe` avec la coupe entière et ses repères (« De la semelle à la toiture : 7 couches, une seule équipe »). « Ce qui est vérifiable » devient une section en display : le numéro BCE `0886.342.250` en Gloock, en grand, et les capacités de l'accès à la profession en lignes serif. Les capacités qui posent une couche portent les repères de la coupe (gros œuvre ①–⑤, plafonnage ⑥, toiture ⑦) ; les autres sont en encre douce. Cette correspondance est une lecture graphique, commentée dans le code ; aucune donnée n'est ajoutée. La zone est uniformisée : « Province de Namur », « Province de Hainaut », en serif sur une ligne. Captures `ent-d1/d2`, `ent-m1/m2`. Le numéro ne déborde pas : `min(--t-chiffre, 5,4vw)` en bureau. |
| 3 | F2 design | Bandeau vide dans les chapitres mobiles ; jauge décalée du repère | **fait** | En mobile, une légende fait désormais la hauteur visible sous la coupe collée, `calc(100svh - entete - 45svh)` au lieu de 70svh, avec un titre en haut. Le repère de couche n'apparaît plus qu'en fin de pose (dernier tween). La jauge bascule à `top 63%` sur le titre. Mesure : légendes 2 à 7, chacune à trois positions (titre à 66, 60 et 55 % de l'écran), soit **18 cas sur 18 où la jauge = le nombre de repères visibles**. L'espace vide sous la coupe passe à 25-67 px (117 px au moment où la légende entre), au lieu d'environ 45 % de l'écran. Captures `home-m-chap3`, `home-m-chap6`. Le retrait de liste par défaut de l'`ol` des légendes est aussi supprimé. |
| 4 | F2 technique | Préchargeur mobile à 3 148 ms | **fait** | Sous 768 px, un script inline placé juste après `#loader` retire le nœud avant le premier rendu (`shoot.mjs` ne le compte donc plus). Le bureau garde le préchargeur, une fois par session. Mesure : accueil mobile ralenti, `loader: false`, `is-loaded` posé, LCP de 1 256 et 1 268 ms. |
| 5 | F2 contenu | Fiches en une phrase ; « texte à confirmer » sur les 7 cartes | **fait** | Chaque fiche a maintenant une ligne de faits (`dl.faits`) tirée des seules données : type, couches touchées (« 4 sur 7 : semelle, élévation, parement, toiture »), nombre de photos avec la répartition entre « pendant le chantier » et « terminées ». Commune, année, surface, durée et contrainte s'affichent seulement si elles sont renseignées. Les photos sont regroupées sous « Pendant le chantier » (champ `avant`) et « Terminé », chaque groupe avec son effectif. Le préfixe « Chantier : » est retiré des légendes, ce qui supprime le doublon « Pendant le chantier. Chantier : … ». Sur les cartes, « texte à confirmer » est remplacé par le nombre de photos, et le marquage passe en une seule pastille « exemple » devant le chapô (page Réalisations et accueil). Mesure (`annexe-brique-foncee`) : groupes « Pendant le chantier, 2 photos » et « Terminé, 3 photos ». |
| 6 | F2 design | Photos de téléphone étirées sur 1 440 px | **fait** | Il n'y a plus de photo en pleine largeur. Un groupe au nombre impair ouvre sur une photo de 8 colonnes (`planche__une`) ; toutes les autres vont par deux. Mesure : 837 px affichés, source `annexe-02-1200.webp`. Sur `maison-brique-baie-cintree`, les 6 photos font 622 px. |
| 7 | F3 design | Colonne gauche vide sous un petit dessin au devis | **fait** | En bureau, `.devis__texte` est collé (`sticky`, sous l'en-tête). La coupe « Couche 0/7 » passe à `min(46svh, 28rem)` de haut et 24 rem de large au plus. Mesure : en milieu de formulaire, la coupe reste à l'écran (de 160 à 574 px), capture `devis-d3`. En mobile, la colonne n'est pas collée. |
| 8 | F3 usabilité | La barre mobile « Demander un devis » renvoie à `/devis/` depuis `/devis/` | **fait** | Sur `/devis/`, la barre devient « Appeler le 0479 25 26 16 » (`tel:+32479252616`). Vérifié par grep dans `dist/…/devis/index.html`. |
| 9 | F3 responsive | Titre de la 404 sous la ligne de flottaison en mobile | **fait** | En mobile, le texte passe avant le dessin (`order: -1`) et le dessin descend à 40svh. Mesure : le bas du `h1` est à 204 px, capture `404-m1`. |
| 10 | F3 responsive | Coupe en pleine hauteur avant le titre d'un métier | **fait** | En mobile, `.metier__dessin` passe de 22 rem à `min(40svh, 15rem)`. Mesure : avec la section en haut de l'écran, le `h2` du premier métier est à 381 px. |

Fichiers touchés (tous dans le gabarit) : `src/components/Photo.astro`, `Fiche.astro`, `Header.astro`,
`src/layouts/Base.astro`, `src/motion/coupe.ts`, `src/pages/entreprise.astro`, `index.astro`, `realisations/index.astro`,
`realisations/[slug].astro`, `src/styles/base.css`, et 78 variantes nouvelles dans `public/photos/`, générées par
PIL avec une qualité webp de 78 (script du scratchpad `d01rev2-variantes.py`).

Ce qui reste à regarder à la passe suivante :
- en bureau, la tête de la page Entreprise reste sobre (coupe à droite, à 46svh) : à juger face à l'étalon ;
- en mobile, le premier écran d'une légende garde environ 110 px de papier sous la coupe au moment où elle entre ;
- `apercu.png` est antérieur aux deux révisions.

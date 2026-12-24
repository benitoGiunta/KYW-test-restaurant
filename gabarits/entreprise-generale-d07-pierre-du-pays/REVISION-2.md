# Révision 2 (JURY-2) : entreprise-generale-d07-pierre-du-pays

Build final : `scripts/q.sh d07rev2-build2 pnpm build:site gabarits/entreprise-generale-d07-pierre-du-pays` : 13 pages,
exit 0. Vérification ciblée : script Playwright `d07rev2-shots.mjs` (scratchpad, serveur port 4627 tué), journal
`.logs/d07rev2-shots2.log`, captures `d07rev2-*.png` du scratchpad (1440, 1280, 1024, 390). Pas de QA complète.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 contenu | Années et communes inventées | **fait** | `ficheExemple` ne garde que surface et durée (type modifié) ; ligne « commune, année » retirée de /realisations/, lignes Commune et Année retirées des fiches ; marque des cartes : « titre d’exemple ». Mesure : 0 carte avec une année sur /realisations/. |
| 2 | F1 design | Bande : vide central, lignes décalées, trois « titre d’exemple » | **fait** | Bureau : chaque case en `subgrid` sur trois lignes communes (nom / phrase / liens), vignette sur les trois lignes, hauteur réglée par le contenu (304 px → 195 px à 1440) ; mesure y phrase 738 / liens 787 identiques dans les trois cases ; une seule marque « titres de réalisation d’exemple » sous la bande (`.bande__note`). Phrase de nouveau visible de 1024 à 1279 px. Capture `d07rev2-home-1440.png`. |
| 3 | F1 design | Photos molles en plein cadre | **fait** | Pleins cadres réencodés depuis les originaux (Lanczos + accentuation légère, 1600 q86, 960 q72) ; photo pavés de l’accueil en cadre éditorial `min(100% - 2 gouttières, 72rem)` : 1152 px affichés pour une source de 1600 (plus aucun agrandissement) ; 404 : le mur 608 px agrandi remplacé par le détail brique 960 px affiché à 24rem (`brique-grand-*.webp`). Captures `home-projet`, `404-1440`. Limite : la netteté native des photos de téléphone reste celle de l’entreprise. |
| 4 | F2 créativité | Savoir-faire recopie la façade et la bande | **fait** | La page ouvre sur trois détails recadrés en 4:5 depuis neuf-08, exterieur-04, annexe-08 (`photos/detail/<id>-grand-480|960.webp`), un par matière, alignés sur les trois colonnes de travaux, nom de matière au registre d’affiche, filet brique et italique au survol (même langage que la bande). `<Matieres page />` retiré de la page. Capture `sf-1440`, `sf-390` (débordement 0). |
| 5 | F2 design | Titrage sans caractère | **fait** | Token `--t-affiche` (clamp jusqu’à 10,5rem, ~8,6vw) : h1 de l’accueil à 138 px à 1440, interlignage 0,9, approche -0,03em, deux lignes ; noms de matière du triptyque au même registre, h2 des matières resserrés. |
| 6 | F2 usabilité | Liens texte et logo sans survol | **fait** | `.link` : filet doux au repos, trait plein 2 px qui se trace de gauche au survol et au focus (mesure `background-size` 0% → 100%) ; logo : italique au survol et au focus (mesure `fontStyle: italic`). |
| 7 | F2 technique | LCP savoir-faire, FPS fiche | **fait (non mesuré)** | La photo plein cadre chargée en `lazy` sur savoir-faire n’existe plus ; triptyque en `srcset` 480/960, `fetchpriority="high"` sur le premier détail. Galerie de fiche : `data-reveal` retiré des figures, tailles `50vw`. LCP et FPS à remesurer au jury 3. |
| 8 | F2 contenu | Fiche bâtiment : photos d’un autre chantier | **fait** | Champ `autre_chantier` sur transformation-01 et -02 ; section « Sur d’autres chantiers du même type » ; légende « Même type de bâtiment… » réécrite. Mesure : sections de la fiche = « Sur d’autres chantiers du même type ». |
| 9 | F2 design | Recadrages (ciel, galerie déséquilibrée) | **fait** | `.registre__photo img { object-position: 50% 78% }` (le pignon remplace le ciel, capture `real-1440`) ; galerie de fiche justifiée (flex, largeur proportionnelle au format, rangée à hauteur égale : plus de colonne vide, capture `fiche-1440`). |
| 10 | F2 contenu | Assurance décennale absente | **fait** | Elle était déjà sur /entreprise/ (Garanties et assurances, marque « à confirmer ») ; nom complété « Responsabilité décennale (loi Peeters) ». |
| 11 | F2 design | Neuf marques « exemple » dans les étapes | **fait** | Une seule marque « étapes et durées d’exemple, à confirmer » sous le titre ; mesure : 1 marque dans la liste + 1 note. |
| 12 | F3 contenu | Apostrophe droite dans les titres | **fait** | Apostrophes typographiques dans tous les champs `titre` (h1 mesuré : « Transformation d’un bâtiment en pierre »). |
| 13 | F3 technique | Description de la 404 | **fait** | Description propre (mesurée sur /404.html). |

Débordement horizontal : 0 à 390, 1024, 1280 (accueil) et 390 (savoir-faire).

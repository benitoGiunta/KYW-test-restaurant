# ETAT · bord-o-wepion · variante legacy · phase 1 (17/12/2026)

## Fait
Audit (AUDIT.md), deal Solstice 2/3, draw 97e479, scaffold, stamp, comps c1/c2 (c1 retenue), DESIGN.md, site.ts + données (carte.json de donnees.json, boissons.json lu dans site-actuel/menu.txt), 5 pages (accueil, carte, ecailler, reservation, 404), build OK (`dist/bord-o-wepion/legacy/`), KywFooter et noindex vérifiés sur les 4 routes.

## Reste
Phase 2 : nav mobile (popover), états des contrôles, jour courant dans les horaires, un reveal au plus, QA navigateur. Phase 3 : sloplint --render, finish review, RAPPORT.md, leçons.

## Décisions et hypothèses
- Macrostructure Photographic (draw Conversational FAQ écarté). `/menu` devient `/carte/` ; `/ecailler/` remplace les PDF image (liens PDF d'origine gardés).
- Réservation : aurorarestaurant.pro en primaire (donnees.json), seat-flex en lien alternatif « à confirmer ».
- Pas de logo image (PNG 500x500 fond blanc) : nom en Yeseva One. Instagram et Facebook absents (page trouvée = ancienne enseigne Le Val 9).
- Menu Saint-Valentin repris de l'affiche (édition à confirmer). La phrase du hero est raccourcie (reworded, listé dans page.css).
- Boissons : parsing de menu.txt, deux groupes ambigus à relire (« Les bulles » contient les vins d'exception ; verre/bouteille fusionnés).
- Photos 24 et 25 (origine à confirmer) non utilisées. Le texte de Semih est cité du site, à vérifier.
- Pas de `.fill` nécessaire : rien d'inventé, aucun placeholder.

## Pièges
`scripts/q.sh` obligatoire même pour `theme.mjs` (hook). Les `.hallmark/comps/*.png` portent le même nom par défaut : renommer après chaque capture.

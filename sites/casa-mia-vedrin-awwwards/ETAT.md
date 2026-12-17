# ETAT : casa-mia-vedrin awwwards, fin de la phase 3 (QA)
## Fait (phase 1 : voir DESIGN.md ; phase 2 ci-dessous)
- Mouvement : `src/motion/{setup,idle,nappe,menu,apercu}.ts`. Pilote `--nappe` (sections nappe, bandes, pied, carré du hero, panneau du menu), repos par glissement des carreaux (1 px/s, pause hors champ), pointeur ±8 px, transition « nappe puis brique » (0,8 s / 0,85 s), intro `data-intro` (h1 en lignes, texte du hero, carré de vichy).
- Reveals déclaratifs : `data-split="lines"` sur les titres display, `data-reveal="up"` sur figures, lignes d'index et jours.
- Hovers : CTA « carreau qui se vide », traits de nav, lignes d'index décalées + aperçu photo au curseur (desktop), plats en accent, carreau de marque ; `@media (hover: hover)` + `:focus-visible` + `:active` ; pied KYW souligné au survol.
- Menu mobile (< 600 px) : `<dialog>` plein écran, aria-expanded, Tab bouclé, Échap, focus rendu (vérifié Playwright 390).
- Finitions : accents des capitales dans les masques SplitText (`.split-line` padding 0,16 em), plaque de la page La maison qui ne s'étire plus. `::selection`, focus en accent, favicons : déjà en place (phase 1).
- Contrôles Playwright (scratchpad, serveur arrêté) : 5 pages × 1440, 390, 1440 réduit : scrollWidth = viewport, 0 texte masqué dans le premier écran, aucune erreur console ni requête échouée ; aperçu visible au survol ; repos 0,095 à 0,237 % de pixels en 1,2 s.
- Build vert : `scripts/q.sh build pnpm build:site sites/casa-mia-vedrin-awwwards`.
## Phase 3 faite
- Captures ciblées histoire, réservation, 404.html ; audit 0 FAIL ; liens `.lien` agrandis (cibles 24 px) ; og.png recomposée ; rebuild vert ; RAPPORT.md écrit.
## Reste
- Critique jury indépendant (non disponible ici), aération du libellé ADRESSE sur mobile réservation, photos plus grandes.
## Revue 2 (relecteur-site, 2026-12-17)
- REVUE-2.md écrite : PUBLIABLE, 0 F0/F1/F2, 4 F3. Les 7 corrections de REVISION-1 sont vérifiées (F2-3 mesuré : 24 px). Serveur de test (PID 4244) arrêté. Rien d'autre à faire côté revue.

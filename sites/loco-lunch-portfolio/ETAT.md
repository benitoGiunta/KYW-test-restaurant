# ETAT : loco-lunch portfolio (phase 1 sur 3, construction-1)

## Fait
- Gabarit Affiche copié et adapté ; DESIGN.md (matrice, concept, art direction) ; `src/data/site.ts` entièrement remplacé (dossier Loco).
- Pages : `/`, `/carte/`, `/loco/`, `/business/`, `/commander/`, `/404` ; en-tête, pied de page, KywFooter, noindex, mention maquette (héritées, vérifiées dans dist).
- Photos du client en WebP (≤ 1800 px) dans `public/photos/` ; favicon.png, og.jpg ; Plat.astro redessiné (Club, 5 couches).
- Build OK : `dist/loco-lunch/portfolio/` (6 pages).

## Reste (phases 2 et 3)
- Aucune QA navigateur faite : tester 375 / 1440, débordements de titres géants (« BUSINESS LUNCH », « COMMANDER », « ON VOUS LE PRÉPARE ? »), contraste texte sur orange (ink sur #F06030) et rose, plan SVG schématique de la visite.
- Motion : drivers du gabarit non touchés (empile, galerie, marquee) ; vérifier le prix qui claque (`data-empile-prix`), la pastille d'état (horaires 11 h à 14 h) et le reduced motion.
- Mini-script clics réels en-tête (1440) et capture du bas de page (prompt, leçons intégrées).
- RAPPORT.md, sloplint, audit, `pnpm index`, commit de `dist/loco-lunch/` non faits.
- Photos libres de sandwichs : non ajoutées (le dossier en réclame ; crédit en colophon + `placeholder: true` si ajoutées).

## Décisions / hypothèses
- Affiche retenu (28 / 30) ; `gabarits/UTILISATION.md` NON mis à jour (consigne : ne pas toucher à gabarits/) : à ajouter « affiche : makimono, loco-lunch ».
- Prix affiché = sandwich ; wrap et salade en ligne `formats`.
- Notes Restaurant Guru / Nonoresto affichées comme « relevées, à confirmer » (aucun avis cité). Antoine et Clément sans photo (silhouette), car le dossier ne lie pas les prénoms aux photos.
- Horaires 11 h à 14 h (Petit Futé : 14 h 30, à confirmer). Plan « Venir » schématique, sans fleuve ni monument.
- Placeholders : aucune donnée inventée ; `placeholder: true` nulle part ; limites : définition phonétique `[ˈlo.ko]` (transcription courante, à valider) ; le chapeau de la page Loco « Trois amis, une cuisine, quinze recettes » repose sur le dossier.
- Jetons conservés sous leurs noms (`--rouge` = orange) pour ne pas casser le moteur.

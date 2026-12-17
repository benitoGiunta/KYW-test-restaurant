# ETAT : casa-mia-vedrin awwwards, fin de la phase 1 (construction-1)
## Fait
- DESIGN.md : brief, 3 concepts notés (choix : la nappe, verbe « dresser »), Concept Card, système (palette, Archivo variable, grille, mouvement planifié, plan de composition, généricité), checklist 1 à 18 prouvée.
- Scaffold, engine verbatim (copié du socle des autres variantes), tokens.css, site.css, Base, Header, Footer (+ KywFooter), Photo.
- Contenu : `src/data/site.ts` + `carte.json` (150 lignes réelles, 12 catégories), horaires, prénoms de la carte, pratique.
- 5 pages statiques : `/`, `/carte/`, `/histoire/`, `/reservation/`, 404. Build OK (`scripts/q.sh build pnpm build:site sites/casa-mia-vedrin-awwwards`), `dist/casa-mia-vedrin/awwwards/` généré.
- Mesures hero 4 viewports et débordement 0 à 390 et 1440 sur les 5 pages. Aucun tiret cadratin.
## Reste (phases 2 et 3)
- Phase 2 : tout le mouvement. `src/motion/setup.ts` est vide : transition de page (rideau brique puis nappe), pilote unique `--nappe` (signature : la nappe se déroule), idle de la bande, hovers (CTA carreau qui se vide, lignes de carte décalées avec aperçu photo au curseur, liens soulignés), reveals `data-reveal`/`data-split`, scroll Lenis déjà branché par l'engine. Pas de loader, pas de GL (décision).
- Phase 3 : QA navigateur (shoot, audit, axe, focus), contraste du texte sur carreaux (plaques blanches posées en fin de phase 1 sur les `.nappe`), OG à composer avec la vraie police (public/og.png provisoire en Arial), aperçu de la ligne de carte, revue du mur de photos sur desktop (images 287 à 620 px : ne jamais les agrandir).
## Décisions / pièges
- Une seule famille (Archivo variable, chasse 100 à 125 %), un seul préchargement.
- Header en `position: absolute` sur fond noir (toutes les pages commencent par une tête noire) ; à rendre sticky ou à masquer au scroll en phase 2.
- Carte : la nav de catégories est sticky (`top: 0`), les titres de catégorie sticky à gauche en desktop (`top: 4.5rem`) : à vérifier sous Lenis.
- `.nappe` redéfinit `--c-fg`, `--c-muted`, `--c-accent`, `--c-line` : tout composant posé dessus les hérite.
- Données douteuses : RAPPORT.md.

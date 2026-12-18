# ETAT · eau-vive-profondeville · legacy · phase 1 (construction-1)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.*`), approche conservée, deal/draw/scaffold, stamp, DESIGN.md (Picks, thème, composants, sur-utilisation), deux comps (c1 choisi, `comp.md`), entrée du journal `.hallmark/log.json`.
- Contenu `src/data/site.ts` ; composants Nav, Footer, Photo, Menus, Rows, Horaires, Reservation ; pages /, /la-carte/, /le-comptoir/, /galerie/, /contact/, 404 ; 27 photos du client en WebP 800/1600.
- Build : `pnpm build:site sites/eau-vive-profondeville-legacy` passe (6 pages) ; noindex, mention et pied KYW vérifiés sur les 6 pages ; sloplint src : 0 FAIL réel.

## Reste (phases 2 et 3)
- Phase 2 : nav (états, popover au lieu du `<details>`), états des boutons et du formulaire, un reveal, jour courant des horaires, 3 questions de reproduction des comps.
- Phase 3 : sloplint `--render --kept`, captures 375/1440, mesure du fold du hero, `scrollWidth` (FAIL 34 faux positif sur Base.astro), RAPPORT.md, contrôle contraste des prix `--color-accent-2`.

## Décisions et hypothèses
- Shape Photographic (draw : Conversational FAQ, échangé) ; footer colophon block (draw : statement) ; accent = rouge brique de la marque (#B32017 lu dans le CSS).
- Routes gardées : /, carte, Comptoir, galerie, contact. Abandonnées (hébergement, tourisme, vidéo, site Tribeca) : un lien vers eau-vive.be ; `/tarifs` sans données.
- Réservation : téléphone et e-mail (outil exact inconnu) ; formulaire de contact avec `data-endpoint=""`.
- À vérifier : Black Angus (description du PDF en colonnes mélangées, `data-verify`) ; crédit des photos de plats ; téléphone du Comptoir (slot `.fill`, un seul) ; « ancien moulin du XVIIe siècle » et « deux étoiles 2025 » viennent de Michelin via le dossier ; la citation « Dans chaque assiette… » vient du site client.
- Aucune note, avis, métrique ni témoignage n’est affiché.

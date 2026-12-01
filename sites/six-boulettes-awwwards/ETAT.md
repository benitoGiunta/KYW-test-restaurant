# ETAT : 6Boulettes awwwards, phase 1 (construction-1)

## Fait
- Concept « le ticket de composition » (DESIGN.md), système, polices (Cabinet Grotesk, DM Mono), tokens, engine verbatim (sans GL), Base, en-tête, pied ticket + KywFooter.
- Contenu `src/data/site.ts` (données réelles, aucun placeholder, hypothèses en tête), 28 photos du client dans `src/assets/photos/` (`<Image>`, AVIF/WebP via astro:assets).
- Pages : `/`, `/carte/`, `/histoire/`, `/reservation/` (titre « Commander »), 404. Build OK (`pnpm build:site sites/six-boulettes-awwwards`), noindex et pied KYW présents.
- Mesures de hero aux 4 viewports faites (DESIGN.md point 17 et 18) ; `.display` left = gutter partout.

## Reste (phases 2 et 3)
- Signature : section épinglée « le bol se remplit » + prix cumulé ; aperçu au survol sur l'index des bols ; `data-split`/`data-reveal` à poser ; état de repos (bol qui tourne lentement) ou immobilité motivée ; cursor facultatif.
- `public/og.png` (via `og.mjs` sur le hero), RAPPORT.md, QA navigateur, audit axe, LCP, clavier, reduced-motion, points 19 et suivants, `pnpm index`.
- Mobile : vérifier l'en-tête (nav passe sur une 2e ligne), les photos de l'index (lazy).

## Décisions
- Pas de loader, pas de GL (justifiés dans la Concept Card). Pas de page `/a-propos/` : `/histoire/` courte et honnête (60 à 120 mots de récit, uniquement ce que dit le site client).
- Photos du client uniquement (rendu probablement généré, à confirmer) ; portrait des frères légendé comme sur le site. Aucun avis, note ni distinction. Parking, plateformes sans lien : non affichés.
- Bon cadeau sans prix (inconnu). Formulaire = `mailto:` (« Ouvrir mon e-mail »).
- Pièges : un `.num` en `nowrap` dans une colonne étroite provoque un débordement horizontal ; un h1 mega doit être dimensionné à 5,4 em de large pour « 6BOULETTES ».

# ETAT · eau-vive-profondeville · legacy · phase 2 (construction-2)

## Fait (phase 1 + 2)
- Phase 1 : audit, deal/draw, DESIGN.md, comps, contenu, 6 pages, 27 photos du client.
- Phase 2 : nav **slab** sticky 64 px (`--nav-h`), menu `<nav popover>` sous 60rem (Escape et clic extérieur, `aria-expanded` synchronisé), Réserver outlined dans la nav (un seul primaire rempli par page) ; boutons en états (hover sous `(hover: hover)`, active, focus-visible, disabled) ; formulaire de contact (`data-endpoint=""`, validation blur puis input, aide `1lh`, message « Rien n’a été envoyé… ») ; jour courant des horaires (`aria-current="date"`, heure de Bruxelles) ; hero en `dvh` moins nav, plaque alignée sur le conteneur au-delà de 1440, compacte à 375 ; reduced motion ; `scroll-padding-top`.
- **Correction de phase 1** : le « logo » du client était en réalité le logo de l’agence My Groom Service (`00-logo-blanc.webp`, pied du site d’origine). Remplacé par le vrai logo (`public/photos/logo-eau-vive.webp`, tiré de `eau-vive.be/imagecache/logo/brand_logo.png`). Le fichier `data/restaurants/.../photos/00-logo-blanc.webp` reste faux (non touché).
- Pas de reveal : Spore dit « State only » ; décision écrite en DESIGN.md (20 à 22).
- Tests navigateur (script leg2-check) : 0 débordement horizontal sur 5 routes à 1440 et 375, popover ouvert/fermé, formulaire invalide puis valide, jour courant, sans JS. sloplint hero : 1 FAIL (34, faux positif connu), NOTE 58 (88 mots). Build : passe (6 pages), pied KYW, noindex vérifiés.
- Hero review : auto-notation `self` (pas d’outil Agent).

## Reste (phase 3 et captures)
- sloplint `--render --kept`, captures 375/1440 complètes (agent captures), RAPPORT.md, contrôle du contraste des prix `--color-accent-2`, `.hallmark/log.json` : la nav de l’entrée du restaurant dit encore « floating pill » (à passer à « slab »).
- Cibles tactiles : liens en ligne à 44 px sous `(pointer: coarse)` posés, à vérifier au shoot.

## Pièges
- Une session sœur a lancé `git pull --rebase --autostash` pendant mon travail : le dossier est passé en commit puis mes modifications sont revenues ; commiter tôt.
- Hypothèses : réservation = téléphone et e-mail ; Black Angus à vérifier ; téléphone du Comptoir en slot `.fill`.

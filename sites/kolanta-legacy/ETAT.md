# ETAT · Ko Lanta, variante legacy · phase 1 (construction-1) terminée

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`), deal Atelier (draw `cbc64b`), scaffold, stamp, comps c1/c2 (`comp.md`), `DESIGN.md` (Picks, approche, composants, checklist).
- Contenu : `src/data/site.ts` (identité, horaires, photos), `src/data/carte.json` (56 plats, 2 menus, tirés de `donnees.json`, typographie corrigée).
- Pages : `/` (hero Poster, statement et plat, menus en registre, salle pleine largeur, horaires et adresse, réservation), `/menu/` (carte complète, index de rubriques), `/galerie/` (12 photos), `/contact/`, `/404.html`. `KywFooter`, `noindex` et mention vérifiés sur les 5 routes.
- Photos : 16 WebP (+ variantes demi-largeur) dans `public/photos/`, dépliant à emporter en lien (`public/menu-a-emporter.jpeg`).
- Build : `pnpm build:site sites/kolanta-legacy` passe, `dist/kolanta/legacy/` écrit.

## Reste (phases 2 et 3)
- Phase 2 : menu de nav replié sur mobile (aujourd'hui une seconde ligne défilante), un reveal, jour courant dans les horaires, les trois questions de reproduction du comp, l'air WebGL du thème (optionnel, sinon papier fixe), taille tactile 44 px des liens, `RAPPORT.md`.
- Phase 3 : `sloplint src --render` (fait seulement en `--before`), jugement gates § 5, revue de fin, QA 375 et 1920, `preflight.json`.
- Aucune capture du build n'a été regardée dans cette phase (consigne : pas de QA navigateur) : le hero tient 100dvh moins la nav, à confirmer.

## Décisions et hypothèses
- Thème Atelier (clair) contre Darkroom : les photos du client sont en couleur. L'identité sombre et dorée vient du gabarit Colorlib, pas de la marque.
- Adresse du site (Chaussée de Dinant 717), pas le siège BCE ; coordonnées du lien carte lues dans l'iframe de `contact.php`.
- Aucune donnée fictive : pas d'avis, d'e-mail, de boissons ni de desserts ; donc aucun `placeholder` ni `.fill`.
- « Cuisine, services, paiement » repris du pied du site d'origine. TikTok ajouté (dossier) aux deux réseaux d'origine.
- Fonts par `<link>` Fontshare et Google (build hint), non auto-hébergées ; repli Georgia et system-ui.
- Waivers : 8 (séquence gardée), 69 (heures répétées dans le pied).
- Piège : `Photo.astro` cache le contenu d'un `[data-slot]` qui contient une image (base.css), la légende est donc hors slot.

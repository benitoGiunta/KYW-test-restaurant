# ETAT · le-myconos legacy · construction 1 (17/12/2026)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`), deal/draw/scaffold (Solstice, seed restaurant-namur-greek-seasonal-b334·ec28d917·2026-12-17·r0, draw a5dee0), `comp.md`, `DESIGN.md` (Picks, Approche, Composants, Sur-utilisation 1 à 7).
- Données : `src/data/site.ts`, `src/data/carte.json` (carte 2026 complète, menus, 5 avis, article de presse, 14 allergènes).
- Pages : `/`, `/menu/`, `/presse/`, `/les-allergenes/`, `/plan/`, `404`. Mise en page statique, build OK (`dist/le-myconos/legacy/`), grep noindex, mention, pied KYW sur les six pages.
- Photos : 01, 02, 03, 05, 06 en WebP (03 non utilisée à ce jour).

## Reste (phases 2 et 3)
- Animations : un reveal, barre de nav qui se rétracte (draw), jour courant dans les horaires (étape de surface), états des boutons à vérifier.
- QA navigateur : captures 1440 et 375, hero à 1280 x 800 (CTA dans le premier écran), contraste de la plaque, débordement mobile, nav mobile (liste défilante, pas de popover).
- `sloplint --render`, revues, entrée finale du journal `.hallmark/log.json` (phase 3), RAPPORT.md, `pnpm index`.

## Décisions et hypothèses
- Shape Photographic au lieu de Letter (tirage) ; Solstice ; réservation = téléphone, aucun faux créneau, aucun formulaire.
- Adresse : 8, rue de la Halle (site), pas 12-14 (siège BCE).
- Annonce de fermeture de fin d'année (23, 24, 25, 30, 31 décembre, 1er janvier 2027) gardée dans la section Horaires : fait daté du 17/12/2026, à retirer après le 1er janvier 2027.
- Pied du site d'origine « 18h00 à 23h00 » non rattaché à un jour : non repris.
- Naissance en 1986 et enfants Vangelis et Alexandra : source L'Avenir via le dossier, mois à confirmer ; « plats à emporter » : vitrine de la photo 01.
- Avis : trois des cinq extraits repris tels quels (Sluurpy et Trouve Ton Resto), à faire vérifier ; aucune note ni nombre d'avis.
- Presse : texte mot pour mot, seul « NAMUR – » devient « NAMUR, » (gate 19) ; média et date inconnus, dit sur la page.
- Plan : iframe Google remplacée par deux liens (OpenStreetMap, Google Maps) ; coordonnées GPS 50.46286, 4.86538 (dossier).
- PDF de la carte : liens sortants vers le-myconos.be conservés (http, domaine du client).

## Pièges
- Photo de façade 800 px étirée en plein cadre sous filtre sépia : c'est le point faible (critique pré-émission, E). Demander une photo plus grande au client en premier.
- `sloplint src` signale FAIL 34 : faux positif, la règle est dans `base.css` et `page.css`.
- `capture.mjs` écrit toujours `screen-home-desktop.png` : un seul comp visible à la fois.

# ETAT · napoli-jambes legacy · construction-3 (phase 3 sur 3, QA) terminée · 2026-11-30

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.*`), deal/draw/scaffold/stamp (Solstice 3/3, draw 88717d), comp (2 construits, c1 retenu, `comp.md`), `DESIGN.md` (Picks, système, composants, cases 1 à 8).
- Contenu : `src/data/site.ts` (adresse, tel, horaires, avis verbatim, photos), `src/data/carte.json` (144 articles, 9 catégories, typographie corrigée).
- Pages statiques : `/` (hero Counter, comptoir, carte Index+Rows, bande avis, horaires et lieu), `/review`, `/contact`, `/colofon`, `404`. Nav slab + Popover, barre d'action mobile, colophon, KywFooter, noindex sur chaque page.
- Build : `scripts/q.sh build pnpm build:site sites/napoli-jambes-legacy` OK, `dist/napoli-jambes/legacy/`. sloplint page.css : 0 FAIL.

## Fait en phase 2
- Boutons à huit états, hover sous `(hover: hover)`, cibles 44 px (`pointer: coarse`), accent retiré des survols (réservé au primaire et au focus).
- Nav : états du Popover (aria-expanded, Menu/Fermer, Échap, fermeture en grand écran), animation 220 ms d'opacité et translation, `max-height: 100dvh`.
- Carte : filet pointillé nom/prix (signature), index collant avec catégorie courante (IntersectionObserver, `aria-current="true"`), index mobile collant à 72 px défilant et accrochant, un seul reveal (filet doré des titres), tout sous `.js`.
- Statut d'ouverture (`Statut.astro`, heure de Bruxelles, calculé sur le Schedule) dans le hero et sur /contact ; jour courant du Schedule sur la même logique (script retiré de Horaires.astro).
- Mobile : barre d'action avec safe-area, bouton principal pleine largeur, Schedule restacké. Mouvement réduit : filet sans transition, menu sans transition. Finitions thémées.
- Hero review `self` (pas d'outil Agent) : 3 findings résolus ; comp reproduit (DESIGN.md § Phase 2). Build OK, `dist/napoli-jambes/legacy/` à jour. Tests Playwright maison (menu, spy, statut, sans script, mouvement réduit, débordement) : 0 erreur console, aucun débordement horizontal à 375 et 1280.

## Reste (phase 3)
- `sloplint --render` sur les 4 routes + 404 (le FAIL 34 de Base.astro en scan `src` est un faux positif, voir DESIGN.md), grep des liens sur `dist/`, RAPPORT.md, `pnpm index`.
- Captures par l'agent « captures » : le filet des titres se trace à l'entrée dans la fenêtre ; une capture pleine page sans défilement le montre masqué (décor seul, titres et lignes visibles). Mode `reducedMotion: 'reduce'` ou défilement avant capture.
- À regarder en revue : index mobile collant (hauteur 44 px + nav 72 px = 116 px laissés au contenu), libellé « Fermé, rouvre demain à 11:00 » dépend des horaires du site client (à confirmer avec le client).
- Aucune donnée inventée en phase 2 : le statut est dérivé des horaires affichés. Pas de formulaire ni de réservation dans l'original.

## Décisions et hypothèses
- Draw : Conversational FAQ échangé contre Index (144 articles, aucune question-réponse dans la matière). Hero Counter, nav slab, footer colophon repris.
- Thème Solstice : la photo générique d'origine est déjà rouge, orange et crème ; Squeeze écarté (déjà Bayti), Vellum écarté.
- Lien « Commander en ligne » : vers https://www.pizzeria-napoli-jambes.be (wiring d'origine, module Takeaway.com), `rel="noopener"`.
- Téléphone 081 30 45 51 : annuaires tiers (resto.be, Bizique), absent du site client : à confirmer. Horaires : ceux du site client ; Namur CentreVille donne d'autres horaires (12:00-14:00 / 18:00-22:00, fermé sam-dim) : à confirmer.
- Avis : les 7 du site d'origine mot pour mot avec prénom et date, négatif inclus ; note 4,5 sur 952 reprise du site d'origine (clients Takeaway.com). À vérifier avec le client.
- Deux images stand-in : (1) image générique Takeaway (hero, `data-placeholder`), (2) photographie de bibliothèque d'une pizza enfournée, par Øyvind Holmstad, CC BY-SA 4.0 (bande avis). La bibliothèque n'avait rien d'autre sur la pizza napolitaine. À remplacer par des photos du restaurant.
- Abandonnés (`dropped` au stamp) : panier, bannière de cookies, liens Conditions, Confidentialité, Cookies (pages de la plateforme).
- Ajout hors origine : la barre d'action mobile (Commander, Appeler) reprend deux actions existantes.
- Aucune donnée inventée : slots `.fill` : 0 ; e-mail, réseaux, histoire absents.

## Pièges
- `q.sh` est obligatoire pour tout `node` (hook) ; la bibliothèque de photos ne répond qu'à quelques sujets (pizza, tomatoes basil) ; `capture.mjs` ne prend qu'une URL par appel.
- Polices copiées depuis `dist/le-servais/legacy/fonts/` (Archivo, Archivo Narrow) et `dist/les-potes-au-feu/legacy/fonts/` (Yeseva One).

## Phase 3 (QA)
- Cibles de liens en ligne portées à 24 px (tel, crédit photo), vérifiées. Faux positif axe 404 (404 racine). Build OK. Détail et placeholders : RAPPORT.md. Reste : `pnpm index` et commit par la session mère.

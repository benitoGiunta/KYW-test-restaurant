# REVISION-1 — pizzeria-de-boninne portfolio

Pas de F0. Build : `pnpm build:site` OK (7 pages). Vérification par grep sur `dist/pizzeria-de-boninne/portfolio/` (pas de capture : changements textuels et de structure simples, pas de QA complète).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| T-faux-1 (F1) | corrigé | `Marquee.astro` : libellé calculé depuis `site.horaires[].creneaux` (midi si ouverture < 15 h, soir si >= 17 h) | dist : « Service midi et soir du mardi au samedi » ; 0 « Service du soir » |
| T-incoh-1 (F2) | corrigé | `Marquee.astro` : « Réservation par téléphone ou formulaire » | 0 « Réservation en ligne via » |
| S-slop-1 (F2) | corrigé | `em` retirés des titres de 404, carte, histoire (x3), accueil « Un four, une famille » et « Quand venir », réservation (x2), terrasse (x2) ; gardés : hero et « Du four à la table » de l'accueil | grep `<em` : 2 occurrences, toutes sur l'accueil |
| S-slop-2 (F2) | corrigé | `histoire.astro` : trois cartes remplacées par une liste serrée `.promesses` (puces) ; `base.css` | grep `promesses` dans dist |
| C-photo-1 (F2) | corrigé | histoire : 3 tirages au lieu de 6 ; légende « Photo d'illustration » sur histoire, carte, terrasse | 3 figures dans la galerie histoire (+ photo d'ouverture) |
| C-repet-1 (F2) | corrigé | `Footer.astro` : tableau des horaires remplacé par « Du mardi au samedi, midi et soir » + lien vers la réservation ; le bloc « Quand venir » reste | tableau complet : 1 fois par page (accueil, réservation) |

Hypothèses : l'accueil garde sa mosaïque de tirages (objets saisissables, concept du site) ; F3 non traités (hors liste).
Aucune décision de DESIGN.md modifiée.

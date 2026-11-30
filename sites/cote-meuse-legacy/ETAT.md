# ETAT · cote-meuse legacy · phase 2/3

Fait (phase 2) : bandeau qui se rétracte (ligne de situation, filet doré), menu popover sous 70rem, boutons en huit états, Réserver de la nav en contour, formulaires (`Field.astro`, `src/scripts/site.js`) validés au blur puis à l'input sans faux envoi, reveal unique (filet doré des questions), mouvement réduit, safe-area, tap targets coarse, skip link. Hero réparé (la photo en flux repoussait le texte sous la fold : spécificité de `figure.fig[data-slot]`), surtitre « Menu 3 services » retiré, pied sans point médian, `.price` en tabular-nums. Stamp comp corrigé. Build OK ; mesures navigateur 320 à 1440 sur 5 pages sans débordement ; sloplint hero : 1 FAIL (34, faux positif connu).
Reste (phase 3) : captures complètes par l'agent « captures » ; sweep (références Hallmark SKILL/gates/layout/anatomy toujours non lues en entier, DESIGN § Sur-utilisation 5) ; og.jpg absent ; favicon repris d'un autre site ; RAPPORT.md ; `dropped` (Actualités, Traiteur des fêtes fondus) ; comps HTML non construites ; heures d'ouverture (`.fill`) ; entrée à vérifier du log partagé.
Décisions : seuil de la nav à 70rem (mesuré : 976 px débordait) ; ligne de situation masquée sous 30rem ; plus d'`action` mailto sur les formulaires (téléphone et mailto d'origine dans le message) ; couverts 1 à 12 et « 13 ou plus » ; placeholder téléphone « 0470 12 34 56 » = format, pas un numéro réel ; thème Solstice dit « Quiet » : le seul mouvement est le filet.
Pièges : `.hero > .fig` perdait contre `figure.fig[data-slot]` (utiliser `.hero > figure.fig[data-slot]`) ; sloplint ne suit pas l'@import (FAIL 34 persistant) ; pas d'outil Agent : hero review en auto-notation `self`. Serveur de dev arrêté (PID 13129).

# Phase 3/3 (QA) · 2026-11-30
Fait : 4 corrections QA (brand aria-label, contraste note pied KYW, og:image/twitter:card/og:url, double contentinfo) vérifiées par axe sur accueil, carte, 404 (0 violation). Build OK, index régénéré, RAPPORT.md écrit.
Reste : sweep sloplint + finish review + log Hallmark + checklist 72 cases DESIGN.md (non faits) ; og.jpg dédié ; horaires `.fill`. Serveurs arrêtés.

# Revue 1 (relecteur-site) · 2026-11-30
Fait : REVUE-1.md (A_CORRIGER : F0 0, F1 1, F2 4, F3 6). Mesures maison sur 8 pages x 3 largeurs, clavier, formulaires, LCP/CLS. Serveur 4741 arrêté (PID 371). Rien modifié dans src/ ni dist/.
Reste : réviseur traite F1-1 (« quatre services » vs 5 lignes), F2-1 à F2-4 ; F3 au choix.

# Revue 2 (relecteur-site) · 2026-11-30
Fait : REVUE-2.md (PUBLIABLE : F0 0, F1 0, F2 0, F3 7). 6 corrections de REVISION-1 vérifiées (5 OUI, F2-4 partiel acceptable). Mesures sur 8 pages x 3 largeurs : 0 violation axe, 0 débordement, 0 erreur, 0 lien mort. Serveur 4763 arrêté (PID 9478). Rien modifié dans src/ ni dist/.
Reste : F3 au choix (JSON-LD horaires, hallmarkSlots, og.jpg, titre de clôture répété, aria-expanded burger).

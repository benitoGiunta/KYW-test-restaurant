# QA revue 2 — napoli-jambes / legacy (phase test, rôle captures)

## Statut
Partiel. Build et audit réussis ; captures incomplètes ; planches non faites ; report.json absents.

## Build
- `scripts/q.sh napoli-jambes-legacy-revue2-build` : exit 0, dist/napoli-jambes/legacy/ écrit (5 pages).

## Captures
- Dossier : `.shots-napoli-jambes-legacy-revue2/`
- `home/` : 17 PNG (d-00 à d-07 scroll, d-01-hero, d-90 transitions a/b/c, d-91-after-nav, d-92-back, k-01 à k-04 focus). Pas de report.json.
- `napoli-jambes-item/` : aucune capture.
- `404/` : vide.
- `summary.json` : 3 entrées, toutes en `shootFailed` ("Target page, context or browser has been closed", "mouse.wheel: ...", "browser.newContext: ...").
- Le run a été interrompu après ~3 min sans progression (dernière capture 23:04:28). Cause non établie.
- Planches (`scripts/planche.py`) : non faites.

## Audit (`audit.mjs`, 4 pages crawlées)
- 0 FAIL, 15 WARN.
- WARN : og:image absent sur 4 pages ; twitter:card absent sur 4 pages.
- WARN : phrases répétées (2x à 3x) sur / et /contact/ (horaires « 11:00 à 13:45 et 17:45 à 21:45 » ; adresse « Pizzeria Napoli Jambes Avenue du Bourgmestre Jean Materne 55 5100 Jamb » ; ligne « Pizza fior di latte 13,00 € » sur /).
- WARN site : pas de robots.txt ; pas de sitemap.
- Poids page d'accueil : ~348 KB ; HTML 8, JS 1 (gz), CSS 5 (gz), polices 51, images 283.

## Non vérifié (captures absentes)
Erreurs console, requêtes en échec, violations axe, CLS, LCP mobile et desktop, débordement, éléments cachés, clavier (hors k-01 à k-04 visuels).

## Reprise
Relancer `shoot.mjs` sur la home seule puis sur chaque page (`--out` distinct), en tâche de fond, et vérifier report.json avant planches.

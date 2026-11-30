# QA revue 2 — pizzeria-de-boninne, variante legacy

Faits seulement. Build : `pnpm build:site` via `scripts/build-site.mjs`, sortie `dist/pizzeria-de-boninne/legacy/`, exit 0.
Serveur local : `serve.mjs dist` port 4503, arrêté après les captures. Date : 2026-11-30.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-de-boninne/legacy/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue2/home/planche.png` (14 vignettes : d-00 à d-07, m-01 à m-06) |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue2/404/planche.png` (19 vignettes) |

Note sur la planche : `planche.py` a lu `--colonnes 4 --largeur 480` comme fichiers (messages « ignoré 4 » et « ignoré 480 » dans le journal). Les deux planches ont été produites avec 4 colonnes de 480 px (1920 px de large).

Le crawl a produit 2 pages (accueil et 404). Le rapport de l'accueil signale qu'aucun lien `--nav` n'a pu être cliqué.

## Accueil (`home/report.json`)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation sérieuse, 0 violation, 1 point `contrastNeedsReview`.
- CLS : desktop 0, mobile 0.
- LCP : desktop 480 ms (élément `h1#titre`), mobile 772 ms (throttlé, élément `h1#titre`).
- Chargement : desktop loadMs 927, settledMs 3103 ; mobile loadMs 2486, settledMs 4487.
- Débordement horizontal : aucun (desktop et mobile). Éléments fautifs : 0.
- Cibles tactiles petites : 0 (desktop et mobile).
- Éléments masqués au WebGL : 0.
- Défilement FPS : 60 (desktop et mobile), pire trame 17 ms.
- Clavier : 12 arrêts de tabulation, premier arrêt « Aller au contenu ». Focus visible absent : 0. Focus invisible : 0. Focus bloqué : non.
- Survol : 7 cibles, 6 changements de couleur seulement, 1 sans changement (`h-07 a "La Dolce Vita"`). Élément couvert : 0.
- Mouvement réduit : 2 textes masqués, mouvement : non.
- Animation au repos : non.
- Notes du rapport : `--nav` n'a trouvé aucun lien cliquable.

## 404 (`404/report.json`)

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- CLS : desktop 0, mobile 0.
- LCP : desktop 32 ms (élément `p`), mobile 216 ms (élément `p`).
- Chargement : desktop loadMs 18, settledMs 2220 ; mobile loadMs 403, settledMs 2379.
- Débordement horizontal : aucun. Éléments fautifs : 0.
- Cibles tactiles petites : 1 (desktop et mobile) : « la page d'accueil » 128 x 20 px.
- Défilement FPS : 61 (desktop), 60 (mobile).
- Clavier : 3 arrêts (« la page d'accueil », « Réalisé par », sortie du document). Focus visible absent : 0. Focus invisible : 0.
- Survol : 2 cibles, aucune réaction au survol.
- Mouvement réduit : 0 texte masqué, mouvement : non.

## Audit (`audit.mjs`, journal `.logs/pizzeria-de-boninne-legacy-revue2-audit.log`)

- Résultat : 0 FAIL, 11 WARN.
- WARN : pas de lien canonique (accueil) ; pas d'og:image (accueil) ; phrase répétée 5 fois « 12 h 00 à 14 h 00 18 h 00 à 22 h 00 » ; pas de robots.txt ; pas de sitemap ; 5 polices en `.ttf` (utiliser woff2) ; fontes 459 KB (variable, sous-ensemble).
- Poids de la page la plus lourde : environ 832 KB (HTML 7, JS 1 gz, CSS 5 gz, polices 459, images 361).

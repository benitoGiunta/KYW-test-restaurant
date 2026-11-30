# QA revue 2 — loco-lunch / legacy (faits)

Build : `scripts/q.sh loco-lunch-legacy-revue2-build` — exit 0, `dist/loco-lunch/legacy/` (6 pages).
Serveur local : port 4503, arrêté après usage.
Captures : `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-revue2/<page>/` (report.json, d-*, m-*, h-*, k-*, r-*).
Planches (planche.py, lancé avec `--colonnes`/`--largeur` : ces options ne sont pas reconnues et ont été lues comme fichiers ; sortie 1920 px, 19 images par page) :
- `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-revue2/home/planche.png`
- `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-revue2/loco-lunch-item/planche.png`
- `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-revue2/404/planche.png`

Journaux : `.logs/loco-lunch-legacy-revue2-*.log`.

## Captures : pages et chiffres (report.json)

Le shoot a produit 3 dossiers (home, loco-lunch-item, 404). L'audit a crawlé 5 pages (dont la-carte, business-lunch-event, contact) sans dossier de captures.

| Page | Dossier | Erreurs console | Requêtes en échec | Axe (serious) | CLS desk / mob | LCP desk / mob (ms, élément) | Débordement X desk / mob | Cibles trop petites | Clavier (focus invisible / bloqué) | Hover réagit |
|---|---|---|---|---|---|---|---|---|---|---|
| / (home) `/loco-lunch/legacy/` | home | 0 | 0 | 0 | 0.012 / 0.019 | 484 (img) / 820 (img) | non / non | aucune | aucun / non | oui (CTA) |
| `/loco/` | loco-lunch-item | 0 | 0 | 0 | 0 / 0 | 440 (img) / 812 (img) | non / non | aucune | aucun / non | oui (CTA) |
| 404 | 404 | 0 | 0 | 1 (color-contrast : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4.36:1 pour 4.5:1 requis) | 0 / 0 | 48 (p) / 240 (p) | non / non | « la page d'accueil » 128x20 (desk et mob) | aucun / non | non |

Autres relevés :
- Home : titre `Loco, lunch, sandwichs et salades à Namur`, H1 « Le lunch un peu fou, à emporter. », FPS scroll 60 (desk) / 61 (mob), pire frame 17 ms, mouvement réduit : 0 texte caché, pas de mouvement. Pas de curseur suiveur, pas d'animation au repos.
- Loco : H1 « Loco, ça veut dire « fou » ». FPS 61 / 60.
- 404 : H1 « Page introuvable », focus clavier sort de la page (`body: focus left the page`) après le lien d'accueil et « Réalisé par ».
- Mobile : throttled = true sur les trois pages.

## Audit (audit.mjs, 5 pages)

Sortie : `1 FAIL, 25 WARN`, débordement et poids : page la plus lourde `/loco-lunch/legacy/` ~519 KB.

FAIL (1) :
- `/loco-lunch/legacy/la-carte/` : `<h3>` texte dupliqué (« T’chin T’chin ») : déplacer les copies décoratives hors du titre.

WARN : 25.
- 20 × `ttf/otf font shipped` (use woff2) : 4 polices par page sur les 5 pages crawlées (/, loco/, la-carte/, business-lunch-event/, contact/).
- 2 × `sentence repeated` : « 11 h 00 à 14 h 00 » (/ : 5 fois ; contact/ : 5 fois) ; « Rue de Bruxelles 80 5000 Namur » (contact/ : 2 fois).
- 2 × site : no robots.txt, no sitemap (sitemap-index.xml existe pourtant dans dist/ : signalé tel quel par l'audit).

Note : le sitemap est produit par le build (`sitemap-index.xml`) ; l'audit ne l'a pas trouvé à l'emplacement attendu.

## Points relevés hors seuils

- Axe 404 : contraste insuffisant sur le pied de page (`.kyw-footer__note`, `span`) : 2 nœuds, sévérité serious.
- Cible tactile 128x20 sur la 404 (lien « la page d'accueil »), desk et mobile.

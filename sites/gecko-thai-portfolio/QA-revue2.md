# QA revue 2 — gecko-thai, variante portfolio (faits, sans analyse de design)

Build : `sites/gecko-thai-portfolio` → `dist/gecko-thai/portfolio/` (exit 0, 6 pages Astro).
Serveur de test : `dist` sur 127.0.0.1:4501 (arrêté après les mesures).
Captures : `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue2/` (résumé : `.../summary.json`).

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /gecko-thai/portfolio/ | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue2/home/planche.png` |
| La carte (item) | /gecko-thai/portfolio/carte/ | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue2/gecko-thai-item/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue2/gecko-thai-item/planche.png` |
| 404 | (page inexistante) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue2/404/planche.png` |

Remarque : le crawl a retenu 5 pages (accueil, carte, à emporter, commander, maison, plus la 404 ajoutée par le shoot). Seules les 3 dossiers ci-dessus ont été produits par `shoot.mjs --crawl --nav`.
Note outil : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec les réglages par défaut (1920 × 5280 px, 19 images chacune).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contrastes à revoir (axe, needs review) | 45 | 6 | 0 |
| LCP desktop (ms) | 72 | 60 | 32 |
| LCP mobile, throttled (ms) | 1012 | 1008 | 220 |
| CLS desktop | 0,02 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop) | 0 | 0 | 1 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Texte caché réduit (hiddenText) | 0 | — | — |
| FPS défilement desktop (pire frame) | 60 (17 ms) | 60 (17 ms) | — |
| FPS défilement mobile (pire frame) | 60 (17 ms) | 60 (17 ms) | — |
| Mouvement réduit | non | — | — |
| Focus sans indicateur visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non |
| Lien d'évitement en premier | non | non | non |

Clavier, accueil : 12 arrêts (liens nav, « Commander », « 081 / 41 48 88 »). Clavier, carte : 12 arrêts (dont 3 coordonnées). Clavier, 404 : 2 arrêts puis sortie du document (« body: focus left the page »).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 7
  - `/gecko-thai/portfolio/` : phrase répétée 2× (tarifs « Namur Cornet / boîte … »), idem pour « Grez-Doiceau végétarien 14,50 € … ».
  - `/gecko-thai/portfolio/carte/` : phrase répétée 3× (« Namur végétarien 9,50 € … », « Grez-Doiceau végétarien 10 € … »), et « Prix : voir sur place piquant » répétée 2×.
  - site : pas de `robots.txt`, pas de `sitemap`.
- Pages crawlées par l'audit : 5. Page la plus lourde : `/gecko-thai/portfolio/`, ~691 Ko.

## Échecs de capture rencontrés (corrigés)

- Une première tentative de capture a échoué en `ERR_CONNECTION_REFUSED` : le serveur n'était pas démarré (l'appel de démarrage avait été refusé par le hook de sobriété). Le serveur a été relancé puis les captures et l'audit ont été refaits ; les chiffres ci-dessus viennent de ce second passage.

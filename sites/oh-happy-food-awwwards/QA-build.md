# QA build : oh-happy-food / awwwards (faits)

Build : `scripts/build-site.mjs sites/oh-happy-food-awwwards` exit 0, sortie `dist/oh-happy-food/awwwards/`, 5 pages construites en 1,59 s, `sitemap-index.xml` créé.
Serveur local : `serve.mjs dist --port 4502`, arrêté après usage.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/oh-happy-food/awwwards/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-build/home/planche.png` |
| Ateliers `/oh-happy-food/awwwards/ateliers/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-build/oh-happy-food-item/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-build/oh-happy-food-item/planche.png` |
| Page 404 (sonde du crawler, URL inexistante) | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-build/404/planche.png` |

Rapports : `<dossier>/report.json` ; récapitulatif : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-build/summary.json`.

## Chiffres par page

| Mesure | Accueil | Ateliers | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 492 ms | 424 ms | 28 ms |
| LCP mobile (ralenti) | 3040 ms | 2524 ms | 224 ms |
| CLS desktop | 0,003 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles < seuil (desktop) | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | **oui** (`stuck: true`) | non |
| Survol sans changement | 0 | 1 | 2 (sur 2 liens) |
| Survol : changement couleur seule | 1 | 1 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Mouvement au repos (desktop) | oui (idle) | non | non |
| Réduction de mouvement : texte caché / mouvement | 0 / non | 0 / non | - |

Détail clavier, Ateliers : les 3 derniers arrêts sont « Demander une date » (trois fois), le focus reste bloqué.
Détail clavier, accueil : 12 arrêts, sans focus invisible.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 3 WARN**. 4 pages crawlées (dont la sonde 404), poids le plus lourd : accueil ~1201 KB.
- WARN 1 : `/oh-happy-food/awwwards/ateliers/` : phrase répétée 2 fois, « Enfants de 6 à 12 ans ».
- WARN 2 : site : pas de `robots.txt`.
- WARN 3 : site : pas de sitemap (le build a pourtant créé `sitemap-index.xml`, à vérifier côté audit).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/oh-happy-food-awwwards-build-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/oh-happy-food-awwwards-build-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/oh-happy-food-awwwards-build-audit.log`

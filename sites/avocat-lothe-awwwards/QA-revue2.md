# QA revue 2 : avocat-lothe, variante awwwards

Build : `dist/avocat-lothe/awwwards/` (exit 0, 7 pages construites). Serveur local port 4502, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-lothe/awwwards/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-revue2/home/planche.png` |
| Matières `/avocat-lothe/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-revue2/avocat-lothe-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-revue2/avocat-lothe-item/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-revue2/404/planche.png` |

Le crawl a trouvé 6 pages ; 3 seulement ont été capturées (accueil, matières, 404) selon la sortie de `shoot.mjs`.

## Chiffres (report.json)

| Indicateur | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, sérieux) |
| Contraste à vérifier (axe) | 5 | 8 | 0 |
| LCP desktop | 56 ms | 52 ms | 32 ms |
| LCP mobile | 1808 ms (`p.hero__who`) | 836 ms (`p.lead`) | 228 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop | 1 (« Rue Fernand Danhaive 6 », 401x20) | 0 | 1 (« la page d'accueil », 128x20) |
| Cibles tactiles petites mobile | 0 | 0 | 1 (« la page d'accueil », 128x20) |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement visible | 1 (« Mettre en pause ») | — | 2 (liens du pied) |

Notes clavier : sur l'accueil et sur Matières, la première cible Tab est « Aller au contenu » mais le rapport indique `skipLinkFirst: false`. Sur la 404, le focus quitte la page après « Réalisé par ».

Mouvement réduit (404) : `hiddenText`, `moving` signalés.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 3
- Poids de la page la plus lourde (`/avocat-lothe/awwwards/`) : ~381 Ko ; HTML 5, JS 61 (gz), CSS 4 (gz), polices 79, images 233.
- Crawl : 6 pages ; 3 non capturées.

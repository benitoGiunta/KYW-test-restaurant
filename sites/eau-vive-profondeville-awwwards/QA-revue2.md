# QA revue 2 — eau-vive-profondeville / awwwards

Build : `pnpm build:site` via `scripts/build-site.mjs`, sortie `dist/eau-vive-profondeville/awwwards/`, exit 0 (5 pages construites).
Serveur : `serve.mjs dist --port 4502`, arrêté après usage.
Captures : `shoot.mjs --crawl --nav`, dossier `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue2/`. Les planches ont été produites avec `planche.py` sans options (`--colonnes` et `--largeur` ont été lus comme des fichiers et ignorés ; planches en 1920 px de large, 19 images chacune).

## Pages capturées

Seules 3 pages ont été capturées (la capture n'a pas suivi le lien « histoire », que l'audit a pourtant vu).

| Page | Dossier des captures | Planche |
|---|---|---|
| home (`/eau-vive-profondeville/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue2/home/planche.png` |
| carte (`…/carte/`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue2/eau-vive-profondeville-item/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue2/eau-vive-profondeville-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue2/404/planche.png` |

## Chiffres (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious ; 24 contrastNeedsReview) | 0 (0 serious ; 17 contrastNeedsReview) | 1 (`color-contrast`, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0.001 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 72 / 1244 | 36 / 884 | 44 / 220 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Mouvement réduit : texte caché / animé | 0 / non | 0 / non | 0 / non |

## Audit (audit.mjs, `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue2/` non concerné, journal .logs/eau-vive-profondeville-awwwards-revue2-audit.log)

- 0 FAIL, 2 WARN :
  - WARN site : pas de robots.txt
  - WARN site : pas de sitemap
- Poids de la page la plus lourde (histoire) : ~1170 Ko (HTML 5, JS 61 gz, CSS 6 gz, polices 79, images 1019).

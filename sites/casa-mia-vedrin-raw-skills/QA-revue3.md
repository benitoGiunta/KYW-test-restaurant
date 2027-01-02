# QA revue 3 : casa-mia-vedrin / raw-skills

Faits extraits des report.json et du journal d'audit. Aucune analyse de design.

Build : `scripts/build-site.mjs sites/casa-mia-vedrin-raw-skills` exit 0 (5 pages construites).
Serveur de test : `dist` sur le port 4504, arrêté après capture.

## Captures et planches

| Page capturée | Dossier de captures | Planche |
|---|---|---|
| / (home) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue3/home/planche.png` |
| /carte/ (dossier casa-mia-vedrin-item) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue3/casa-mia-vedrin-item/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue3/casa-mia-vedrin-item/planche.png` |
| page 404 (URL inexistante, crawl) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue3/404/planche.png` |

Résumé de capture : `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-revue3/summary.json` (3 pages).
Le crawl a capturé 3 pages ; l'audit a listé 4 URL de page (/, /carte/, /maison/, /infos/) plus le site.

## Chiffres par page (report.json)

| Indicateur | home | carte (casa-mia-vedrin-item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 132 (h1#titre-accueil.affiche) | 72 | 44 |
| LCP mobile (ms) | 1036 (img.photo) | 1032 | 216 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Violations axe | 0 | 0 | 1 (color-contrast, impact serious, 2 nœuds) |
| Contraste à vérifier (axe) | 22 | 28 | 0 |
| Clavier : focus bloqué / focus invisible / focus sans rendu visible | non / 0 / 0 | non / 0 / 0 | non / 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Mouvement en réduit-motion | 0 | 0 | 0 |
| Texte caché en réduit-motion | 0 | 0 | 0 |

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**.

- WARN `/casa-mia-vedrin/raw-skills/` : 3 tirets em/en dans le texte visible
- WARN `/casa-mia-vedrin/raw-skills/carte/` : 2 tirets em/en dans le texte visible
- WARN `/casa-mia-vedrin/raw-skills/maison/` : 2 tirets em/en dans le texte visible
- WARN `/casa-mia-vedrin/raw-skills/infos/` : 12 tirets em/en dans le texte visible
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Journal complet : `/home/user/KYW-test-restaurant/.logs/casa-mia-vedrin-raw-skills-revue3-audit.log`.

# QA build : toque-chez-vous / awwwards (passe build, phase test)

Statut : **incomplet**. Build OK, capture interrompue.

## Build
- `scripts/build-site.mjs sites/toque-chez-vous-awwwards` : exit 0, 5 pages construites, sortie `dist/toque-chez-vous/awwwards/`.

## Captures
- Dossier : `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-awwwards-build/`
- `home/` : 40 fichiers, `report.json` présent, `shootFailed` null, 0 erreur console et 0 requête en échec d'après le champ lu (noms de champs non vérifiés).
- `toque-chez-vous-item/` (page carte) : 8 fichiers, capture interrompue (`mouse.wheel: Target page, context or browser has been closed`).
- `404/` : vide, `browser.newContext: Target page, context or browser has been closed`.
- `summary.json` : resté à l'exécution précédente (12:23), en échec de connexion (serveur non lancé).
- Planches (`scripts/planche.py`) : non produites.

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)
- 4 pages crawlées, 0 FAIL, 2 WARN (`no robots.txt`, `no sitemap`).
- Page la plus lourde : `/toque-chez-vous/awwwards/`, ~1242 KB ; HTML 5, JS 60 (gz), CSS 6 (gz), polices 146, images 1025.

## Reste à faire
- Relancer la capture (serveur sur le port 4502 à relancer, puis `shoot.mjs --crawl --nav`) sans interruption.
- Produire les planches, puis extraire les chiffres (console, requêtes, axe, CLS, LCP, débordement, clavier) des `report.json` complets.

## Pièges
- Un `curl` nu est refusé par le hook de sobriété : passer par `scripts/q.sh`.
- Le serveur lancé dans la même commande que le `curl` refusé n'a jamais démarré.
- La capture tourne plus de 5 minutes et s'est arrêtée sur la page carte.

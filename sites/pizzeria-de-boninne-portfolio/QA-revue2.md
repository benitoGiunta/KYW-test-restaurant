# QA revue2 — pizzeria-de-boninne / portfolio (phase test, rôle captures)

Statut : INCOMPLET. Le build et l'audit sont faits, les captures par page ne sont pas terminées.

## Build
- `scripts/q.sh pizzeria-de-boninne-portfolio-revue2-build` : exit 0, 7 pages (404, carte, emporter, histoire, index, reservation, terrasse). Journal : `.logs/pizzeria-de-boninne-portfolio-revue2-build.log`.

## Captures
- Dossier : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-portfolio-revue2/`
- Première tentative : interrompue (kill manuel de mon fait), résultats non exploitables.
- Seconde tentative (`shoot.mjs --crawl --nav`) : lancée, toujours en cours à l'arrêt de l'agent. Dossier `home/` partiel (7 PNG desktop d-00 à d-06 visibles). Aucune planche produite, aucun `report.json` complet.
- Pages à couvrir : home, carte, emporter, histoire, reservation, terrasse (6 pages crawlées), 404.

## Audit (`audit.mjs`, lancé sur la page d'accueil)
- Log : `.logs/pizzeria-de-boninne-portfolio-revue2-audit.log`
- Résultat : 0 FAIL, 10 WARN.
- Poids de la page d'accueil : ~311 KB ; HTML 7, JS 20 (gz), CSS 7 (gz), polices 69, images 209.
- Les chiffres détaillés (CLS, LCP, axe, console, clavier) ne sont pas extraits : les report.json manquent.

## Planches
- Aucune planche produite (`scripts/planche.py` non lancé : captures incomplètes).

## Serveur
- Serveur 4501 arrêté après l'audit.

## À faire
- Relancer la capture complète : `scripts/q.sh pizzeria-de-boninne-portfolio-revue2-shoot node .claude/skills/awwwards/scripts/shoot.mjs http://127.0.0.1:4501/pizzeria-de-boninne/portfolio/ --crawl --nav --out .shots-pizzeria-de-boninne-portfolio-revue2` (serveur à relancer sur le port 4501), puis les planches, puis extraire les chiffres des report.json.

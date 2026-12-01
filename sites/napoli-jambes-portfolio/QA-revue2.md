# QA revue 2 — napoli-jambes / portfolio (faits)

Build : `scripts/q.sh napoli-jambes-portfolio-revue2-build` → exit 0 (5 pages générées, dont 404).
Serveur : port 4501 déjà occupé (processus d'une autre session) ; captures et audit faits sur **port 4502** (`serve.mjs dist --port 4502`), arrêté ensuite.
Captures : `scripts/q.sh napoli-jambes-portfolio-revue2-shoot` → exit 0, 3 pages (home, carte, 404). Journal : `.logs/napoli-jambes-portfolio-revue2-shoot.log`.
Audit : `scripts/q.sh napoli-jambes-portfolio-revue2-audit` → exit 0, 4 pages crawlées ; résultat **0 FAIL, 40 WARN**. Journal : `.logs/napoli-jambes-portfolio-revue2-audit.log`.

## Pages

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /napoli-jambes/portfolio/ | `.shots-napoli-jambes-portfolio-revue2/home/` | `.shots-napoli-jambes-portfolio-revue2/home/planche.png` |
| Carte | /napoli-jambes/portfolio/carte/ | `.shots-napoli-jambes-portfolio-revue2/napoli-jambes-item/` | `.shots-napoli-jambes-portfolio-revue2/napoli-jambes-item/planche.png` |
| 404 | URL inexistante (`__shoot-missing-page`) | `.shots-napoli-jambes-portfolio-revue2/404/` | `.shots-napoli-jambes-portfolio-revue2/404/planche.png` |

Non capturées : la-maison et commander (listées par le build, absentes du crawl de capture ; l'audit en crawle 4 pages au total, la 4e n'est pas identifiée dans le journal).

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 41 contrastes à revoir) | 0 (serious 0 ; 14 contrastes à revoir) | 1 (serious 1 : `color-contrast`, 2 nœuds) |
| CLS desktop | 0.003 | 0.001 | 0 |
| CLS mobile | 0.001 | 0 | 0 |
| LCP desktop | 76 ms (`span.loader__name`) | 72 ms | 44 ms |
| LCP mobile (throttlé) | 1044 ms (`p.hero__baseline`) | 1020 ms | 216 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments WebGL cachés | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |

Notes du rapport : FPS desktop mesurés en headless sur GPU logiciel (plancher, pas mesure réelle) ; mobile à 4x CPU slowdown, slow 4G.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 40 (exemples : titre de l'accueil de 80 caractères, limite 70 ; phrase répétée 2x « Midi en semaine, soir tous les jours »)
- Poids de la page la plus lourde : ~549 KB (HTML 7, JS 62 gz, CSS 7 gz, polices 88, images 386 — unité : KB selon l'audit)

## Fichiers

Aucun fichier source modifié, aucun commit. Serveur 4502 arrêté. Le processus de port 4501 (autre session) n'a pas été touché.

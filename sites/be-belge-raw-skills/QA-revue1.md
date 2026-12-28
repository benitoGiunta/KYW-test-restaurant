# QA revue 1 : be-belge / raw-skills (captures, audit)

Faits seulement, extraits des `report.json` et de l'audit. Serveur local `dist/` sur le port 4504 (arrêté après usage). Build : `sites/be-belge-raw-skills` → `dist/be-belge/raw-skills/`, exit 0.

## Dossiers de captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/be-belge/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue1/home/planche.png` |
| Carte | `/be-belge/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue1/be-belge-item/` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue1/be-belge-item/planche.png` |
| Page inexistante (sonde du script) | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue1/404/planche.png` |

Résumé de capture : `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue1/summary.json`. Le script de capture indique 3 pages capturées, alors que l'audit a parcouru 4 pages (voir plus bas).

## Chiffres par page

| Mesure | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations | 0 (serious 0) | 0 (serious 0) | 1 (serious 1, `color-contrast`, 2 nœuds) |
| Axe, contraste à vérifier | 21 | 47 | 0 |
| LCP desktop | 88 ms | 108 ms | 40 ms |
| LCP mobile (4G lent, throttled) | 1012 ms | 928 ms | 208 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | non relevé |
| Cibles tactiles trop petites desktop / mobile | 0 / 1 | 0 / 1 | 1 / 1 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 61 | 61 / 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / absent / piège | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol : cibles testées (réaction) | 7 (couleur 2, déplacement 5) | 7 (couleur 1, déplacement 6) | 2 (aucune réaction) |
| Mouvement réduit : texte masqué / mouvement | 1 / non | 0 / non | 0 / non |
| Mouvement inactif (idle motion) | non | non | non |

Notes :
- Cible tactile trop petite sur mobile, accueil et carte : `Be Belge… et d'ailleurs, 160x20` (logo).
- Cible tactile trop petite sur la sonde 404 : 1 desktop, 1 mobile (non détaillée).
- Le script signale que le FPS desktop tourne en rendu logiciel headless : valeur plancher, pas une mesure matérielle. Les chiffres mobile sont à 4x de ralentissement CPU.
- Test « mouvement réduit » sur l'accueil : `hiddenText` = 1 (un texte masqué est recensé), aucun mouvement actif.

## Audit (`audit.mjs`, racine `http://127.0.0.1:4504/be-belge/raw-skills/`)

- Résultat : **0 FAIL, 3 WARN**.
- WARN 1 : `/be-belge/raw-skills/infos/` : 7 tirets em/en dans le texte visible.
- WARN 2 : site : pas de `robots.txt`.
- WARN 3 : site : pas de sitemap.
- Pages parcourues : 4. Page la plus lourde : `/be-belge/raw-skills/maison/`, environ 788 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 32, images 746).
- Les pages `/infos/` et `/maison/` sont parcourues par l'audit mais n'ont pas de dossier de captures dans cette passe.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/be-belge-raw-skills-revue1-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/be-belge-raw-skills-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/be-belge-raw-skills-revue1-audit.log`

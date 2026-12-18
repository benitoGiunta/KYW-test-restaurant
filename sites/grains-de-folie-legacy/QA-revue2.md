# QA revue 2 : grains-de-folie-legacy (faits)

Build : `dist/grains-de-folie/legacy/`, 8 pages construites, exit 0.
Serveur local : `dist` sur 127.0.0.1:4503, arrêté après les captures.
Crawl audit : 7 pages (`formules` la plus lourde, ~889 KB).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/grains-de-folie/legacy/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-legacy-revue2/home/planche.png` |
| `/a-propos/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-legacy-revue2/grains-de-folie-item/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-legacy-revue2/grains-de-folie-item/planche.png` |
| 404 (page absente volontaire du shoot) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-legacy-revue2/404/planche.png` |

Note : `planche.py` ignore les options `--colonnes` et `--largeur` (traitées comme des fichiers, « ignoré 4 », « ignoré 480 »). Les planches sont produites en 1920 x 5280 avec 19 images chacune.

## Chiffres par page

| Mesure | Accueil | À propos | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier (axe) | 13 | 13 | 0 |
| LCP desktop | 660 ms (`span.fit`) | 640 ms (`span.fit`) | 32 ms (`p`) |
| CLS desktop | 0,002 | 0,002 | 0 |
| LCP mobile | 1324 ms (`span.fit`) | 1332 ms (`span.fit`) | 200 ms (`p`) |
| CLS mobile | 0,006 | 0,018 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 2 / 1 | 2 / 1 | 1 / 1 |
| Éléments cachés (WebGL) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |

Cibles tactiles trop petites relevées :
- Accueil desktop : `+32 490 11 25 52` (102 x 22 px), `info@grains-de-folie.be` (143 x 22 px). Mobile : une cible (intitulé non extrait du report).
- 404 desktop et mobile : une cible chacune.

Clavier, accueil : la première cible tabulée est le lien « Aller au contenu ». La séquence couvre la navigation, les deux « DEMANDER UN DEVIS », les liens de formules et de salles. Le focus ne sort pas de la page.
Clavier, 404 : le focus passe sur « la page d'accueil » puis « Réalisé par », puis sort de la page (`body: focus left the page`). Ce cas ne concerne que la page absente.

Éléments hors page relevés par `offenders` : aucun sur les trois pages, desktop et mobile.

## Audit (`audit.mjs`, 7 pages crawlées)

- FAIL : 0
- WARN : 46 (47 lignes WARN dans le journal, dont 1 ligne de résumé)

Journaux : `/home/user/KYW-test-restaurant/.logs/grains-de-folie-legacy-revue2-audit.log`, `/home/user/KYW-test-restaurant/.logs/grains-de-folie-legacy-revue2-shoot.log`.

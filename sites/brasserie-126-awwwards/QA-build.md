# QA build : brasserie-126 / awwwards (phase test, passe build)

Build : `scripts/build-site.mjs sites/brasserie-126-awwwards` exit 0 (5 pages, 1,26 s). Serveur local : `serve.mjs dist --port 4502`, arrêté ensuite.
Journaux : `.logs/brasserie-126-awwwards-build-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-126/awwwards/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-build/home/planche.png` |
| Carte `/brasserie-126/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-build/brasserie-126-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-build/brasserie-126-item/planche.png` |
| 404 (page inconnue) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-build/404/planche.png` |

Note : `shoot.mjs --crawl --nav` n'a pas trouvé les pages Histoire, Réservation et la page 404 du crawl ; seules trois pages sont capturées (accueil, carte, 404). Les flags `--colonnes`/`--largeur` de `planche.py` ne sont pas pris en compte (les valeurs sont lues comme des images et ignorées) : planches faites aux valeurs par défaut, 3 colonnes de 640 px, 1920 px de large, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (serious : `label-content-name-mismatch`, 1 nœud) | 1 (serious : `label-content-name-mismatch`, 1 nœud) | 1 (serious : `color-contrast`, 2 nœuds) |
| Contrastes à revoir (axe) | 12 | 30 | 0 |
| LCP desktop | 152 ms (`div`) | 80 ms (`p.avis-carte`) | 44 ms (`p`) |
| LCP mobile (throttled) | 2492 ms (`p.hero__faits`) | 2008 ms (`img`) | 208 ms (`p`) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,007 | 0 | 0 |
| FPS scroll desktop (headless) | 60 (pire trame 17 ms) | 60 (17 ms) | 61 (17 ms) |
| FPS scroll mobile | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil` 128×20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte masqué / animation en cours | 0 / non | 0 / non | 0 / non |

Détail des arrêts clavier, accueil : 12 arrêts (lien « Aller au contenu », navigation, réservation, téléphone, adresse e-mail, itinéraire). Carte : 12 arrêts, dont Facebook, puis « focus left the page ». 404 : 3 arrêts, dont « la page d'accueil », puis sortie de la page.

## Audit (`audit.mjs`)

- 0 FAIL, 3 WARN.
- WARN `/brasserie-126/awwwards/reservation/` : phrase répétée 2 fois, « Appeler le +32 478 60 75 05 ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. Le build a pourtant écrit `sitemap-index.xml` dans `sites/brasserie-126-awwwards/dist` : à vérifier (chemin ou fichier servi).
- Audit : 4 pages crawlées ; page la plus lourde `/brasserie-126/awwwards/` ~200 Ko (HTML 4, JS 61 Ko gz, CSS 6 Ko gz, polices 80, images 49).

## Ce qui n'a pas été fait

- Aucune modification de fichier source, aucun commit.
- Les pages Histoire et Réservation n'ont pas été capturées par `shoot.mjs` (voir Note ci-dessus).
- Le dossier `.shots-brasserie-126-awwwards-build/` n'est pas commité (captures locales).

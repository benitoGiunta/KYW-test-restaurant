# QA revue 2 : diabolo-events, variante portfolio (faits)

Build : `scripts/q.sh diabolo-events-portfolio-revue2-build` : exit 0, 6 pages (404, carte, entreprises, index, la-piste, reservation).
Serveur local : `serve.mjs dist --port 4501`, arrêté après les mesures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/diabolo-events/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue2/home/planche.png` |
| Carte (`/diabolo-events/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue2/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue2/diabolo-events-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue2/404/planche.png` |

Chaque planche contient 19 images (d-*.png puis m-*.png), 1920 x 5280 px.
`scripts/planche.py` n'accepte pas `--colonnes` ni `--largeur` : ces options sont lues comme des fichiers et ignorées (« ignoré 4 », « ignoré 480 »). La planche a été produite avec les options par défaut.

Crawl de la capture : 3 pages (accueil, carte, 404). L'audit a crawlé 5 pages (dont la-piste et la page 404).

## Mesures par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations serious | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe : contrastNeedsReview | 48 | 6 | 0 |
| LCP mobile (ms) | 920 (`p.hero__baseline`) | 924 (`p.lead`) | 224 (`p`) |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 56 (`span.loader__name`) | 52 (`span.loader__name`) | 36 (`p`) |
| CLS desktop | 0.058 | 0.001 | 0 |
| Débordement horizontal mobile | non | non | non |
| Éléments hors écran mobile (offenders) | 0 | 0 | 0 |
| Petites cibles mobile | 0 | 0 | 1 |
| FPS scroll mobile / desktop | 60 / 60 | 60 / 60 | 60 / 60 |
| Pire frame desktop (ms) | 17 | 17 | 17 |
| Load mobile / desktop (ms) | 2022 / 101 | 1926 / 80 | 396 / 25 |
| Settled mobile (ms) | null | 5871 | 2322 |
| Réduit de mouvement : texte caché / mouvement | 0 / non | 0 / non | 0 / non |
| Survol : cibles (les 7 premières relevées sur l'accueil : 4 `pixels`, 3 `moves`) | au moins 7 (total non relevé) | non relevé | non relevé |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |

Clavier, accueil : 12 arrêts de tabulation, premier arrêt « Aller au contenu » (lien d'évitement). Carte : 12 arrêts, même lien d'évitement. 404 : 2 arrêts puis « focus left the page ».

Notes du rapport : FPS desktop mesuré sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à 4x de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. 5 pages crawlées. Page la plus lourde : `/diabolo-events/portfolio/la-piste/`, environ 555 Ko.

Les 7 WARN relevés (journal `.logs/diabolo-events-portfolio-revue2-audit.log`) sont de type « phrase répétée 2 fois » : « Du jeudi au dimanche dès 18 h, jusqu’au 7 février » apparaît sur les pages accueil, carte et la-piste (et sur les autres pages crawlées).

## Journaux

Tous dans `/home/user/KYW-test-restaurant/.logs/` : `diabolo-events-portfolio-revue2-build.log`, `-shoot.log`, `-audit.log`, `-planche-home.log`, `-planche-diabolo-events-item.log`, `-planche-404.log`.

Premier essai de capture annulé : le serveur n'était pas encore actif (ERR_CONNECTION_REFUSED). Les captures citées ici proviennent du second essai, après démarrage du serveur.

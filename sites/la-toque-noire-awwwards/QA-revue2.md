# QA revue 2 — la-toque-noire-awwwards

Build : `dist/la-toque-noire/awwwards/` (build-site.mjs, exit 0, 5 pages Astro).
Serveur local : `serve.mjs dist --port 4502` (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-revue2/`

Note : le premier essai d'audit a échoué parce que le serveur local s'était arrêté
(processus lié au shell). Le résultat ci-dessous vient du second essai, serveur relancé en détaché.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-la-toque-noire-awwwards-revue2/home/` | `.shots-la-toque-noire-awwwards-revue2/home/planche.png` |
| Carte `/carte/` | `.shots-la-toque-noire-awwwards-revue2/la-toque-noire-item/` | `.shots-la-toque-noire-awwwards-revue2/la-toque-noire-item/planche.png` |
| 404 | `.shots-la-toque-noire-awwwards-revue2/404/` | `.shots-la-toque-noire-awwwards-revue2/404/planche.png` |

Les planches font 1920 px de large, soit 4 colonnes de 480 px. Les options `--colonnes` et `--largeur` ont été
passées mais `planche.py` les a traitées comme des fichiers ignorés (message « ignoré 4 », « ignoré 480 »).
Le résultat reste lisible, mais l'option n'est pas prise en compte par ce script.

Les pages Histoire et Réservation ne sont pas dans le crawl de `shoot.mjs --crawl --nav` (3 pages captées).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Contrastes à vérifier (axe incomplete) | 9 | 16 | 0 |
| CLS bureau / mobile | 0,01 / 0 | 0,003 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 56 / 1056 | 48 / 1016 | 36 / 212 |
| Élément LCP | `span.hero__ligne` (bureau et mobile) | `h1.display` | n.d. |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < seuil bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Titre h1 | « La Toque Noire » | « La carte » | « Page introuvable » |
| Mouvement restant en réduit (reduced.moving) | non | non | non |
| Texte caché en réduit | 0 | 0 | 0 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué (stuck) | non | non | non |
| Survol sans changement (noHoverChange) / cible | 0 / 7 | 0 / 7 | 2 / 2 |
| Survol basé sur la couleur seule | 1 | 2 | 0 |
| Mouvement permanent au repos (idleMotion) | oui | n.d. | n.d. |

Arrêts clavier (home) : lien d'évitement « Aller au contenu », puis logo, Carte, Histoire, Réserver, Appeler, puis les liens de la carte.
Arrêts clavier (404) : « la page d'accueil », « Réalisé par », puis le focus sort de la page (`body: focus left the page`).

Violation axe sur la 404 : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, il faut 4,5:1), 2 nœuds.

## Audit (`audit.mjs`, 4 pages explorées depuis la racine)

- 0 FAIL, 2 WARN.
- WARN : `no robots.txt`.
- WARN : `no sitemap`.
- Page la plus lourde : `/carte/`, environ 157 Ko (HTML 5, JS 60 gz, CSS 6 gz, polices 75, images 11).
- Le sitemap est pourtant créé par le build (`sitemap-index.xml` dans `sites/la-toque-noire-awwwards/dist`),
  mais l'audit n'a pas trouvé de `sitemap` à la racine servie.

## Lignes FAIL

Aucune à l'audit. Une violation axe sérieuse sur la 404 (voir ci-dessus).

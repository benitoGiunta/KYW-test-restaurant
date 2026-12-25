# QA build : davreux-avocats · legacy

Faits seulement (build, captures, audit, contrôle métier). Serveur local port 4522, arrêté après capture.

## Build

- `scripts/q.sh davreux-avocats-legacy-build-build node scripts/build-site.mjs sites/davreux-avocats-legacy` : exit 0.
- 12 pages construites, sortie `dist/davreux-avocats/legacy/`, sitemap créé.

## Pages capturées (crawl + nav)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/davreux-avocats/legacy/` | `.shots-davreux-avocats-legacy-build/home/` | `.shots-davreux-avocats-legacy-build/home/planche.png` |
| `/avocats-namur/` | `.shots-davreux-avocats-legacy-build/davreux-avocats-item/` | `.shots-davreux-avocats-legacy-build/davreux-avocats-item/planche.png` |
| 404 du site `/404.html` (capture dédiée) | `.shots-davreux-avocats-legacy-build/404-site/` | `.shots-davreux-avocats-legacy-build/404-site/planche.png` |
| 404 racine (probe `__shoot-missing-page`, restaurants) | `.shots-davreux-avocats-legacy-build/404/` | `.shots-davreux-avocats-legacy-build/404/planche.png` (ignorée, hors site) |

Note : les planches ont été générées avec `--colonnes`/`--largeur` lus comme fichiers par `scripts/planche.py` (flags ignorés, valeurs par défaut 3 colonnes / 640 px ; la planche fait 1920 px de large).

## Métriques par page (report.json)

| Champ | Accueil | /avocats-namur/ | 404 site | 404 racine |
|---|---|---|---|---|
| Erreurs console | 0 | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 | 1 (serious : color-contrast, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop / mobile (ms) | 68 / 1420 | 56 / 828 | 48 / 792 | 40 / 228 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non | non / non |
| Petites cibles tactiles | 0 | 0 | 0 | 2 |
| GL caché / activé | aucun / off | aucun / n.d. | aucun / n.d. | n.d. |
| Clavier : focus bloqué (`stuck`) | **oui** | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non | non |
| Survol sans changement (`noHoverChange`) | 1 (h-06 « THALES Namur, accueil ») | 2 (h-04 « THALES Namur, accueil », h-06 « Avocats ») | 0 | n.d. |
| Survol masqué (`covered`) | 0 | 0 | 0 | n.d. |
| FPS défilement desktop / mobile | 60 / 61 | n.d. | n.d. | n.d. |
| Mouvement au repos (`idleMotion`) | non | non | n.d. | n.d. |

Le clavier bloqué sur l'accueil est le champ `keyboard.stuck` de `home/report.json` (valeur `true`) ; sa cause n'est pas identifiée ici.

## Audit (`scripts/q.sh davreux-avocats-legacy-build-audit`, exit 0)

- FAIL : 0.
- WARN : 26. Principaux types :
  - « no canonical link » sur toutes les pages listées (accueil, avocats-namur, matieres, vision, contact, fiches avocats) ;
  - « missing twitter:card » sur les mêmes pages ;
  - « 3 em/en dash(es) in visible text » sur `/matieres/`.

## Contrôle métier (`Q_TAIL=60 scripts/q.sh davreux-avocats-legacy-build-metier bash agents/avocat/v2/controle-metier.sh davreux-avocats legacy`, exit 0)

Sortie complète (6 lignes), sans ligne ALERTE, « à juger » ni « montant sur » :

- `== davreux-avocats/legacy : 11 pages`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/davreux-avocats/legacy/404.html`
- `§9 : Droit du bail de tous typesExpertise immobilière <p` (ligne tronquée telle quelle par le script ; contient du balisage HTML brut, à vérifier par l'agent suivant)

## Pages du site non capturées par le crawl

Le crawl n'a capturé que l'accueil et `/avocats-namur/`. À capturer par l'agent suivant :

- `/matieres/`
- `/vision/`
- `/contact/`
- `/informations-juridiques/`
- `/avocat/jean-francois-davreux/`
- `/avocat/frederic-loute/`
- `/avocat/francois-davreux/`
- `/avocat/sylvianne-leprince/`
- `/avocat/lionel-albert-baum/`

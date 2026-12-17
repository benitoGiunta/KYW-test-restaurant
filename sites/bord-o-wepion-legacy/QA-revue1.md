# QA revue 1 : bord-o-wepion, variante legacy

Faits seuls (build, captures, audit). Serveur local `dist/` sur le port 4503, arrêté après la passe.
Build : `sites/bord-o-wepion-legacy` → `dist/bord-o-wepion/legacy/`, exit 0, 5 pages construites.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bord-o-wepion/legacy/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue1/home/planche.png` |
| Carte `/bord-o-wepion/legacy/carte/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue1/bord-o-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue1/bord-o-wepion-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue1/404/planche.png` |

Non capturées : `/ecailler/` et `/reservation/` (crawlées par l'audit, pas par `shoot.mjs`, qui n'a shooté que 3 pages).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 104 | 88 | 40 |
| LCP mobile (ms) | 948 | 1200 | 216 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 2 / 0 | 3 / 1 | 1 / 1 |
| Violations axe | 0 | 0 | 1 (color-contrast, impact serious) |
| axe contrastNeedsReview | 6 | n.d. | n.d. |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : blocage (stuck) | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : sans changement | 2 | 0 | 2 |
| Survol : changement couleur seule | 4 | 3 | 0 |
| Survol : cibles couvertes | 0 | 0 | 0 |
| Mouvement réduit : animation active / texte caché | non / 0 | non / 0 | non / 0 |

Détail des cibles petites (desktop) : accueil : « 081 81 22 29 » 62x17, « brasserie@bord-o.be » 189x22 ; carte : « Mer » 20x44, « Voir l'affiche d'origine » 140x17, « brasserie@bord-o.be » 189x22 ; mobile carte : « Mer » 20x44.

Détail survol sans changement (accueil) : « Réserver une table », « Voir les plateaux et les prix » ; 404 : « la page d'accueil », « Réalisé par ».

Détail axe 404 : `color-contrast`, impact serious (nombre de nœuds non extrait).

## Audit (`audit.mjs`, 4 pages crawlées)

- Résultat : **0 FAIL, 30 WARN**. Poids de la page la plus lourde : ~482 KB ; 420 images, 51 polices.
- WARN répétés :
  - `/carte/` : phrase répétée 6x (horaires « 12 h 00 à 14 h 30 et 18 h 30 à 22 h 30 »).
  - `/ecailler/` : pas de lien canonique ; og:title, og:description, og:image, twitter:card absents ; phrase « 2 huîtres plates de Zélande 3/0 » répétée 3x ; horaires répétés 6x.
  - `/reservation/` : pas de lien canonique ; og:title, og:description, og:image, twitter:card absents ; horaires répétés 6x.
  - Site : pas de robots.txt ; pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`).

## Piège d'outillage constaté

- `scripts/planche.py` lit ses options avec `opts=dict(zip(...))` et filtre seulement `--` au début : les valeurs `4` et `480` sont prises pour des images (« ignoré »). Les planches sont sorties malgré tout en 1920 px de large, 4 colonnes, 19 images par dossier.
- `shoot.mjs --crawl` a mis environ 6 min pour 3 pages (dépassement du délai de 120 s de l'outil, passé en arrière-plan).
- La règle de l'enveloppe a refusé une commande `curl -s -o` lancée hors `q.sh` (hook de sobriété).

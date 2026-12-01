# QA build : o-poke, variante portfolio

Passe : build · Phase : test · Rôle : captures (faits uniquement)

Serveur local : `dist/` servi sur `http://127.0.0.1:4501/o-poke/portfolio/` (arrêté après la passe).

## Build

- `scripts/build-site.mjs sites/o-poke-portfolio` : exit 0, sortie `dist/o-poke/portfolio/`, 5 pages (404, carte, commander, contact, index), sitemap-index créé.
- Journal : `.logs/o-poke-portfolio-build-build.log`.

## Captures et planches

| Page (URL) | Dossier de captures | Planche |
|---|---|---|
| `/o-poke/portfolio/` (accueil) | `.shots-o-poke-portfolio-build/home/` | `.shots-o-poke-portfolio-build/home/planche.png` |
| `/o-poke/portfolio/carte/` | `.shots-o-poke-portfolio-build/o-poke-item/` | `.shots-o-poke-portfolio-build/o-poke-item/planche.png` |

- Le crawl a trouvé 4 pages (accueil, carte, commander, contact). Le shoot n'a produit que 2 dossiers (accueil, carte) ; le message de fin annonce « 3 pages shot ». `commander` et `contact` n'ont pas de dossier de captures.
- Planches : 19 vignettes chacune, largeur 1920 px, 5280 px de haut. Les options `--colonnes` et `--largeur` n'ont pas été prises en compte : `scripts/planche.py` parse mal ses options (`zip` décalé) et les a traitées comme des fichiers ; les valeurs par défaut (3 colonnes, 640 px) ont été utilisées.

## Chiffres par page

| Mesure | Accueil | Carte |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Axe : violations | 0 | 1 (`color-contrast`, impact serious, 4 nœuds) |
| Contraste : à vérifier (needs review) | 25 | 15 |
| LCP desktop | 68 ms (`p.hero__slogan`) | 76 ms (`h1`) |
| CLS desktop | 0,034 | 0 |
| LCP mobile | 1120 ms (`p.hero__slogan`) | 1076 ms (`p.lead`) |
| CLS mobile | 0,049 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non |
| Éléments cachés (desktop / mobile) | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 |
| Clavier : arrêts de focus | 12 | 12 |
| Clavier : focus bloqué / invisible / sans focus visible | non / 0 / 0 | non / 0 / 0 |
| Clavier : lien d'évitement en premier | non | non |
| Survol : pas de changement / couleur seule / couvert | 0 / 0 / 0 (8 cibles) | 0 / 1 (`h-02 a "O'Poké"`) / 1 (6 cibles) |
| Mouvement réduit : texte caché / mouvement | 0 / non | 0 / non |
| Largeur de page desktop / hauteur | — / 7394 px | — / 3724 px |
| Mobile : hauteur / débordement | 6512 px / non | 4490 px / non |

FPS desktop : rapporté 60 par le résumé, mais le rapport précise que le rendu headless est logiciel (mesure plancher). FPS mobile : 60 (résumé).

Le lien d'évitement n'est pas en premier (`skipLinkFirst: false`) sur les deux pages.

## Audit (`scripts/audit`)

- Résultat : **0 FAIL, 10 WARN**.
- WARN répétés (6) : phrases d'horaires répétées sur `/`, `/carte/`, `/commander/`, `/contact/` (« Horaires du jour Midi et soir… » 2x ; « 11:30 à 14:15, 17:30 à 21:15 » de 5x à 10x).
- WARN site (2) : pas de `robots.txt`, pas de `sitemap` détecté (le build a pourtant créé `sitemap-index.xml`).
- Poids de la page la plus lourde (`/`) : ~343 Ko ; HTML 6, JS 74 (gz), CSS 7 (gz), polices 69, images 187.
- Journal : `.logs/o-poke-portfolio-build-audit.log`.

## Fichiers

- Captures : `.shots-o-poke-portfolio-build/` (`home/`, `o-poke-item/`, `summary.json`).
- Rapports bruts : `.shots-o-poke-portfolio-build/home/report.json`, `.shots-o-poke-portfolio-build/o-poke-item/report.json`.
- Aucun fichier source modifié, aucun commit.

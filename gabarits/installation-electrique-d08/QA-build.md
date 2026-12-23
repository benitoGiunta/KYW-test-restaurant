# QA build : installation-electrique-d08

Faits uniquement. Aucune source modifiée.

## Build

- Commande : `scripts/q.sh installation-electrique-d08-build-build node scripts/build-site.mjs gabarits/installation-electrique-d08`
- Résultat : exit 0, 14 pages construites en 3,09 s. Sortie `dist/gabarits/installation-electrique-d08/`.
- Journal : `.logs/installation-electrique-d08-build-build.log`

## Serveur local

- `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4514`, PID 21832, journal `.logs/serve-installation-electrique-d08.log`.
- Réponse HTTP 200 sur `http://127.0.0.1:4514/gabarits/installation-electrique-d08/`.
- Arrêté ensuite (`kill 21832`).

## Captures et planches

Le shoot (`--crawl --nav`) a produit 3 dossiers de pages, pas 13 : `home`, `gabarits-item` (URL `/eclairage/`), `404` (URL de sonde `__shoot-missing-page-…`).

| Dossier | Captures | Planche |
|---|---|---|
| `.shots-installation-electrique-d08-build/home/` | `d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*` | `.shots-installation-electrique-d08-build/home/planche.png` |
| `.shots-installation-electrique-d08-build/gabarits-item/` | idem | `.shots-installation-electrique-d08-build/gabarits-item/planche.png` |
| `.shots-installation-electrique-d08-build/404/` | idem | `.shots-installation-electrique-d08-build/404/planche.png` |

- Journal shoot : `.logs/installation-electrique-d08-build-shoot.log`.
- Planches : 1920 × 5280 px, 19 images chacune. `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») : ces options ne sont pas reconnues par le script.

## Rapports `report.json` (chiffres)

| Métrique | home | gabarits-item (/eclairage/) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 176 | 120 | 80 |
| LCP mobile (ms) | 1140 | 1128 | 268 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments GL cachés | 0 | 0 | 0 |
| FPS scroll mobile | 49 | 60 | 61 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` ×2 : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrastes à vérifier (axe) | 45 | 19 | 0 |
| Focus clavier : arrêt bloqué / focus invisible | non / 0 | non / 0 | non / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 1 | 2 |
| Survol couleur seule | 0 | 0 | 0 |
| Éléments survolés couverts | 1 | 0 | 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Mouvement réduit actif | non | non | non |

Notes : les chiffres FPS sont ceux du rendu logiciel headless (desktop). Les chiffres mobiles sont à 4× de ralentissement CPU.

## Audit (`scripts/audit.mjs`)

- Résultat final : **0 FAIL, 18 WARN**. 13 pages crawlées ; page la plus lourde : `/realisations/` (~2455 KB ; HTML 4, JS 6 gz, CSS 6 gz, polices 57, images 2382).
- Journal : `.logs/installation-electrique-d08-build-audit.log` (la sortie affichée ne contenait que la fin ; 16 WARN sont visibles, 2 autres sont dans le journal).
- WARN visibles :
  - `/cablage-wifi/` : tiret cadratin/demi-cadratin dans le texte visible (1) ; phrase répétée 2× « Câblage RJ45, fibre, baies de brassage et bornes Wi-Fi. » (1).
  - `/videosurveillance/` : meta description de 49 caractères (cible 50-160) ; tiret (1).
  - `/maintenance/`, `/realisations/`, `/devis/`, `/services/`, `/garanties/`, `/zone/`, `/faq/` : 1 tiret chacun.
  - `/contact/` : 3 tirets.
  - `/conformite-rgie/` : meta description de 44 caractères ; 1 tiret.
  - site : pas de `robots.txt` ; pas de sitemap.

## Pages non captées par le shoot

Les 13 pages crawlées par l'audit ne sont pas toutes dans les captures : seules 3 dossiers ont été produits par le shoot.

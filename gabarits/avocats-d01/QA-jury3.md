# QA jury 3 — gabarits/avocats-d01

## Build
- Commande : `scripts/build-site.mjs gabarits/avocats-d01` (via q.sh, journal `.logs/avocats-d01-jury3-build.log`)
- Résultat : exit 0, 65 pages construites en 2,08 s, sortie `dist/gabarits/avocats-d01/`.
- build_ok : true

## Serveur local
- `serve.mjs dist --port 4500`, journal `.logs/serve-avocats-d01.log`, réponse HTTP 200 sur `/gabarits/avocats-d01/`.
- Processus arrêté après les captures (aucun processus `serve.mjs` restant).

## Captures et planches
Shoot : `shoot.mjs --crawl --nav`, 3 pages capturées dans `.shots-avocats-d01-jury3/`.

| Page | Dossier captures | Planche | report.json |
|---|---|---|---|
| Accueil `/gabarits/avocats-d01/` | `.shots-avocats-d01-jury3/home/` | `.shots-avocats-d01-jury3/home/planche.png` | `.shots-avocats-d01-jury3/home/report.json` |
| Matières `/gabarits/avocats-d01/matieres/` | `.shots-avocats-d01-jury3/gabarits-item/` (dossier nommé ainsi par le shoot) | `.shots-avocats-d01-jury3/gabarits-item/planche.png` | `.shots-avocats-d01-jury3/gabarits-item/report.json` |
| 404 `/__shoot-missing-page-…` | `.shots-avocats-d01-jury3/404/` | `.shots-avocats-d01-jury3/404/planche.png` | `.shots-avocats-d01-jury3/404/report.json` |

Note planches : les options `--colonnes 4 --largeur 480` ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont produites à 1920 px de large, 19 images chacune, sans ces réglages.

## Chiffres report.json

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 184 | 116 | 192 |
| LCP mobile (ms) | 1012 | 864 | 248 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (`hiddenText`, `glHidden`, `offenders`) | 0 | 0 | 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Violations axe | 0 | 0 | 1 règle : `color-contrast` ×2, sérieux (1) |
| Clavier : stops / focus invisible / piège | voir report | 0 / 0 / non | 2 stops (« la page d'accueil », « Réalisé par ») / 0 / non |
| Survol sans changement | 0 | 0 | 2 (h-01 « la page d'accueil », h-02 « Réalisé par ») |
| Mouvement réduit (`reduced.moving`) | — | — | false |

Détail axe (404) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1.

FPS : desktop 60 (rendu logiciel headless, à titre indicatif). Mobile 60 sur les trois pages.

Titres h1 relevés : Accueil « Votre question est peut-être déjà au classement. » ; Matières « 9 matières, une cote chacune » ; 404 « Page introuvable ».

## Audit (audit.mjs)
- 40 pages explorées depuis `http://127.0.0.1:4500/gabarits/avocats-d01/`.
- Page la plus lourde : `/gabarits/avocats-d01/`, environ 187 Ko ; html 12, JS 6 (gz), CSS 7 (gz), polices 79, images 83.
- Lignes FAIL : 0.
- WARN : 3
  1. `/gabarits/avocats-d01/` : la phrase « site du cabinet ↗ : réponse sur le site du cabinet (nouvel onglet) » est répétée 64 fois.
  2. site : pas de `robots.txt`.
  3. site : pas de `sitemap`.
- Bilan de l'audit : 0 FAIL, 3 WARN.

## Journaux
- `.logs/avocats-d01-jury3-build.log`
- `.logs/avocats-d01-jury3-shoot.log`
- `.logs/avocats-d01-jury3-audit.log`
- `.logs/planche-avocats-d01-home.log`, `.logs/planche-avocats-d01-gabarits-item.log`, `.logs/planche-avocats-d01-404.log`
- `.logs/serve-avocats-d01.log`

Aucune source modifiée.

# QA build : chez-rouge / legacy

Passe : build · Phase : test · Rôle : captures · Serveur : `dist/` sur http://127.0.0.1:4503 (arrêté après contrôle)

## Build

- `scripts/build-site.mjs sites/chez-rouge-legacy` : exit 0, 4 pages générées (`/404.html`, `/index.html`, `/menu/index.html`, `/presse/index.html`), sitemap créé. Journal : `.logs/chez-rouge-legacy-build-build.log`.

## Captures et planches

Le shoot a produit 3 dossiers (crawl + navigation) ; la page `/presse/` n'a pas de dossier de captures (elle apparaît dans l'audit mais pas dans le shoot).

| Page | Dossier captures | Planche |
|---|---|---|
| `/chez-rouge/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-build/home/planche.png` |
| `/chez-rouge/legacy/menu/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-build/chez-rouge-item/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-build/chez-rouge-item/planche.png` |
| URL inexistante (404) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-build/404/planche.png` |

Note : `planche.py` n'accepte pas `--colonnes` ni `--largeur` (ignorés comme fichiers) ; planches générées avec les options par défaut (1920 px de large, 19 images chacune).

## Chiffres (report.json)

| Indicateur | Accueil | Menu | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds) |
| Axe : contraste à vérifier | 3 | 2 | 0 |
| CLS desktop | 0 | 0.007 | 0 |
| CLS mobile (throttled) | 0.001 | 0.045 | 0 |
| LCP desktop (ms) | 792 (img) | 736 (h1#m-t) | 32 (p) |
| LCP mobile (ms) | 1268 (h1#h1) | 1160 (p.lead) | 228 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (mobile) | 1 (Kritzolina 59x13) | 1 (Kritzolina 59x13) | 1 (la page d'accueil 128x20) |
| Mouvement réduit | moving false | moving false | moving false |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | oui | non | non |
| Survol : éléments sans changement | 2 sur 2 sans réaction | (voir report) | 2 sur 2 sans réaction |
| FPS défilement desktop | 60 (pire trame 17 ms) | 60 (17 ms) | 60 (17 ms) |

Détail axe 404 : `.kyw-footer__note` et `span` en `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

Éléments de navigation clavier (accueil) : 12 arrêts, dont « Aller au contenu » en premier.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 27 WARN**.
- Répartition des WARN : 16 `ttf/otf font shipped` (4 polices par page, 4 pages listées), 3 `fonts 389 KB`, 1 `image 545 KB` (`/chez-rouge/legacy/photos/chaises-placeholder.webp`) sur l'accueil.
- Page la plus lourde : `/chez-rouge/legacy/`, ~1042 KB (html 4, JS 1 gz, CSS 5 gz, polices 389 KB, images 644 KB).
- Pages crawlées par l'audit : `/chez-rouge/legacy/`, `/menu/`, `/presse/`.

## Journaux

- `/home/user/KYW-test-restaurant/.logs/chez-rouge-legacy-build-build.log`
- `/home/user/KYW-test-restaurant/.logs/chez-rouge-legacy-build-shoot.log`
- `/home/user/KYW-test-restaurant/.logs/chez-rouge-legacy-build-audit.log`
- `/home/user/KYW-test-restaurant/.logs/serve-legacy.log`

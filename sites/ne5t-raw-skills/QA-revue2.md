# QA revue 2 — ne5t-raw-skills (faits)

Build : `scripts/q.sh ne5t-raw-skills-revue2-build` exit 0 (5 pages construites, `dist/ne5t/raw-skills/`).
Serveur local : `dist` sur 127.0.0.1:4504 (arrêté après les captures).
Captures : `.shots-ne5t-raw-skills-revue2/` (une sous-dossier par page). Journal shoot : `.logs/ne5t-raw-skills-revue2-shoot.log`.

## Pages capturées

Le crawl de `shoot.mjs --crawl --nav` a produit 3 dossiers (l'audit en a crawlé 4, voir plus bas).

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/ne5t/raw-skills/` | `.shots-ne5t-raw-skills-revue2/home/` | `.shots-ne5t-raw-skills-revue2/home/planche.png` |
| Carte `/ne5t/raw-skills/carte/` | `.shots-ne5t-raw-skills-revue2/ne5t-item/` | `.shots-ne5t-raw-skills-revue2/ne5t-item/planche.png` |
| 404 (page manquante) | `.shots-ne5t-raw-skills-revue2/404/` | `.shots-ne5t-raw-skills-revue2/404/planche.png` |

Remarque sur `scripts/planche.py` : les valeurs `4` et `480` passées à `--colonnes` et `--largeur` sont aussi lues comme fichiers images (« ignoré 4 », « ignoré 480 »). La planche est tout de même produite à 4 colonnes et 480 px (1920 px de large, 19 images).

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious) |
| Éléments axe « needs review » (contraste) | 9 | 12 | 0 |
| LCP desktop (ms) | 108 | 72 | 44 |
| LCP mobile (ms) | 1104 | 960 | 236 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (glHidden) desktop | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |

Détail des violations axe sur la 404 : `color-contrast`, 2 nœuds, `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1). Le pied de page est le composant partagé `packages/kyw-footer`.

Détail des cibles tactiles petites sur la 404 : 1 nœud, desktop et mobile (le nœud n'est pas détaillé dans le report).

Clavier, accueil et carte : 0 focus invisible, 0 focus sans indicateur visible, pas bloqué, lien d'évitement (« Aller au contenu ») présent en tête de séquence.

Clavier, 404 : séquence de tabulation « la page d'accueil », « Réalisé par », puis sortie de la page.

## Audit (`audit.mjs`, journal `.logs/ne5t-raw-skills-revue2-audit.log`)

- FAIL : aucun (0 FAIL).
- WARN : 4
  - `/ne5t/raw-skills/` : meta description de 190 caractères (cible 50-160)
  - `/ne5t/raw-skills/maison/` : meta description de 175 caractères (cible 50-160)
  - site : pas de robots.txt
  - site : pas de sitemap
- Pages crawlées par l'audit : 4. Poids de la page la plus lourde : `/ne5t/raw-skills/`, environ 641 Ko (1 JS gz, 6 CSS gz, 44 polices, 585 images).

Écarts entre les deux crawls : l'audit crawle `/maison/`, que `shoot.mjs` n'a pas capturée. Le `sitemap` et `robots.txt` absents du build sont signalés par l'audit alors que `@astrojs/sitemap` a créé `sitemap-index.xml` pendant le build.

## Non fait

Aucune modification de fichier source, aucun commit. Aucune analyse de design.

# QA final — gabarits/installation-electrique-d11

Faits seuls, relevés le 2026-12-23 (heure de build 09:42). Aucune source modifiée.

## Build

- Commande : `scripts/q.sh installation-electrique-d11-final-build node scripts/build-site.mjs gabarits/installation-electrique-d11`
- Résultat : exit 0, 24 pages construites en 2,00 s. Sortie : `gabarits/installation-electrique-d11/dist/`, puis `dist/gabarits/installation-electrique-d11/`.
- Journal : `.logs/installation-electrique-d11-final-build.log`

## Serveur

- `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4520`, PID 9341, arrêté (processus absent après kill -9).
- Journal : `.logs/serve-installation-electrique-d11.log`
- Réponse HTTP 200 sur `http://127.0.0.1:4520/gabarits/installation-electrique-d11/`.

## Captures et planches

Le script shoot a traité 3 pages (`--crawl --nav`) : accueil, une page de réalisation, une page 404 de contrôle. Les 23 pages du crawl de l'audit ne sont pas capturées.

Dossiers : `.shots-installation-electrique-d11-final/`. Résumé : `.shots-installation-electrique-d11-final/summary.json`.

| Page | URL | Dossier | Planche |
|---|---|---|---|
| Accueil | `/gabarits/installation-electrique-d11/` | `.shots-installation-electrique-d11-final/home/` | `.shots-installation-electrique-d11-final/home/planche.png` (19 images) |
| Réalisation (domotique) | `/gabarits/installation-electrique-d11/domotique/` | `.shots-installation-electrique-d11-final/gabarits-item/` | `.shots-installation-electrique-d11-final/gabarits-item/planche.png` (19 images) |
| 404 de contrôle | `/__shoot-missing-page-1798018928548` | `.shots-installation-electrique-d11-final/404/` | `.shots-installation-electrique-d11-final/404/planche.png` (19 images) |

Les planches font 1920 × 5280 px. `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (messages « ignoré 4 » et « ignoré 480 » dans le journal `.logs/planche-installation-electrique-d11.log`) : les options n'ont pas été appliquées.

## Chiffres par page (report.json)

| Mesure | Accueil | Réalisation (domotique) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 2 nœuds `color-contrast` (1 sérieuse) |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments cachés (texte masqué en mouvement réduit) | 0 | 0 | 0 |
| Cibles tactiles < 24 px | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| CLS bureau | 0,012 | 0,004 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP bureau | 196 ms (img) | 124 ms (img) | 76 ms (p) |
| LCP mobile (4× CPU, 4G lent) | 1992 ms (img) | 1512 ms (img) | 260 ms (p) |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Animation au repos (idle) | oui (au sommet) | non | non |
| Stabilisation du premier écran (ms) | 2882 | 2765 | 2284 |
| Mouvement réduit : écran encore mobile | non | non | non |
| Titre (h1) | « Ce qu’on cache, ce qu’on montre. » | « Domotique » | « Page introuvable » |
| Clavier : premier arrêt « Aller au contenu » | oui | oui | n/a (1er arrêt : « la page d'accueil ») |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage | non | non | non |
| Survol sans changement | 0 (h-01 à h-07) | 1 (h-05 « Domotique ») | 2 (h-01, h-02) |
| Survol changement couleur seule | 1 (h-05 « Dyvelec ») | 2 (h-01 « Voir le tableau domotique », h-04 « Dyvelec ») | 0 |
| Survol recouvert | 0 | 0 | 0 |
| Curseur suiveur détecté | oui | oui | non |
| Contraste à vérifier (axe, needs review) | 86 | 48 | 0 (non relevé) |

Détail des violations de contraste (404) : `.kyw-footer__note` et `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Fichiers de mesure : `.shots-installation-electrique-d11-final/home/report.json`, `.shots-installation-electrique-d11-final/gabarits-item/report.json`, `.shots-installation-electrique-d11-final/404/report.json`.

## Audit (scripts/audit.mjs)

Commande : `scripts/q.sh installation-electrique-d11-final-audit node .claude/skills/awwwards/scripts/audit.mjs http://127.0.0.1:4520/gabarits/installation-electrique-d11/`
Journal : `.logs/installation-electrique-d11-final-audit.log`

- 0 FAIL, 3 WARN.
- WARN 1 : `/gabarits/installation-electrique-d11/services/` — phrase répétée 2 fois : « à partir de 55 € HTVA ».
- WARN 2 : site — pas de `robots.txt`.
- WARN 3 : site — pas de `sitemap`.
- 23 pages explorées. Page la plus lourde : `/gabarits/installation-electrique-d11/realisations/`, environ 1869 Ko (images 1801 Ko, polices 51 Ko, JS 7 Ko gz, CSS 6 Ko gz).

Note : `sitemap-index.xml` est pourtant généré dans `gabarits/installation-electrique-d11/dist` par le build (journal de build), et l'audit signale tout de même l'absence de sitemap sur le site servi.

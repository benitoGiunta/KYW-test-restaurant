# QA revue1 — evrard-avocat / portfolio (avocat-v1)

Faits uniquement, extraits des report.json (shoot.mjs) et de l'audit (audit.mjs). Serveur local `dist/` sur 127.0.0.1:4501.
Build : `scripts/build-site.mjs`, 18 pages, exit 0.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/evrard-avocat/portfolio/`) | `.shots-evrard-avocat-portfolio-revue1/home/` | `.shots-evrard-avocat-portfolio-revue1/home/planche.png` |
| evrard-avocat-item (`/evrard-avocat/portfolio/matieres/`) | `.shots-evrard-avocat-portfolio-revue1/evrard-avocat-item/` | `.shots-evrard-avocat-portfolio-revue1/evrard-avocat-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `.shots-evrard-avocat-portfolio-revue1/404/` | `.shots-evrard-avocat-portfolio-revue1/404/planche.png` |

Le crawl a listé 17 pages ; le shoot n'a capturé que ces 3 pages (dossiers ci-dessus).

## Chiffres par page

| Mesure | home | evrard-avocat-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (46 contrast à vérifier) | 0 (19 contrast à vérifier) | 1 règle sérieuse : color-contrast, 2 nœuds (`.kyw-footer__note`, `span` : #6b787d sur #fbfaf8, 4,36:1, requis 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 92 | 64 | 52 |
| LCP mobile (ms) | 1092 | 1044 | 212 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordant desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier arrêt (champ `skipLinkFirst`) | false (premier arrêt : « Aller au contenu ») | false | false |
| Survol : cibles sans changement détecté (filtre jq sur `hover.targets`) | 4 sur 8 | 1 sur 7 | 2 sur 2 (valeur shoot : noHoverChange 2) |
| Texte caché en mouvement réduit | 0 | 0 | 0 |

FPS desktop/mobile (valeurs shoot) : 61 / 61 sur la page 404 ; les deux autres pages ne sont pas relues ici.

## Audit (audit.mjs)

- Résultat : 0 FAIL, 4 WARN.
- WARN `/evrard-avocat/portfolio/` : phrase répétée 9 fois, « Ouvrir la page de cette situation ».
- WARN `/evrard-avocat/portfolio/` : phrase répétée 2 fois, « Le cabinet vous accompagne à travers les étapes de l’indemnisation, po… ».
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap. (Le build a pourtant écrit `sitemap-index.xml` dans `sites/evrard-avocat-portfolio/dist`, à vérifier au chemin servi.)
- Page la plus lourde : `/evrard-avocat/portfolio/victimes/`, environ 258 Ko.

## Notes de méthode

- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (les valeurs `4` et `480` sont signalées « ignoré » dans le journal) ; les planches ont tout de même été produites en 1920 px de large (4 colonnes × 480 px).
- Le serveur a été relancé avec `setsid nohup` pour survivre entre deux appels Bash ; il a été arrêté en fin de run.

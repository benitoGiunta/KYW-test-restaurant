# QA build — atelier-de-bossime / raw-skills

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0 (5 pages, `dist/atelier-de-bossime/raw-skills/`).
Serveur local : `dist` sur le port 4504, arrêté après les captures.
Captures : `.shots-atelier-de-bossime-raw-skills-build/`. La capture a écrit 3 dossiers de page (`home`, `atelier-de-bossime-item` = /carte/, `404`) ; l'audit a crawlé 4 pages.

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /atelier-de-bossime/raw-skills/ | `.shots-atelier-de-bossime-raw-skills-build/home/` | `.shots-atelier-de-bossime-raw-skills-build/home/planche.png` |
| Carte | /atelier-de-bossime/raw-skills/carte/ | `.shots-atelier-de-bossime-raw-skills-build/atelier-de-bossime-item/` | `.shots-atelier-de-bossime-raw-skills-build/atelier-de-bossime-item/planche.png` |
| 404 | (page inexistante) | `.shots-atelier-de-bossime-raw-skills-build/404/` | `.shots-atelier-de-bossime-raw-skills-build/404/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers source (« ignoré ») et a produit les planches avec les réglages par défaut (1920 × 5280 px, 19 images). Les planches existent mais ne sont pas à la mise en page demandée.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, à vérifier contraste : 13) | 0 (serious 0, à vérifier contraste : 21) | 1 serious : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 72 (img) | 72 (h1.titre-page) | 32 (p) |
| LCP mobile (ms) | 1072 (img) | 988 (h1.titre-page) | 228 (p) |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles petites (mobile) | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Mouvement avec réduction de mouvement | non | non | non |
| Clavier : focus sans indicateur visible / invisible / blocage | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : premier arrêt | « Aller au contenu » (lien) | « Aller au contenu » (lien) | « la page d'accueil » |
| Clavier : `skipLinkFirst` (rapport) | false | false | false |
| Survol : cibles sans changement | — | — | 0 (1 cible « none », « la page d'accueil ») |
| Fichiers référencés | 39 | 39 | 27 |

Titres : accueil « L'Atelier de Bossimé · ferme gastronomique à Loyers (Namur) » ; carte « La carte · L'Atelier de Bossimé, Loyers (Namur) » ; 404 « Page introuvable · KYW ».

## Audit (`audit.mjs`)

Lignes FAIL : aucune (0 FAIL).
Avertissements : 2 WARN — `site` : pas de `robots.txt` ; pas de `sitemap`.
Page la plus lourde : /atelier-de-bossime/raw-skills/, environ 660 Ko (html 4, JS 1 gz, CSS 6 gz, polices 56, images 593).

## Faits à noter

- La page 404 a une violation axe serious (contraste du pied de page KYW, 4,36:1).
- L'audit signale l'absence de `robots.txt` et de `sitemap` pour le site, alors que le build a produit un `sitemap-index.xml`, à vérifier (le `sitemap` est peut-être sous un autre chemin).
- Le rapport donne `skipLinkFirst: false` alors que le premier arrêt clavier de l'accueil et de la carte est un lien « Aller au contenu ».
- Le premier lancement de la capture a échoué (serveur pas encore démarré, `ERR_CONNECTION_REFUSED`) ; elle a été relancée après démarrage du serveur. Seul le résultat de la relance est conservé ici.

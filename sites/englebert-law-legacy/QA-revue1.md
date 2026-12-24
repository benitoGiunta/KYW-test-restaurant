# QA revue 1 — englebert-law / legacy (avocat-v1)

Faits uniquement : build, captures, audit. Aucune analyse de design.

## Build et serveur

- Build `scripts/build-site.mjs sites/englebert-law-legacy` : exit 0, 14 pages, sortie `dist/englebert-law/legacy/`.
- Serveur statique `serve.mjs dist --port 4503` : arrêté par la session de captures après usage (PID 6230 au lancement).
- Incident : le serveur s'est arrêté en cours de capture (non relancé avant la capture ; relancé ensuite pour l'audit). Conséquences visibles ci-dessous (dossier 404 vide, erreurs `ERR_CONNECTION_REFUSED` en mode mouvement réduit).

## Captures

Commande : `shoot.mjs --crawl --nav` → sortie `.shots-englebert-law-legacy-revue1/`. Le journal annonce « 3 pages shot ».

| Page | Dossier de captures | Planche | Fichiers | Remarque |
|---|---|---|---|---|
| `/englebert-law/legacy/` (accueil) | `.shots-englebert-law-legacy-revue1/home/` | `.shots-englebert-law-legacy-revue1/home/planche.png` (1920×5280, 19 images) | 41 (d-, m-, h-01…07 rest/hover, k-01…04 focus, r-01/02) | report.json complet |
| `/englebert-law/legacy/le-cabinet/` | `.shots-englebert-law-legacy-revue1/englebert-law-item/` | `.shots-englebert-law-legacy-revue1/englebert-law-item/planche.png` (1920×5280, 19 images) | 39 | Nom de dossier issu du crawl ; URL réelle : le-cabinet |
| 404 | `.shots-englebert-law-legacy-revue1/404/` | aucune (dossier vide) | 0 | Pas de report.json ; pas de planche (planche.py a échoué sur ce dossier vide) |

Les planches ont été générées par `scripts/planche.py <dossier>/planche.png <dossier>/d-*.png <dossier>/m-*.png --colonnes 4 --largeur 480`.

Les pages `honoraires`, `mentions-legales`, `vie-privee`, `nos-opinions`, `notre-doctrine` ne figurent pas dans les dossiers de captures (seulement 3 pages capturées). Elles sont couvertes par l'audit (voir plus bas).

## Chiffres par page (report.json)

| Chiffre | Accueil | Le cabinet |
|---|---|---|
| Erreurs console | 0 | 1 (`[reduced] ERR_CONNECTION_REFUSED`, kyw-signature-720.webp) |
| Requêtes en échec | 0 | 1 (même ressource, même cause : serveur arrêté) |
| Violations axe (violations / serious) | 0 / 0 | 0 / 0 |
| Contraste à vérifier (axe) | 0 | 0 |
| LCP bureau | 372 ms (élément : img) | 348 ms |
| CLS bureau | 0,004 | 0 |
| LCP mobile (throttled) | 644 ms | 656 ms |
| CLS mobile | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 |
| Petites cibles tactiles bureau / mobile | 1 / 1 (« Aller au contenu », 1×1) | 1 / 1 (même) |
| WebGL actif | non | non |
| FPS défilement bureau (logiciel headless, plancher) | 61 | 60 |
| Clavier : arrêts de tabulation | 12 | 12 |
| Lien d'évitement en premier | non | non |
| Focus sans indicateur visible / focus invisible | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non |

Hauteur de page bureau (accueil) : 3781 px ; mobile : 5277 px. H1 : « Jacques Englebert, un avocat engagé ».

## Audit (audit.mjs, 13 pages crawlées)

- Résultat : **0 FAIL, 59 WARN**.
- Détail des WARN :
  - 26 × « ttf/otf font shipped » (2 polices TTF par page, format woff2 attendu)
  - 13 × « no canonical link »
  - 13 × « missing twitter:card »
  - 4 × « sentence repeated 2x : "Liberté d’expression et droit de l’information" »
  - 1 × « title is 73 chars (keep <= 70) »
  - 1 × « no sitemap »
  - 1 × « no robots.txt »
- Poids de la page la plus lourde : `/englebert-law/legacy/droit-de-l-information/`, environ 398 Ko (HTML 3, JS 1 gz, CSS 4 gz, polices 184, images 206).
- Note : la cause de `no sitemap` / `no robots.txt` n'a pas été vérifiée. Le build produit `sitemap-index.xml` dans `sites/englebert-law-legacy/dist`.

## Commandes utilisées

- `scripts/q.sh englebert-law-legacy-revue1-build|shoot|audit|planches|extract`
- Journaux : `.logs/englebert-law-legacy-revue1-*.log`

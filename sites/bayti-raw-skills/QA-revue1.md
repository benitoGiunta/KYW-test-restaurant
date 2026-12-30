# QA revue 1 : bayti / raw-skills

Faits seuls, mesurés sur le build local (`dist/bayti/raw-skills/`, servi sur 127.0.0.1:4504 puis arrêté). Pas d'analyse de design.

## Pages et captures

Captures : `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-revue1/`

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/bayti/raw-skills/` | `.shots-bayti-raw-skills-revue1/home/` | `.shots-bayti-raw-skills-revue1/home/planche.png` |
| La carte | `/bayti/raw-skills/carte/` | `.shots-bayti-raw-skills-revue1/bayti-item/` | `.shots-bayti-raw-skills-revue1/bayti-item/planche.png` |
| 404 (page introuvable) | `/__shoot-missing-page-…` | `.shots-bayti-raw-skills-revue1/404/` | `.shots-bayti-raw-skills-revue1/404/planche.png` |

Le crawl de l'audit trouve 4 pages (accueil, carte, maison, infos). Le dossier `bayti-item` ne contient que `/carte/` ; `/maison/` et `/infos/` n'ont pas de dossier de captures propre.

Les planches ont été produites avec `python3 scripts/planche.py <sortie> <png…>` : les options `--colonnes` et `--largeur` ne sont pas reconnues par ce script et ont été ignorées (1920 px de large, 19 images par planche).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe « serious » | 0 | 0 | 1 (règle non extraite) |
| Contraste à vérifier (axe review) | 56 | 50 | 0 |
| LCP bureau (ms) | 152 (`img.pose`) | 136 (`h1#titre-carte`) | 48 (`p`) |
| LCP mobile, 4G lente, CPU x4 (ms) | 888 (`a.entete__marque`) | 892 (`h1#titre-carte`) | 236 (`p`) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non | non | non |
| FPS défilement bureau / mobile | 61 / 61 | 61 / 60 | 60 / 61 |
| Cibles tactiles trop petites | 0 (mobile et bureau) | 0 | 1 (bureau et mobile : « la page d'accueil » 128×20) |
| Éléments WebGL cachés (`glHidden`) | 0 | 0 | 0 |
| Mouvement avec réduction de mouvement | non | non | non |
| Texte caché (réduction de mouvement) | 0 | 0 | 0 |
| Hover sans changement visuel | 2 (« la page d'accueil », « Réalisé par ») | 1 (« Réserver une table (nouvel onglet) ») | 2 |
| Hover changement de couleur seul | 0 | 1 (« La carte ») | 0 |

Hauteur de page bureau : accueil 4723 px, carte 8418 px, 404 900 px. Fichiers chargés : accueil 35, carte 33, 404 27.

## Clavier

- Accueil : 12 arrêts de tabulation ; pas de piège (`stuck: false`) ; pas de lien d'évitement en premier. Focus invisible sur « Réserver une table (nouvel onglet) » (1 élément). Aucun focus sans indicateur signalé sur les autres.
- Carte : 12 arrêts ; pas de piège ; pas de focus invisible ; pas de lien d'évitement en premier.
- 404 : 2 arrêts plus la sortie du document (« focus left the page »). Pas de piège.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  1. `/bayti/raw-skills/` : 5 tirets cadratin ou demi-cadratin dans le texte visible.
  2. `/bayti/raw-skills/carte/` : 5 tirets cadratin ou demi-cadratin dans le texte visible.
  3. `/bayti/raw-skills/maison/` : 2 tirets cadratin ou demi-cadratin dans le texte visible.
  4. `/bayti/raw-skills/infos/` : 12 tirets cadratin ou demi-cadratin dans le texte visible.
  5. `site` : pas de `robots.txt`.
  6. `site` : pas de `sitemap`.

## Erreurs de procédure

- Premier lancement du serveur : le processus s'est arrêté avec la sous-shell ; relancé en détaché (`setsid nohup`), réponse HTTP 200 vérifiée.
- Premier passage de shoot fait pendant que le serveur était arrêté (ERR_CONNECTION_REFUSED) : jeté et refait après relance. Les captures citées sont celles du second passage.
- Un `curl` direct a été refusé par le hook de sobriété ; remplacé par `scripts/q.sh`.

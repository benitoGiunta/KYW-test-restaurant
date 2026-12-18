# QA revue 2 : eau-vive-profondeville, variante portfolio

Build : `pnpm build:site sites/eau-vive-profondeville-portfolio` (script `scripts/build-site.mjs`), exit 0, 7 pages.
Serveur local : `dist/` sur port 4501, arrêté après la passe.
Captures : `shoot.mjs --crawl --nav`, 3 pages (accueil, carte, 404). Audit : `audit.mjs` sur l'accueil (6 pages crawlées).

## Pages et captures

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /eau-vive-profondeville/portfolio/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue2/home/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue2/home/planche.png |
| Carte | /eau-vive-profondeville/portfolio/carte/ (dossier `eau-vive-profondeville-item`) | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue2/eau-vive-profondeville-item/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue2/eau-vive-profondeville-item/planche.png |
| 404 | /__shoot-missing-page-* | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue2/404/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue2/404/planche.png |

Chaque dossier contient `report.json` (mesures) et les captures `d-*` (bureau), `m-*` (mobile), `h-*` (survol), `k-*` (focus clavier).
Les planches font 1920 px de large (4 colonnes de 480 px) : 19 vignettes chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe « contrast needs review » | 20 | 5 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 60 (img) | 48 (p) | 24 (p) |
| LCP mobile (ms) | 1288 (p.petite-cap) | 1124 (p) | 208 (p) |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Pire frame (ms) bureau / mobile | 17 / 17 | 17 / 17 | 17 / 17 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non (focus sort de la page après « Réalisé par ») |
| Arrêts clavier (stops) | 12 | 12 | 3 |
| Survol : cibles sans changement | 0 | 0 | 2 (aucun changement au survol) |
| Survol : changement couleur seule | 1 (« Le salon ») | 0 | 0 |
| Mouvement en mode réduit / texte masqué | non / 0 | non / 0 | non / 0 |

Remarque d'outil : sur les trois pages, `desktop.vitals` et `mobile.vitals` sont mesurés avec la même méthode ; les FPS bureau tournent en headless sur GPU logiciel (mention dans `notes` du rapport).

## Audit (`audit.mjs`, accueil)

Lignes FAIL : aucune (0 FAIL).
Nombre de WARN : 7.

- Phrase répétée 2 fois sur `/` : « du jeudi au lundi, 19:00 à 21:00 »
- Phrase répétée 2 fois sur `/` : « jeudi, vendredi, dimanche et lundi, 12:00 à 14:00 »
- Phrase répétée 2 fois sur `/` : « Fermeture annuelle de fin août à début septembre. »
- Phrase répétée 4 fois sur `/reservation/` : « 12:00 à 14:00, 19:00 à 21:00 »
- Phrase répétée 2 fois sur `/reservation/` : « Fermeture annuelle de fin août à début septembre. »
- Site : pas de `robots.txt`
- Site : pas de `sitemap`

Poids : page la plus lourde `/` ~1348 Ko ; images 1221 Ko ; polices 109 Ko.

## Notes sur les outils

- `planche.py` : les options `--colonnes 4 --largeur 480` sont lues, mais l'analyse des arguments les compte aussi comme fichiers. Le journal affiche donc « ignoré 4 » et « ignoré 480 » à chaque planche. Les planches sont correctes (1920 px = 4 × 480).
- Le premier lancement du shoot a échoué (`ERR_CONNECTION_REFUSED`) : le serveur n'était pas démarré, la commande curl refusée par le hook a fait échouer la séquence. Le relance a réussi ; les captures ci-dessus viennent de la seconde exécution.

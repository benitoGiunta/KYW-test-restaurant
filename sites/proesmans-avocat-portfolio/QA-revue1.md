# QA revue 1 : proesmans-avocat / portfolio (version avocat-v2)

Faits uniquement, produits par l'agent « captures » (Haiku), sans analyse de design.
Build : `scripts/q.sh proesmans-avocat-portfolio-revue1-build` : exit 0, 9 pages construites dans `dist/proesmans-avocat/portfolio/`.
Serveur : `serve.mjs dist --port 5485`, première ligne « serving », arrêté après les captures.

## Captures par page

| Page | Dossier de captures | Planche | Remarque |
|---|---|---|---|
| Accueil (`/proesmans-avocat/portfolio/`) | `.shots-proesmans-avocat-portfolio-revue1/home/` | `.shots-proesmans-avocat-portfolio-revue1/home/planche.png` | 13 d-*, 7 h-* (survol), 4 k-* (focus), 6 m-*, 2 r-* |
| Particuliers (`/particuliers/`, page « proesmans-avocat-item ») | `.shots-proesmans-avocat-portfolio-revue1/proesmans-avocat-item/` | `.shots-proesmans-avocat-portfolio-revue1/proesmans-avocat-item/planche.png` | mêmes types de captures que l'accueil |
| 404 du site (`/proesmans-avocat/portfolio/404.html`) | `.shots-proesmans-avocat-portfolio-revue1/404-site/` | `.shots-proesmans-avocat-portfolio-revue1/404-site/planche.png` | capture ajoutée à la main (étape 3), `--hovers 0` |

La 404 du crawl (`.shots-proesmans-avocat-portfolio-revue1/404/`) est celle de la racine de `dist/` (restaurants), ignorée comme demandé.

Planches : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers à lire (messages « ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec la mise en page par défaut : 1920 px de large, 5280 px de haut (accueil, particuliers) et 4224 px (404 du site), 19 et 14 images.

## Chiffres des report.json (desktop / mobile ralenti)

| Mesure | Accueil | Particuliers | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| Axe « contrastNeedsReview » | 6 | 0 | 0 |
| LCP desktop (ms) | 76 (h2.porte__titre) | 56 (h1.t-xl) | 40 (h1.t-l) |
| LCP mobile (ms) | 988 (h2.porte__titre) | 960 (h1.t-xl) | 928 (address) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments en débordement (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS au défilement desktop | 60 (pire trame 17 ms) | 60 (17 ms) | 60 (17 ms) |
| WebGL | absent | absent | absent |
| Clavier | 12 arrêts de tabulation | 12 arrêts | 12 arrêts |

Les champs `focus` (indicateur de focus visible) n'apparaissent pas dans le report.json ; la liste des arrêts figure dans `keyboard.stops`.

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 2 WARN.
- WARN « no robots.txt » et WARN « no sitemap » : l'audit cherche ces fichiers sous le préfixe `/proesmans-avocat/portfolio/`. Dans `dist/proesmans-avocat/portfolio/` existent `robots.txt`, `sitemap-index.xml` et `sitemap-0.xml`. Le WARN porte donc sur le chemin testé, pas sur l'absence des fichiers.
- Poids : page la plus lourde `/proesmans-avocat/portfolio/contact/`, environ 478 Ko ; 3 HTML, 33 Ko JS (gz), 5 Ko CSS (gz), 75 fonts, 363 images (en octets, selon l'audit).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh proesmans-avocat portfolio`)

Sortie complète du contrôle (6 lignes) :

- `== proesmans-avocat/portfolio : 8 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/proesmans-avocat/portfolio/404.html`

Lignes ALERTE, « à juger » ou « montant sur » : aucune.

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)

- `/proesmans-avocat/portfolio/entreprises/`
- `/proesmans-avocat/portfolio/avocats/`
- `/proesmans-avocat/portfolio/contact/`
- `/proesmans-avocat/portfolio/exposer-votre-situation/`
- `/proesmans-avocat/portfolio/honoraires/`
- `/proesmans-avocat/portfolio/mentions/`

Le crawl a produit 3 dossiers de page (accueil, particuliers, 404) ; le site compte 9 pages HTML construites.

## Non fait dans cette passe

- Aucun fichier source modifié, aucun commit, aucune commande git en écriture, aucune publication.
- Le serveur sur le port 5485 (PID 9163) a été arrêté.

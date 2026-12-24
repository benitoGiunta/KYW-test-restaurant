# QA build : bds-avocats · portfolio · avocat-v1

Faits seulement. Build : `scripts/build-site.mjs sites/bds-avocats-portfolio` (exit 0, 16 pages, 1,47 s).
Serveur : `serve.mjs dist --port 4501`, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bds-avocats/portfolio/` | `.shots-bds-avocats-portfolio-build/home/` | `.shots-bds-avocats-portfolio-build/home/planche.png` |
| `/particuliers/` | `.shots-bds-avocats-portfolio-build/bds-avocats-item/` | `.shots-bds-avocats-portfolio-build/bds-avocats-item/planche.png` |
| 404 | `.shots-bds-avocats-portfolio-build/404/` | `.shots-bds-avocats-portfolio-build/404/planche.png` |

Note : la planche a été lancée avec `--colonnes 4 --largeur 480`, mais `scripts/planche.py` a traité ces options comme des fichiers (« ignoré ») et a produit une planche de 1920 px de large, 19 images, aux valeurs par défaut.

Le crawl de `shoot.mjs --crawl` n'a capturé que 3 pages (accueil, `/particuliers/`, 404). `audit.mjs` en a crawlé 15.

## Chiffres des report.json

| Mesure | Accueil | /particuliers/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) |
| Contrastes à vérifier (axe) | 6 | 0 | 0 |
| LCP desktop (ms) | 92 (`h2.porte__titre`) | 44 | 32 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms) | 984 (`h2.porte__titre`) | 984 | 208 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS de défilement mobile | 60 (pire trame 17 ms) | — | — |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus sans indicateur visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Clavier : lien d'évitement en premier arrêt (`skipLinkFirst`) | false | false | false |
| Survol : cibles testées | 7 | 7 | 2 |

Remarque sur `skipLinkFirst` : la liste des arrêts commence par `a "Aller au contenu"`, mais le champ vaut `false`. La valeur brute est reportée telle quelle, sans interprétation.

Mesures desktop en headless sur GPU logiciel (plancher, pas une mesure matérielle), d'après la note du rapport.

## Audit (`audit.mjs`)

- 0 FAIL, 23 WARN, 15 pages crawlées.
- WARN, tirets cadratins/demi-cadratins dans le texte visible : 15 pages concernées (accueil 2, /mentions/ 2, 1 chacune pour /particuliers/, /entreprises/, /avocats/, /honoraires/, /contact/, /exposer-votre-situation/, /matieres/contrats/, /biens/, /responsabilite/, /famille/, /insolvabilite/, /mediation-commerciale/, /penal/).
- WARN, phrase répétée 2 fois ou plus : accueil (« Voir la matière Droit des biens », 2x) ; /avocats/ (5 phrases, dont « Membre de la Conférence du jeune barreau » 3x).
- WARN, site : pas de `robots.txt` ; pas de `sitemap`.
- Poids de la page la plus lourde (accueil) : environ 837 Ko.

Journal de l'audit : `.logs/bds-avocats-portfolio-build-audit.log`.

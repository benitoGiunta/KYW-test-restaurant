# QA revue 2 : goisse-lamal / portfolio (avocat-v2)

Build : `dist/goisse-lamal/portfolio/` (15 pages HTML, build OK). Serveur local port 5700, arrêté après les captures.
Captures : `.shots-goisse-lamal-portfolio-revue2/` (dossiers `home`, `goisse-lamal-item` = page /matieres/, `404-site` = /404.html).
Le dossier `404` et sa planche sont la 404 de la racine de dist/ (restaurants) : ignorés.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `.shots-goisse-lamal-portfolio-revue2/home/` | `.shots-goisse-lamal-portfolio-revue2/home/planche.png` |
| /matieres/ | `.shots-goisse-lamal-portfolio-revue2/goisse-lamal-item/` | `.shots-goisse-lamal-portfolio-revue2/goisse-lamal-item/planche.png` |
| /404.html (404 du site) | `.shots-goisse-lamal-portfolio-revue2/404-site/` | `.shots-goisse-lamal-portfolio-revue2/404-site/planche.png` |

Les trois planches font 1920 px de large (4 colonnes de 480 px). Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré »), la sortie est néanmoins produite.

## Chiffres (report.json)

| Mesure | / | /matieres/ | /404.html |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 0 |
| LCP bureau (ms) | 68 (h1.enseigne) | 84 (p.chapo) | 52 (h1.titre) |
| CLS bureau | 0 | 0 | 0 |
| LCP mobile (ms) | 940 (p.situation) | 960 (p.chapo) | 952 (h1.titre) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Texte caché (réduit) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 0 |
| Mouvement réduit | non | non | non |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |

Clavier : sur /, premier arrêt « Aller au contenu » (lien d'évitement), puis en-tête, menu, appel. Le champ `skipLinkFirst` vaut `false` dans les rapports ; l'ordre réel est donné ici tel que relevé.

Axe, contraste (à revoir, non violations) : 2 nœuds « needs review » sur / et /matieres/ ; aucun sur /404.html.

Hors périmètre de ces trois pages : la 404 racine de dist/ présente 1 violation sérieuse `color-contrast` (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) : ce n'est pas la 404 du site. Sur /404.html, la règle de contraste ne remonte pas, mais le footer KYW porte la même paire de couleurs ; à vérifier en revue.

Hover (rapport `hover`) : sur /404.html, `colorOnly` relève `h-01 a « Revenir à la pile »` (feedback par couleur seule). Les autres valeurs hover de / et /matieres/ n'ont pas été relevées dans cette passe.

## Audit (audit.mjs)

0 FAIL, 4 WARN :
- `/goisse-lamal/portfolio/` : phrase répétée 8 fois « Gaëtan Goisse Avocat, fondateur du cabinet ».
- `/matieres/planification/` : titre de 72 caractères (max 70 conseillé).
- site : pas de `robots.txt`.
- site : pas de `sitemap`. (Le build a pourtant créé `sitemap-index.xml` dans dist/ ; l'audit ne le détecte pas.)

Crawl : 14 pages. Page la plus lourde : /avocats/ (~264 KB ; 4 HTML, 6 JS gz, 6 CSS gz, 86 polices, 162 images).

## Contrôle métier (controle-metier.sh)

Lignes ALERTE : aucune.
Lignes « à juger » : aucune relevée par le filtre.
Lignes « montant sur » : aucune relevée par le filtre.

Lignes retenues par le filtre `ALERTE|à juger|montant sur` (texte tronqué, journal `.logs/goisse-lamal-portfolio-revue2-metier.log`) :
- `§9 : entretiens téléphoniques, réunions, expertises, étude du dossier, recherches, pr…` (caractère mal coupé dans la sortie)
- `§9 : insi que les frais de procédure et d'expertise, dans les limites du plafond du cont…`
- `§9 : om du client (huissiers, remplacements, experts) et remboursés au prix coûtant.`

Autres lignes du contrôle, pour information : liens 200 vers avocats.be/aide-juridique et avocats.be/deontologie ; code de déontologie lié sur 1 page ; polices tierces : 0 ; 404 du site : `dist/goisse-lamal/portfolio/404.html`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- /avocats/
- /honoraires/
- /contact/
- /rendez-vous/
- /mentions/
- /matieres/bail-a-ferme/
- /matieres/droit-civil/
- /matieres/droit-familial/
- /matieres/droit-penal/
- /matieres/droit-rural/
- /matieres/immobilier/
- /matieres/planification/

Ce passage n'a capturé que 3 pages (accueil, /matieres/, 404 du site) ; le crawl a déclaré 14 pages mais n'a capturé que les pages de navigation du `--nav`.

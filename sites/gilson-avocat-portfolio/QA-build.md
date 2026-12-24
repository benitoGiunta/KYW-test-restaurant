# QA build : gilson-avocat-portfolio (variante portfolio, version avocat-v2)

Source : `scripts/q.sh` (build, serveur sur le port 6170, shoot --crawl --nav, audit, shoot 404 du site, planches, contrôle métier). Faits seulement, sans analyse de design.

## Build

- `node scripts/build-site.mjs sites/gilson-avocat-portfolio` : exit 0, 15 pages construites, sitemap généré.
- Sortie : `dist/gilson-avocat/portfolio/`. Journal : `.logs/gilson-avocat-portfolio-build-build.log`.

## Pages capturées

Le crawl a produit 3 entrées dans `.shots-gilson-avocat-portfolio-build/summary.json` (home, avocats, 404 de la racine dist/ ignorée).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/gilson-avocat/portfolio/` | `.shots-gilson-avocat-portfolio-build/home/` | `.shots-gilson-avocat-portfolio-build/home/planche.png` |
| Avocats `/avocats/` | `.shots-gilson-avocat-portfolio-build/gilson-avocat-item/` | `.shots-gilson-avocat-portfolio-build/gilson-avocat-item/planche.png` |
| 404 du site `/404.html` | `.shots-gilson-avocat-portfolio-build/404-site/` | `.shots-gilson-avocat-portfolio-build/404-site/planche.png` |

Note : la planche a été générée avec `python3 scripts/planche.py <sortie> <images> --colonnes 4 --largeur 480` ; le parseur de `planche.py` affiche « ignoré 4 » et « ignoré 480 » (options lues comme fichiers), la planche est produite (1920 px de large, 4 colonnes).

## Chiffres par page (report.json)

| Mesure | Accueil | Avocats | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave, 13 contraste à revoir) | 0 (0 grave, 6 contraste à revoir) | 0 (0 grave, 6 contraste à revoir) |
| CLS desktop / mobile | 0,03 / 0,022 | 0,001 / 0,002 | 0,001 / 0,001 |
| LCP desktop / mobile (ms) | 104 / 1140 | 128 / 900 | 76 / 932 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 8 (desktop 86x21 à 308x21 ; mobile 78x20 à 278x20) | 0 |
| Texte masqué en mouvement réduit | 0 | 0 | 0 |
| Mouvement en mouvement réduit | non | non | non |
| FPS scroll desktop | 60 | 60 | 60 |

Le journal de notes des rapports précise que les FPS desktop tournent en headless sur GPU logiciel (plancher, pas mesure matérielle) et que le mobile tourne avec 4x de ralentissement CPU, 4G lente.

Clavier : les rapports contiennent une liste de stops de tabulation (lien d'évitement « Aller au contenu », navigation, etc.). Le comptage n'a pas été extrait dans cette passe. Hover : 6 cibles testées sur l'accueil (`h-01` à `h-06`) ; le rapport contient le détail par cible.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 13 WARN** (`.logs/gilson-avocat-portfolio-build-audit.log`).

- Méta-descriptions hors plage 50-160 caractères : accueil (174), droit-social (210), droit-fiscal (178), contrats-droit-commercial (181), reglement-amiable (197).
- Titre trop long : contrats-droit-commercial (75 caractères, limite 70).
- Phrases répétées : accueil « Me Olivier Van de Laer · Me Guillaume Van de Laer » (2x) ; avocats « Van de Laer, Gilson & Associés » (2x), « Avocat associé , barreau de Namur-Dinant » (2x), « Droit des contrats et droit commercial » (2x), « Accepte l’aide juridique ( conditions ). » (4x).
- Site : pas de robots.txt ; pas de sitemap détecté par l'audit (le build produit pourtant `sitemap-index.xml` et `sitemap-0.xml`).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh gilson-avocat portfolio`)

Sortie complète : `.logs/gilson-avocat-portfolio-build-metier.log`.

- 14 pages.
- Liens externes : `https://avocats.be/aide-juridique` (200), `https://avocats.be/deontologie` (200).
- Code de déontologie lié sur 15 page(s).
- Polices tierces : 0.
- 404 du site : `dist/gilson-avocat/portfolio/404.html`.
- À juger (§9) : « (U.C.L.)Diplôme d&#39;études spécialisées en droit social (ULg) <p » ; « M)Pension, prépension, revenu garanti aux personnes âgées Allocatio ».
- ALERTE : aucune ligne ALERTE dans la sortie.
- Montant sur : aucune ligne dans la sortie.

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)

Sitemap : 14 URL. Capturées : accueil et avocats. Non capturées (12) :

- `/gilson-avocat/portfolio/contact/`
- `/gilson-avocat/portfolio/honoraires/`
- `/gilson-avocat/portfolio/matieres/contrats-droit-commercial/`
- `/gilson-avocat/portfolio/matieres/droit-des-biens/`
- `/gilson-avocat/portfolio/matieres/droit-fiscal/`
- `/gilson-avocat/portfolio/matieres/droit-penal/`
- `/gilson-avocat/portfolio/matieres/droit-social/`
- `/gilson-avocat/portfolio/matieres/reglement-amiable/`
- `/gilson-avocat/portfolio/matieres/roulage/`
- `/gilson-avocat/portfolio/mentions/`
- `/gilson-avocat/portfolio/publications/`
- `/gilson-avocat/portfolio/rendez-vous/`

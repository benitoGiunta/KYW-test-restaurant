# QA revue 1 : gilson-avocat / portfolio (avocat-v2)

Faits extraits des captures et des report.json. Aucune analyse de design.

Build : `scripts/q.sh gilson-avocat-portfolio-revue1-build` : exit 0, 15 pages, `dist/gilson-avocat/portfolio/`.
Serveur de contrôle : port 6170, arrêté après les captures.

## Captures

Racine des captures : `/home/user/KYW-test-restaurant/.shots-gilson-avocat-portfolio-revue1/`
Synthèse : `/home/user/KYW-test-restaurant/.shots-gilson-avocat-portfolio-revue1/summary.json`

| Page | Dossier de captures | Planche |
|---|---|---|
| `/gilson-avocat/portfolio/` (accueil) | `.shots-gilson-avocat-portfolio-revue1/home/` | `.shots-gilson-avocat-portfolio-revue1/home/planche.png` |
| `/avocats/` | `.shots-gilson-avocat-portfolio-revue1/gilson-avocat-item/` | `.shots-gilson-avocat-portfolio-revue1/gilson-avocat-item/planche.png` |
| `404.html` du site | `.shots-gilson-avocat-portfolio-revue1/404-site/` (captures seules, pas de report.json, `--hovers 0`) | `.shots-gilson-avocat-portfolio-revue1/404-site/planche.png` |

Le dossier `.shots-gilson-avocat-portfolio-revue1/404/` correspond à la 404 de la racine de `dist/` (`__shoot-missing-page`, restaurants) : exclu de cette QA. Sa seule violation axe (contraste `.kyw-footer__note` et `span`, 4,36:1) n'appartient pas au site.

Note outil : `scripts/planche.py` a lu `--colonnes 4 --largeur 480` comme des fichiers (lignes « ignoré » dans le journal) ; les planches sont produites en 1920 px de large sans ces options.

## Chiffres par page (desktop / mobile throttlé)

| Mesure | Accueil | /avocats/ |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0 ; contraste « à revoir » 13) | 0 (serious 0 ; contraste « à revoir » 6) |
| LCP desktop / mobile (ms) | 140 / 1012 | 84 / 984 |
| CLS desktop / mobile | 0,03 / 0,022 | 0,001 / 0,002 |
| Débordement horizontal | non / non | non / non |
| Éléments hors écran (offenders) | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop) | 0 | 4 |
| Clavier : focus visible manquant | aucun | aucun |
| Clavier : focus invisible | aucun | aucun |
| Clavier : focus bloqué | non | non |
| Survol sans changement | 1 (h-04, lien logo « Van de Laer, Gilson & Associés ») | 2 (h-03 « Droit fiscal », h-04 lien logo) |
| FPS défilement desktop / mobile | 60 / 58 | 60 / 60 |
| Mouvement en mouvement réduit | non (texte caché : 0) | non (texte caché : 0) |

Ordre du tabulateur (accueil) : « Aller au contenu », logo, Matières, Avocats, Honoraires, Publications, Contact, téléphone, Prendre rendez-vous, Lire : social, Prendre rendez-vous, Lire : fiscal.

Ordre du tabulateur (/avocats/) : « Aller au contenu », logo, Matières, Avocats, Honoraires, Publications, Contact, Prendre rendez-vous, « Nouveaux clients : 0471/22.42.65 », Droit fiscal, Droit des contrats et droit commercial, Droit pénal.

Navigation : accueil vers /avocats/ effectuée (titre « Les avocats | Van de Laer, Gilson & Associés »).

Page d'erreur du site (`404.html`) : captures k-01 à k-04 (focus) et d-00 à d-07 ; pas de report.json.

## Audit (`audit.mjs`)

14 pages explorées. Page la plus lourde : `/gilson-avocat/portfolio/avocats/`, environ 551 Ko.
Résultat : **0 FAIL, 7 WARN**.

- WARN « phrase répétée 2 fois » : `/gilson-avocat/portfolio/` « Me Olivier Van de Laer · Me Guillaume Van de Laer »
- WARN « phrase répétée 2 fois » : `/avocats/` « Van de Laer, Gilson & Associés »
- WARN « phrase répétée 2 fois » : `/avocats/` « Avocat associé , barreau de Namur-Dinant »
- WARN « phrase répétée 2 fois » : `/avocats/` « Droit des contrats et droit commercial »
- WARN « phrase répétée 4 fois » : `/avocats/` « Accepte l’aide juridique ( conditions ). »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le journal de build indique pourtant `sitemap-index.xml` créé dans `dist`)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh gilson-avocat portfolio`)

Journal : `.logs/gilson-avocat-portfolio-revue1-metier.log` (exit 0)

- == gilson-avocat/portfolio : 14 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 15 page(s)
- polices tierces : 0
- 404 du site : dist/gilson-avocat/portfolio/404.html
- §9 : (U.C.L.)Diplôme d&#39;études spécialisées en droit social (ULg)  <p
- §9 : M)Pension, prépension, revenu garanti aux personnes âgées Allocatio

Aucune ligne ALERTE, « à juger » ou « montant sur » hormis les deux lignes §9 ci-dessus (reproduites telles qu'imprimées par le script, tronquées).

## Pages non capturées par le crawl

Le crawl n'a capturé que l'accueil, `/avocats/` et la 404 racine. Pages du site restant à capturer (12) :

- `/contact/`
- `/honoraires/`
- `/matieres/contrats-droit-commercial/`
- `/matieres/droit-des-biens/`
- `/matieres/droit-fiscal/`
- `/matieres/droit-penal/`
- `/matieres/droit-social/`
- `/matieres/reglement-amiable/`
- `/matieres/roulage/`
- `/mentions/`
- `/publications/`
- `/rendez-vous/`

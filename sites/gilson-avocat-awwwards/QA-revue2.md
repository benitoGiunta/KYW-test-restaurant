# QA revue 2 — gilson-avocat / awwwards (version avocat-v2)

Build : `dist/gilson-avocat/awwwards/` (exit 0, 6 pages HTML dont 404). Serveur de test : `http://127.0.0.1:6171/gilson-avocat/awwwards/` (arrêté après les captures).

## Captures et planches par page

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/gilson-avocat/awwwards/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue2/home/planche.png` |
| Matières (dossier `gilson-avocat-item`) | `/gilson-avocat/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue2/gilson-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue2/gilson-avocat-item/planche.png` |
| 404 du site | `/gilson-avocat/awwwards/404.html` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue2/404-site/planche.png` |

Le dossier `.shots-gilson-avocat-awwwards-revue2/404/` provient de la 404 racine du crawl (`/__shoot-missing-page-…`, hors site) : ignoré comme demandé.

Pages du site non capturées par le crawl (à capturer par l'agent suivant) :
- `/gilson-avocat/awwwards/cabinet/`
- `/gilson-avocat/awwwards/mentions/`
- `/gilson-avocat/awwwards/rendez-vous/`

Note outil : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 » dans le journal). Les planches sont produites malgré tout (largeur 1920 px).

## Chiffres par page (report.json)

| Indicateur | Accueil | Matières | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 serious : `color-contrast` ×2 (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe contrast « needs review » | 56 | 18 | 10 |
| LCP desktop / mobile (ms) | 136 / 888 | 36 / 832 | 80 (desktop) / 864 (mobile) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop (headless, plancher) | 60 | 60 | 60 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 0 (`h-01` « Revenir à l'accueil » : changement en pixels, non couleur) |
| Survol : changement couleur seulement (colorOnly) | 5 cibles | 3 cibles | 0 |
| Mouvement réduit : texte masqué / animation | 0 / non | 0 / non | 0 / non |

Pour l'accueil, `colorOnly` liste : h-01 « 0471/22.42.65 », h-02 « Appeler le cabinet », h-03 « Prendre rendez-vous », h-04 « Olivier Van de Laer », h-06 « Van de Laer, Gilson & Associés ». Pour Matières : h-03 « 081/87.84.69 », h-05 « Van de Laer, Gilson & Associés », h-07 « 0471/22.42.65 ».

Erreur axe relevée sur la 404 du site uniquement. Pas de violation axe sur l'accueil ni sur Matières.

## Audit (audit.mjs)

Résultat : **0 FAIL, 5 WARN**. Pages crawlées : 5 (`/`, `/matieres/`, `/cabinet/`, `/mentions/`, `/rendez-vous/`). Poids le plus lourd : `/cabinet/`, ~391 KB (HTML 5, JS 61 gz, CSS 5 gz, polices 40, images 280).

WARN :
1. `/gilson-avocat/awwwards/matieres/` : phrase répétée 2× « Droit des contrats et droit commercial »
2. `/gilson-avocat/awwwards/cabinet/` : phrase répétée 2× « Avocat associé au barreau de Namur-Dinant »
3. `/gilson-avocat/awwwards/cabinet/` : phrase répétée 3× « Droit du travail Droit de la sécurité sociale »
4. site : pas de robots.txt
5. site : pas de sitemap

## Contrôle métier (controle-metier.sh gilson-avocat awwwards)

Aucune ligne ALERTE, « à juger » ni « montant sur ».

Sortie complète du contrôle :
- 5 pages
- lien 200 `https://avocats.be/aide-juridique`
- lien 200 `https://avocats.be/deontologie`
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/gilson-avocat/awwwards/404.html`
- §9 (4 lignes, sans étiquette d'alerte) : « nous en prendrons connaissance dans les meilleurs délais. Laissez alors vos coor… » (×2) ; « sanctions ONEM)Pension, revenu garanti aux personnes âgées Allocatio… » ; « t (U.C.L.)Diplôme d'études spécialisées en droit social (ULg)</dd »

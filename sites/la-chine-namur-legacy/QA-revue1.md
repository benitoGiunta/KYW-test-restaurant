# QA revue 1 : la-chine-namur-legacy (captures, audit)

Source : build `sites/la-chine-namur-legacy` → `dist/la-chine-namur/legacy/`, servi sur http://127.0.0.1:4503/la-chine-namur/legacy/ (serveur arrêté après contrôle). Faits seulement, sans analyse de design.

## Pages

| Page | URL capturée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /la-chine-namur/legacy/ | /home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-revue1/home/ | /home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-revue1/home/planche.png |
| Carte | /la-chine-namur/legacy/carte/ | /home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-revue1/la-chine-namur-item/ | /home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-revue1/la-chine-namur-item/planche.png |
| 404 | /__shoot-missing-page-… (page absente) | /home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-revue1/404/ | /home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-revue1/404/planche.png |

Chaque planche : 19 images, largeur 1920 px.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 (serious 1) |
| Contrastes à vérifier (axe) | 7 | 0 | 0 |
| LCP desktop (ms) | 500 | 412 | 36 |
| CLS desktop | 0 | 0.014 | 0 |
| LCP mobile (ms) | 808 | 908 | 216 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments hors champ (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 61 / 60 | 60 / 60 | 60 / 61 |
| Réduction de mouvement : mouvement / texte caché | non / 0 | non / 0 | non / 0 |
| WebGL activé | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Détails utiles :
- 404 : violation `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1). Cible tactile trop petite : « la page d'accueil 128x20 ».
- Accueil : 7 contrastes à vérifier (axe, incomplete), non détaillés ici.
- Notes du rapport (4 par page) : FPS desktop en rendu logiciel (plancher, non mesure matérielle) ; mobile à ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

- 2 pages crawlées ; page la plus lourde : /la-chine-namur/legacy/, ~672 Ko, 660 images.
- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  1. /la-chine-namur/legacy/ : twitter:card manquant
  2. /la-chine-namur/legacy/ : phrase répétée 4 fois « 12:00 à 14:30 18:00 à 22:30 »
  3. /la-chine-namur/legacy/ : phrase répétée 2 fois « 12:00 à 14:30 18:00 à 23:30 »
  4. /la-chine-namur/legacy/carte/ : twitter:card manquant
  5. site : pas de robots.txt
  6. site : pas de sitemap (note : `sitemap-index.xml` est créé au build dans `dist/`)

## Journaux

Sorties complètes dans `.logs/la-chine-namur-legacy-revue1-*.log`.

Outillage : `scripts/planche.py` parse mal ses options (`--colonnes`, `--largeur` lus comme fichiers, avertissements « ignoré » dans le journal) ; les planches sont sorties en 1920 px. Non corrigé (pas de modification de source demandée).

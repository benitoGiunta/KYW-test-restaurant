# QA revue 1 — gilson-avocat-awwwards (avocat-v2, passe revue1)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 6 pages, `dist/gilson-avocat/awwwards/`.
Serveur de test : port 6171, arrêté après les captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/gilson-avocat/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue1/home/planche.png` |
| Matières (`/matieres/`, dossier nommé `gilson-avocat-item`) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue1/gilson-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue1/gilson-avocat-item/planche.png` |
| 404 du site (`/404.html`) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-revue1/404-site/planche.png` |

La 404 racine (`.shots-gilson-avocat-awwwards-revue1/404/`) est celle de `dist/` (restaurants), ignorée.

Pages du site non capturées par le crawl (à capturer par l'agent suivant) : `cabinet` (`/cabinet/`), `mentions` (`/mentions/`), `rendez-vous` (`/rendez-vous/`).

## Chiffres (report.json)

| Indicateur | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| Axe « contrast needs review » | 52 | 17 | 9 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 60 (`p.affiche__numero`) | 48 (`p.lead`) | 32 (`h1.display`) |
| LCP mobile (ms, throttled) | 860 (`p`) | 832 (`p.lead`) | 812 (`h1.display`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran / offenders | 0 | 0 | 0 |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Clavier : arrêts de focus | présents (liste dans report.json `keyboard`) | présents | présents |
| Hover : cibles sans changement | voir report.json `hover` (`noHoverChange`, `colorOnly`, `covered`) | idem | idem |

Chargement desktop (ms) : accueil 80 / réglé 2346 ; matières 88 / 2242 ; 404 site 54 / 2212.
Chargement mobile throttled (ms) : accueil 1846 / 3860 ; matières 1601 / 3591 ; 404 site 1577 / 3516.
FPS de défilement : 60 sur les trois pages (pire trame 17 ms), en rendu logiciel headless, à lire comme un plancher.

## Audit (audit.mjs)

Résultat : 0 FAIL, 5 WARN.
- WARN `/gilson-avocat/awwwards/matieres/` : phrase répétée 2x « Droit des contrats et droit commercial ».
- WARN `/gilson-avocat/awwwards/cabinet/` : phrase répétée 2x « Avocat associé au barreau de Namur-Dinant ».
- WARN `/gilson-avocat/awwwards/cabinet/` : phrase répétée 3x « Droit du travail Droit de la sécurité sociale ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Poids le plus lourd : `/gilson-avocat/awwwards/cabinet/`, ~391 KB.

## Contrôle métier (controle-metier.sh gilson-avocat awwwards)

- Pages : 5.
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/gilson-avocat/awwwards/404.html`.
- Alertes « à juger » (§9, passages à vérifier) :
  - « nous en prendrons connaissance dans les meilleurs délais. Laissez alors vos coor… » (tronqué à la sortie du script)
  - « nous en prendrons connaissance dans les meilleurs délais. Laissez alors vos coordonnée… »
  - « sanctions ONEM)Pension, revenu garanti aux personnes âgéesAllocatio… »
  - « t (U.C.L.)Diplôme d'études spécialisées en droit social (ULg)</dd »

## Notes sur l'outillage

- `scripts/planche.py` a pris `--colonnes 4 --largeur 480` pour des fichiers (« ignoré 4 », « ignoré 480 ») : les planches sont faites (1920 px de large) mais ces options n'ont pas été appliquées.
- La capture `--crawl` a produit 3 dossiers (accueil, matières, 404 racine) ; les pages cabinet, mentions et rendez-vous ne sont pas capturées.

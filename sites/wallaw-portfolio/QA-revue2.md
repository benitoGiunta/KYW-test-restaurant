# QA revue2 — wallaw / portfolio (avocat-v2)

Build : `pnpm build:site sites/wallaw-portfolio` → `dist/wallaw/portfolio/` (8 pages, exit 0).
Serveur de capture : port 5795, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/wallaw/portfolio/` | `.shots-wallaw-portfolio-revue2/home/` | `.shots-wallaw-portfolio-revue2/home/planche.png` |
| `/matieres/` | `.shots-wallaw-portfolio-revue2/wallaw-item/` | `.shots-wallaw-portfolio-revue2/wallaw-item/planche.png` |
| 404 du site `/404.html` | `.shots-wallaw-portfolio-revue2/404-site/` (captures seules, pas de report.json) | `.shots-wallaw-portfolio-revue2/404-site/planche.png` |
| 404 racine (restaurants, hors site, ignorée) | `.shots-wallaw-portfolio-revue2/404/` | `.shots-wallaw-portfolio-revue2/404/planche.png` |

Pages du site NON capturées par le crawl (à capturer par l'agent suivant) : `/avocats/`, `/cabinet/`, `/contact/`, `/honoraires/`, `/mentions/`.

## Chiffres (report.json)

| Mesure | Accueil | /matieres/ | 404 racine (ignorée) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 (serious 1) |
| Contraste à revoir (axe) | 5 | 5 | 0 |
| LCP desktop / mobile (ms) | 140 / 928 | 52 / 940 | 32 / 248 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Clavier : focus invisible / focus absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts de tabulation / piégé | 12 / non | 12 / non | 3 / non |
| Survol : couleur seule | 3 (h-02, h-04, h-07) | 2 (h-05, h-06) | 0 |
| Survol : éléments recouverts | 0 | 0 | 0 |
| Survol : pas de changement | 1 (h-05) | 2 (h-03, h-04) | 2 (h-01, h-02) |

Détail des cibles de survol « couleur seule » : accueil — « Demander un rendez-vous », « Karl Steinier Avocat associé », « Rendez-vous » ; /matieres/ — « Rendez-vous », « Appeler ».

Note : la mesure de FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les LCP mobiles sont mesurés à 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`)

7 pages explorées. Plus lourde : `/wallaw/portfolio/avocats/` (~198 KB ; 4 HTML, 6 JS gz, 6 CSS gz, 95 polices, 88 images).
Résultat : **0 FAIL, 4 WARN**. Détail des WARN : voir le journal `.logs/wallaw-portfolio-revue2-audit.log`.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh wallaw portfolio`)

Aucune ligne ALERTE, « à juger » ni « montant sur ».
Sorties relevées :
- 7 pages.
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/wallaw/portfolio/404.html
- § 9 (extraits, sans indicateur) : « …ation Diplôme d'études spécialisées en droit international et européen », « …pte sa pratique.Sa mission est garantie par l'Ordre professionnel auquel il… », « …: son indépendance et son intégrité garantissent l'efficacité de son interventio… » (une ligne du dernier extrait contient un caractère de remplacement `�`).

## Incidents d'outillage (faits)

- `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré », erreurs Errno 2). Les planches ont été produites avec la disposition par défaut (1920 px de large ; 19 images pour home, /matieres/ et 404 racine, 8 pour 404-site).
- Le crawl inclut la 404 racine de `dist/` (`/__shoot-missing-page-…`) : ignorée ici.

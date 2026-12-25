# QA revue 2 : huet-duvivier / portfolio (avocat-v3)

Build : `dist/huet-duvivier/portfolio/`, 13 pages, sans erreur (journal `.logs/huet-duvivier-portfolio-revue2-build.log`).
Serveur : port 5355, arrêté après les captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/huet-duvivier/portfolio/` | `.shots-huet-duvivier-portfolio-revue2/home/` | `.shots-huet-duvivier-portfolio-revue2/home/planche.png` |
| Matières `/matieres/` | `.shots-huet-duvivier-portfolio-revue2/huet-duvivier-item/` | `.shots-huet-duvivier-portfolio-revue2/huet-duvivier-item/planche.png` |
| 404 du site `404.html` | `.shots-huet-duvivier-portfolio-revue2/404-site/` | `.shots-huet-duvivier-portfolio-revue2/404-site/planche.png` |

La 404 racine (`.shots-huet-duvivier-portfolio-revue2/404/`) appartient à `dist/` (restaurants) et est ignorée.

Contrôle v3 : les planches de l'accueil et de Matières sont lues, aucune page d'erreur du navigateur. Les captures sont valides.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Débordement X (desktop / mobile) | LCP desktop / mobile (ms) | CLS desktop / mobile | Éléments cachés / petites cibles |
|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | non / non | 76 / 996 | 0 / 0 | 0 / 0 |
| Matières | 0 | 0 | non / non | 120 / 1000 | 0 / 0 | 0 / 0 |
| 404 site | 0 | 0 | non / non | 80 / 996 | 0 / 0 | 0 / 0 |

- Hauteur accueil : 3281 px desktop, 4298 px mobile. Fps au défilement : 60 (pire trame 17 ms) sur les trois pages.
- Titres (h1) : « Avocats Huet-Duvivier / avocates à Namur » ; « Matières » ; « Page introuvable ».
- Titres de page : « Avocats Huet-Duvivier | Avocates à Namur », « Matières | Avocats Huet-Duvivier », « Page introuvable | Avocats Huet-Duvivier ».
- Animation d'attente (idleMotion) : false sur les trois pages.
- Axe, focus clavier : captures `k-*.png` et `h-*.png` présentes dans `404-site/` ; aucune violation axe relevée dans les lignes extraites.

## Audit (`.logs/huet-duvivier-portfolio-revue2-audit.log`)

- 12 pages crawlées.
- Page la plus lourde : `/huet-duvivier/portfolio/`, ~200 Ko ; HTML 5, JS 24 (gz), CSS 6 (gz), polices 90, images 75.
- Résultat : **0 FAIL, 6 WARN**.

## Contrôle métier (`.logs/huet-duvivier-portfolio-revue2-metier.log`)

- ALERTE préférentiel (annuaire de la personne ?) : lien « Famille et patrimoine » dans « Matières préférentielles : Responsabilité, assura… » sur le pied de page de la page de détail. À juger.
- pied KYW : surcharge de taille ≥ 17 px (`font-size:1.0625rem`). À juger.
- Liens 200 : `avocats.be/aide-juridique`, `avocats.be/deontologie` ; code de déontologie lié sur 13 pages.
- Polices tierces : 0. Mentions : protection des données présente. 404 du site : `dist/huet-duvivier/portfolio/404.html`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/huet-duvivier/portfolio/matieres/circulation-routiere/`
- `/huet-duvivier/portfolio/matieres/prejudice-corporel/`
- `/huet-duvivier/portfolio/matieres/responsabilite-civile/`
- `/huet-duvivier/portfolio/matieres/responsabilite-medicale/`
- `/huet-duvivier/portfolio/matieres/famille-et-patrimoine/`
- `/huet-duvivier/portfolio/mentions/`
- `/huet-duvivier/portfolio/rendez-vous/`

## Lignes FAIL

Aucune.

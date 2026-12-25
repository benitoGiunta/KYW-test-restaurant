# QA build : bouvier-avocats / portfolio (avocat-v3)

Build : `scripts/build-site.mjs`, exit 0, 9 pages construites, sortie dans `dist/bouvier-avocats/portfolio/`.
Serveur de contrôle : `dist` sur port 4655, arrêté après les captures. Aucune page d'erreur navigateur dans les planches.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-bouvier-avocats-portfolio-build/home/` | `.shots-bouvier-avocats-portfolio-build/home/planche.png` |
| Matières `/matieres/` | `.shots-bouvier-avocats-portfolio-build/bouvier-avocats-item/` | `.shots-bouvier-avocats-portfolio-build/bouvier-avocats-item/planche.png` |
| 404 du site `/404.html` | `.shots-bouvier-avocats-portfolio-build/404-site/` | `.shots-bouvier-avocats-portfolio-build/404-site/planche.png` |

La 404 racine de `dist/` (restaurants) est ignorée. Elle ne concerne pas ce site.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe (serious) | CLS desktop / mobile | LCP desktop / mobile | Débordement | Éléments cachés | Focus clavier |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (0) | 0,001 / 0 | 72 ms (p) / 1088 ms (p) | aucun | 0 | 12 arrêts, sans anomalie |
| Matières | 0 | 0 | 0 (0) | 0,001 / 0 | 132 ms (h1) / 992 ms (p.lead) | aucun | 0 | 12 arrêts, sans anomalie |
| 404 site | 0 | 0 | 0 (0) | 0,001 / 0,001 | 120 ms (h1) / 1008 ms (span) | aucun | 0 | 12 arrêts, sans anomalie |

Axe « needs review » (contraste à vérifier, non bloquant) : accueil 24, matières 5, 404 6.
Les FPS desktop sont ceux d'un GPU logiciel headless : non significatifs.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 20

Poids le plus lourd : `/bouvier-avocats/portfolio/avocats/` (~891 Ko), 785 Ko d'images.

## Contrôle métier (`agents/avocat/v3/controle-metier.sh`)

- ALERTE préférentiel (annuaire de la personne ?) : sur la page Matières, plusieurs matières sont en « Matières préférentielles » (ex. « Droit du bail », « Faillites et liquidations », « Droit familial », « Droit pénal », « Droit d'entreprise »). À juger.
- Mentions : protection des données présente.
- Pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem` / `font-size:1.0625rem`).
- Liens externes en 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`.
- Code de déontologie lié sur 9 pages.
- Polices tierces : 0. 404 du site : `dist/bouvier-avocats/portfolio/404.html`.
- §9 : trois lignes de formation (UCLouvain, ULB) à vérifier par rapport aux sources.

Lignes « à juger » et « montant sur » : aucune dans cette sortie.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/avocats/`
- `/contact/`
- `/faq/`
- `/honoraires/`
- `/mentions/`
- `/rendez-vous/`

Le crawl a capturé l'accueil, `/matieres/` et la 404 du site uniquement.

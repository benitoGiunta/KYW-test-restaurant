# QA revue 2 — bouvier-avocats / portfolio (avocat-v3)

Build : `scripts/q.sh bouvier-avocats-portfolio-revue2-build` exit 0 (9 pages, `dist/bouvier-avocats/portfolio/`).
Serveur : port 4655, journal « serving », arrêté après les captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bouvier-avocats/portfolio/` | `.shots-bouvier-avocats-portfolio-revue2/home/` | `.shots-bouvier-avocats-portfolio-revue2/home/planche.png` |
| Matières `/matieres/` | `.shots-bouvier-avocats-portfolio-revue2/bouvier-avocats-item/` | `.shots-bouvier-avocats-portfolio-revue2/bouvier-avocats-item/planche.png` |
| 404 du site `404.html` | `.shots-bouvier-avocats-portfolio-revue2/404-site/` (2 PNG, pas de mobile) | `.shots-bouvier-avocats-portfolio-revue2/404-site/planche.png` |

La 404 racine (`.shots-bouvier-avocats-portfolio-revue2/404/`) est ignorée (dist/ racine, pas le site).
Planches : aucune page d'erreur du navigateur dans les captures d'accueil et de matières.

## Chiffres (report.json)

| Mesure | Accueil | Matières |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0, contraste à revoir 24) | 0 (serious 0, contraste à revoir 5) |
| CLS desktop / mobile | 0,001 / 0 | 0,001 / 0 |
| LCP desktop / mobile (ms) | 164 / 1176 | 112 / 1016 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 |
| Texte caché (reduced-motion) | 0 | 0 |
| Clavier : focus invisible / sans focus visible / saut en premier / bloqué | 0 / 0 / non / non | 0 / 0 / non / non |
| Arrêts de tabulation | 12 | 12 |
| FPS scroll mobile | 61 | 60 |

## Audit (`audit.mjs`)

8 pages explorées. 0 FAIL, 21 WARN. Page la plus lourde : `/avocats/` (~891 KB).

## Contrôle métier

- ALERTE préférentiel (annuaire de la personne ?) : sur la page Matières, plusieurs listes « Matières préférentielles » associent un avocat à une matière (ex. « Droit du bail », « Faillites et liquidations », « Droit familial / Droit pénal »). À juger.
- §9 : mentions de formation (« CLouvain 1991-1992 : licence de spécialisation en droit économique, UCLouvain », « 1992-1993 : licence … droit fiscal, ULB (distinction) », « … droit économique et des assurances »). Montant sur : à juger, ces intitulés doivent correspondre à la source.
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem` / `font-size:1.0625rem`). À juger.
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`. Code de déontologie lié sur 9 page(s). Polices tierces : 0. Mentions : protection des données présente.
- 404 du site : `dist/bouvier-avocats/portfolio/404.html`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

`/contact/`, `/faq/`, `/honoraires/`, `/mentions/`, `/rendez-vous/`, `/avocats/`.

# QA revue3 : bouvier-avocats / portfolio (avocat-v3)

Build : `dist/bouvier-avocats/portfolio/` OK (9 pages, exit 0). Serveur statique port 4655, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `.shots-bouvier-avocats-portfolio-revue3/home/` | `.shots-bouvier-avocats-portfolio-revue3/home/planche.png` |
| Matières (`/matieres/`) | `.shots-bouvier-avocats-portfolio-revue3/bouvier-avocats-item/` | `.shots-bouvier-avocats-portfolio-revue3/bouvier-avocats-item/planche.png` |
| 404 du site (`/404.html`) | `.shots-bouvier-avocats-portfolio-revue3/404-site/` | `.shots-bouvier-avocats-portfolio-revue3/404-site/planche.png` |

La 404 racine (`.shots-bouvier-avocats-portfolio-revue3/404/`) est celle de `dist/` (restaurants) et est ignorée.
Planches : les planches (1920 px de large) sont produites, mais `planche.py` a ignoré `--colonnes` et `--largeur` (ses messages « ignoré 4 » et « ignoré 480 »). Les planches ont donc une mise en page par défaut.
Lecture des planches : aucune page d'erreur du navigateur (pas de ERR_CONNECTION_REFUSED ni de page blanche) sur l'accueil, la matières et la 404 ; le serveur n'est pas mort pendant le shoot.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | LCP mobile | LCP desktop | CLS mobile | CLS desktop | Débordement | Cibles trop petites | Focus visible absent | Hover sans changement |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 1068 ms | 88 ms | 0 | 0,001 | non | 0 | 0 | 2 |
| Matières | 0 | 0 | 0 | 1080 ms | 84 ms | 0 | 0,001 | non | 0 | 0 | 1 |
| 404 site | 0 | 0 | 0 | 1024 ms | 88 ms | 0,001 | 0,001 | non | 0 | 0 | n/a |

Autres mesures (accueil, matières) : FPS desktop 60, FPS mobile 60, `movingReduced` faux, pas de lien d'évitement en premier, éléments cachés réduits 0, focus invisible 0. Éléments « color-only » : 2 sur l'accueil, 2 sur la matières.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 21 WARN**.
- Poids de la page la plus lourde : `/avocats/` ~891 KB (html 4, JS 6 gz, CSS 6 gz, polices 90, images 785).

## Contrôle métier (`controle-metier.sh`)

- Périmètre : 8 pages.
- `lien 200` : https://avocats.be/aide-juridique, https://avocats.be/deontologie.
- Code de déontologie lié sur 9 page(s).
- Polices tierces : 0.
- 404 du site : `dist/bouvier-avocats/portfolio/404.html`.
- ALERTE préférentiel (annuaire de la personne ?) : 3 lignes (matières « Droit du bail », « Faillites et liquidations », « Droit familial/Droit pénal » ; la liste contient des matières préférentielles suivies de noms).
- À juger (§9) : 3 lignes sur la formation (« CLouvain1991-1992 : licence de spécialisation en droit économique, UCLouvain », « 1992-1993 : licence de spécialisation en droit fiscal, ULB (distinction) », « 1992-1993 : licence de spécialisation en droit économique et des assurances »).
- Mentions : protection des données présente.
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/avocats/`
- `/contact/`
- `/faq/`
- `/honoraires/`
- `/mentions/`
- `/rendez-vous/`

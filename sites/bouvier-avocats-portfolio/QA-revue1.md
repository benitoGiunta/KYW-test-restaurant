# QA revue 1 : bouvier-avocats / portfolio (avocat-v3)

Build : `sites/bouvier-avocats-portfolio` → `dist/bouvier-avocats/portfolio/` (rc 0, 9 pages).
Serveur : port 4655 (arrêté après contrôle).

## Captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bouvier-avocats/portfolio/` | `.shots-bouvier-avocats-portfolio-revue1/home/` | `.shots-bouvier-avocats-portfolio-revue1/home/planche.png` |
| Matières `/matieres/` | `.shots-bouvier-avocats-portfolio-revue1/bouvier-avocats-item/` | `.shots-bouvier-avocats-portfolio-revue1/bouvier-avocats-item/planche.png` |
| 404 du site `/404.html` | `.shots-bouvier-avocats-portfolio-revue1/404-site/` | `.shots-bouvier-avocats-portfolio-revue1/404-site/planche.png` |
| 404 racine (restaurants, ignorée) | `.shots-bouvier-avocats-portfolio-revue1/404/` | `.shots-bouvier-avocats-portfolio-revue1/404/planche.png` |

Contrôle visuel : les planches Accueil et Matières montrent des pages rendues (pas de page d'erreur navigateur).

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | CLS (bureau / mobile) | LCP (bureau / mobile) | Débordement X | Éléments cachés (GL) | Petites cibles |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0,001 / 0 | 176 ms (p) / 1036 ms (p) | non / non | 0 | 0 |
| Matières | 0 | 0 | 0 | 0,001 / 0 | 184 ms (h1) / 1172 ms (p.lead) | non / non | 0 | 0 |
| 404 du site | 0 | 0 | 0 | 0,001 / 0,001 | 68 ms (h1) / 1024 ms (span) | non / non | 0 | 0 |

Hauteur de page : Accueil 3435 px (bureau) / 4609 px (mobile) ; Matières 4893 / 7297 px.
Clavier (parcours Tab) : ordre de focus présent (liens « Aller au contenu », Accueil, Matières, Le cabinet, Questions, Honoraires…).

## Audit

- Résumé : **0 FAIL, 20 WARN** (8 pages crawlées, page la plus lourde `/avocats/` ~891 KB).
- WARN principaux : phrases répétées 2 fois sur l'accueil (« Je dois me rendre au tribunal », « Mon locataire ne paye pas ses loyers », « Je veux me mettre en faillite », etc.).

## Contrôle métier

Sortie de `agents/avocat/v3/controle-metier.sh bouvier-avocats portfolio` (journal `.logs/bouvier-avocats-portfolio-revue1-metier.log`) :

- ALERTE préférentiel (annuaire de la personne ?) : sur la page Matières, les blocs « Matières préférentielles » (Droit du bail, Faillites et liquidations, Droit familial, Droit pénal) sont à juger.
- §9 : lignes de formation citant des diplômes (UCLouvain 1991-1992, ULB 1992-1993, mention « distinction ») : montant sur les diplômes, à juger.
- pied KYW : surcharge de taille ≥ 17 px (font-size .75rem / 1.0625rem) : à juger.
- Liens externes : avocats.be (aide juridique, déontologie) répondent 200 ; code de déontologie lié sur 9 pages.
- Mentions : protection des données présente. Polices tierces : 0. 404 du site : `dist/bouvier-avocats/portfolio/404.html`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Pages construites non shootées : `/avocats/`, `/contact/`, `/faq/`, `/honoraires/`, `/mentions/`, `/rendez-vous/`.

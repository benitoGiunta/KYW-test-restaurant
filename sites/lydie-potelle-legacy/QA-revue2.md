# QA revue2 : lydie-potelle / legacy (avocat-v3)

Serveur : `serve.mjs dist` port 6007 (arrêté ensuite). Build : OK (11 pages, `dist/lydie-potelle/legacy/`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/lydie-potelle/legacy/` | `.shots-lydie-potelle-legacy-revue2/home/` | `.shots-lydie-potelle-legacy-revue2/home/planche.png` |
| À propos `/a-propos/` | `.shots-lydie-potelle-legacy-revue2/lydie-potelle-item/` | `.shots-lydie-potelle-legacy-revue2/lydie-potelle-item/planche.png` |
| 404 du site `404.html` | `.shots-lydie-potelle-legacy-revue2/404-site/` (desktop seulement, pas de report.json) | `.shots-lydie-potelle-legacy-revue2/404-site/planche.png` |

La 404 de la racine `dist/` (restaurants) n'est pas traitée, conformément à la consigne.
Contrôle v3 : les planches de l'accueil et de l'à propos montrent des pages réelles, aucune page d'erreur du navigateur. Pas de relance du serveur.

## Chiffres (report.json, accueil / à propos)

| Indicateur | Accueil | À propos |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0, contrastNeedsReview 0) | 0 (serious 0, contrastNeedsReview 0) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 68 / 1236 (élément : img) | 40 / 1004 (élément : img) |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments cachés (cibles tactiles petites) desktop / mobile | 0 / 0 | 0 / 0 |
| Clavier : focus invisible, focus bloqué, lien d'évitement en premier | aucun / non / non | aucun / non / non |

Les 404 : `404-site/` n'a pas de report.json ; seules les captures desktop existent (d-00 à d-07, k-01 à k-04).

## Audit (`audit.mjs`)

- 10 pages crawlées, page la plus lourde : ~325 KB.
- FAIL : 0
- WARN : 3
  - `/lydie-potelle/legacy/` : phrase répétée 2 fois, « Rue Galliot 15, boîte 5, 5000 Namur »
  - site : pas de robots.txt
  - site : pas de sitemap

## Contrôle métier (`agents/avocat/v3/controle-metier.sh`)

- Liens : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200
- Code de déontologie lié sur 11 page(s)
- Polices tierces : 0
- 404 du site : `dist/lydie-potelle/legacy/404.html`
- ALERTE / à juger / montant sur : aucune ligne ALERTE. Lignes à juger :
  - §9 : « la demande d'expertises : choix des experts, coordination des évaluations et utili… »
  - §9 : « ster en droit à finalité spécialisée en gestion, ULiège (2020) »
  - §9 : « te"> Master en gestion à finalité spécialisée en droit, ULiège (2019) Ma… »
  - Mentions : protection des données présente
  - pied KYW : surcharge ≥ 17 px (font-size 1.0625rem)

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/contact/`
- `/domaines-dexpertise/`
- `/expertise/droit-circulation-routiere/`
- `/expertise/reparation-du-dommage/`
- `/expertise/droit-responsabilite/`
- `/expertise/droit-assurances/`
- `/faqs/`
- `/mentions-legales/`

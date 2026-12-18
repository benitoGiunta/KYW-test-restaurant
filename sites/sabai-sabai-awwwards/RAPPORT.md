# Thaï Café Forest (sabai sabai) : variante awwwards
**Concept** : « sabai sabai », un temps plein puis un temps doux, poser les choses doucement. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL, décision de concept). Base `/sabai-sabai/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/sabai-sabai-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : pas d'outil Agent en session, donc pas de critique indépendant ni de passe jury. Aucune note inventée. Le QA repose sur `report.json` et `audit.txt`.

## Mesures (passe finale, serveur de production, `.shots/`)
| Page | LCP mobile (ms) | CLS | settledMs | FPS bureau / mobile | axe sérieux | débordement | console / échecs |
|---|---|---|---|---|---|---|---|
| Accueil | 2292 | 0 | 4449 | 60 / 60 | 0 | non | 0 / 0 |
| Histoire | 880 | 0 | 3858 | 60 / 60 | 0 | non | 0 / 0 |
| Réservation | 860 | 0 | 2244 | 60 / 60 | 0 | non | 0 / 0 |
| 404 (`404.html`) | 896 | 0 | 4629 | 60 / 60 | 0 | non | 0 / 0 |

Carte : mesurée par l'agent captures (LCP mobile 2116, 0 erreur) ; la correction du h2 « Desserts » ne touche que le titre (audit 0 FAIL).
Audit final : 0 FAIL, 1 WARN (« no sitemap » : faux positif sous `base`, `sitemap-index.xml` présent). Poids : page 962 Ko, JS 61 Ko gz, polices 40 Ko. Réduit : hiddenText 0, moving false. Clavier : aucun focus invisible, pas de piège. `idleMotion` true. `noHoverChange` vide ; 1 `colorOnly` sur l'histoire et 1 sur l'accueil (liens utilitaires, acceptés). Pas de loader (`loaderMs` null).

## Corrections de la phase 3
- h1 « sabai sabai » et h2 « Desserts Desserts » (FAIL audit) : préfixe `sr-only` au h1 d'accueil et de la 404 ; le h2 n'affiche plus le service quand il est identique à la catégorie. Vérifié : audit 0 FAIL.
- Axe `label-content-name-mismatch` (marque de l'en-tête) : aria-label « sabai sabai, Thaï Café Forest, accueil ». Vérifié : 0 violation.
- Axe `color-contrast` de la 404 (note du pied KYW) : absent de la mesure finale de `404.html` ; le constat venait de la réponse brute de `serve.mjs`.
- Image OG : recomposée avec `--wait 6000` (la précédente montrait « saba » coupé en pleine animation) ; nom et plat lisibles.

## Points non résolus
- [Jury] aucune notation indépendante : à faire par un critique neuf avec l'outil Agent.
- [Mesure] `skipLinkFirst` false : faux positif connu (lire `keyboard.stops[0]`).
- [Mesure] `contrastNeedsReview` (3 à 6 par page) non relus à l'œil ; carte non re-shootée en entier.

## Placeholders et hypothèses (à remplacer par le client)
Aucun contenu fictif, `placeholder: true` sans objet. Hypothèses : le restaurant est Thaï Café Forest ; téléphone 02 888 80 80 = numéro central de l'enseigne (à confirmer) ; fondateurs et dates issus de la presse (à confirmer) ; aucune photo de salle, de façade ni de personne ; photos de studio de l'enseigne, crédit « Photos : Thaï Café » ; pas de GPS, plan par recherche d'adresse ; boissons non reprises.

## Décisions de théâtre
Pas de loader, pas de GL. Rideau orange de transition, paires deux temps, repos animé. Accessoire retiré : non fait (pas de passe jury).

## Leçons structurelles
Voir `data/usage/test-4/lecons-proposees/sabai-sabai.md`.

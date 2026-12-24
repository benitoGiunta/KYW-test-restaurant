# Cabinet d'avocat Yves Printz : variante awwwards
**Concept** : « La même farde » (un seul avocat, des intercalaires qui s'empilent). **Stack** : Astro 5, GSAP, Lenis, sans OGL. Base `/yves-printz/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/yves-printz-awwwards`, puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores jury : Self-score, non indépendant (outil Agent absent)
| Critère | Score | Preuve |
|---|---|---|
| Design | 7,5 | farde verte et serif tenus sur les 7 pages |
| Usability | 8 | téléphone au premier écran mobile, axe 0, cibles corrigées |
| Creativity | 7 | la pile d'intercalaires porte seule l'idée |
| Content | 7,5 | données du cabinet, conditions d'honoraires complètes |
| Sem/SEO, A11y, WPO, Responsive, Markup | 8 | audit 0 FAIL, LCP 884 ms, CLS 0, aucun débordement |
| Animations | 7,5 | 60 FPS, mouvement réduit respecté |

Critique pondéré environ 7,6 (auto-notation : aucune estimation jury fiable).

## QA de la phase 3 (corrigé)
- Lien d'évitement visible au repos sur ordinateur et mobile (il recouvrait des titres) : règle de engine.css surchargée.
- Liens isolés sous 44 px (e-mail, plan, honoraires, parcours) : classe `.lien--seul`.
- Marque et numéros de téléphone sans retour au survol : soulignement.
- Formulaire collé au titre « Écrire au cabinet » : marge ajoutée.

## Mesures
LCP mobile 884 ms, CLS 0, loader aucun, settled 2325 ms, FPS 60/60, axe 0 sérieux, aucun débordement, idleMotion true, audit 0 FAIL / 1 WARN (sitemap, faux positif sous base).
Faux positifs : reduced.hiddenText 1 (étiquette vide du rideau de transition), skipLinkFirst false (le premier arrêt est « Aller au contenu »). colorOnly : liens texte, le soulignement s'épaissit aussi.

## Points non résolus
- [créativité] Aucun critique indépendant : à noter avec `/jury` en session qui dispose de l'outil Agent.
- [captures] Sur une capture pleine page, les matières montrent un grand aplat vert : effet des feuilles collantes, absent au défilement réel.
- Image OG et favicon repris de la phase 1, non revérifiés à l'œil.

## Placeholders et hypothèses (à confirmer par le cabinet)
- Aucun placeholder ni contenu inventé ; seule la mention du pied KYW est illustrative.
- Le taux horaire (100 € HTVA, indexable) et les frais datent d'une publication d'environ 2021 : montant actuel non vérifié.
- Lien déontologie : racine d'avocats.be.

## Décisions de théâtre
Pas de loader, de GL ni de follower ; hero immobile, le mouvement vit dans la farde. Aucun accessoire retiré en phase 3.

## Leçons structurelles
Recopiées dans data/usage/avocats-1/lecons-proposees/yves-printz.md.

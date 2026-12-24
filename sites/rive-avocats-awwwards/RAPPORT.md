# Rive Avocats : variante awwwards
**Concept** : « D'une rive à l'autre », la page est une rivière à traverser, de votre situation à la réponse. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (la ligne d'eau est un tracé SVG). Base `/rive-avocats/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/rive-avocats-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores (auto-notation : Self-score, non indépendant, une seule passe, aucun critique neuf disponible)
| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | nom plein cadre et duo (`public/og.jpg`), arches ; pages intérieures plus sages (honoraires, mentions) |
| Usability (30 %) | 8,5 | appels au premier écran à 390 et 1280x720, menu, 0 petite cible sur l'accueil |
| Creativity (20 %) | 7 | eau, rideau, pont : cohérents mais discrets |
| Content (10 %) | 8 | textes du cabinet seuls |
| Sem/SEO, A11y, WPO, Responsive, Markup | 8 | audit 0 FAIL, pas de débordement, LCP 2156 ms |
| Animation | 7 | dérive, rideau, pont scrubbé |

Pondéré 7,7 ; estimation jury « environ 8,8 » (critique + 1,1), peu fiable car non indépendante. Les critères de sortie « 8 partout » et « deux passes par un critique neuf » ne sont pas remplis.

## Mesures (accueil, `.shots/home/report.json`)
LCP mobile 2156 ms (`p.chapo`), CLS 0, settledMs 2364, 60 FPS desktop et mobile, 0 erreur console, 0 requête en échec, noHoverChange vide, smallTargets vide, texte masqué en réduit 0, colorOnly h-03 « Droit de la famille » et h-04 « Rive Avocats » (le soulignement turquoise de la marque est visible à l'œil). Audit : 0 FAIL, 2 WARN. Aucun tiret cadratin dans le HTML ; grep déontologie § 9 vide.
Mesures prises avant le retrait final de l'influence du pointeur (rebuild vérifié, pas de nouveau shoot).

## Corrections de la phase 3
Texte des arches rogné par la courbe ; soulignement des liens (engine.css le supprimait, donc survol invisible sur marque, téléphones, e-mails) ; cibles tactiles des liens de texte et des e-mails ; saut h1 vers h3 sur rendez-vous ; image OG régénérée avec la vraie police.

## Points non résolus
- [audit] « Me Juliette Richir et Me Violaine Velle » répété 3 fois sur matières : attribution factuelle par matière, conservée.
- [audit] « no sitemap » : faux positif sous `base`, `sitemap-index.xml` est dans `dist/`.
- [cibles] e-mails de cabinet et mentions agrandis après la dernière capture ciblée de ces pages : non revérifiés à l'œil.
- [jury] pas de critique indépendant.

## Placeholders et hypothèses (à remplacer par le client)
Aucun placeholder. Pas de photo pour Rosalie Dognies, Lisa Signore et Marie-Frédérique Biernaux (initiales). Numéro BCE publié pour Me Rosalie Dognies seulement : à compléter pour les autres avocates. Autres hypothèses de contenu : DESIGN.md.

## Décisions de théâtre
Pas de loader (personne pressée), pas de GL, repos : dérive de la ligne d'eau. Accessoire retiré : inclinaison du courant par la position du pointeur.

## Leçons structurelles
Une, dans `data/usage/avocats-1/lecons-proposees/rive-avocats.md`.

# Englebert (avocat, Namur) : variante awwwards

**Concept** : « le trait qui se lève » (le mot couvert à l'encre, puis découvert sur sa bande orange).
**Stack** : Astro 5 + GSAP + Lenis, sans OGL ni loader. Base `/englebert-law/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/englebert-law-awwwards`, puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4400`.

## QA (phase 3, 24/12/2026)

Corrigé, chaque point vérifié par capture ou mesure Playwright ciblée :
- Matières au téléphone : la photo de la procédure recouvrait le texte (`grid-row:1` en ligne, appliqué aussi en une colonne). L'ordre inversé ne vaut plus qu'au-dessus de 800 px.
- Accueil à 1280 x 720 : les boutons passaient sous le premier écran (bas à 749 px, à 581 px après correction).
- Cibles tactiles : liens dans le texte de 18 à 22 px de haut, zone étendue ; plus aucun lien sous 43 px sur les vues recontrôlées.
- Cabinet : marge entre la citation et la photo de la robe.
- Image OG composée depuis le hero (`public/og.jpg`, 1200 x 630).

## Scores (auto-notation, non indépendante)

Self-score, non indépendant : aucun outil de critique neuf dans cette session, les deux passes jury demandées par le prompt n'ont pas été faites.

| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | planches accueil et matières : typographie et orange tenus ; grands vides sur quelques pages |
| Usability (30 %) | 8 | appel et rendez-vous au premier écran, 0 erreur, 0 débordement |
| Creativity (20 %) | 7 | une seule idée, sobre, sans GL |
| Content (10 %) | 8 | contenu sourcé, doctrine et CV liés |

Pondéré : 7,6. Lecture de l'idée par un critique extérieur : non mesurée.

## Mesures (accueil, shoot après les corrections de mise en page)

LCP bureau 140 ms (h1), téléphone bridé 932 ms (img) ; CLS 0 ; loader aucun ; settled 2351 ms ; 60 FPS bureau et téléphone ; axe 0 violation (16 contrastes « à vérifier », vus à l'oeil sur les captures) ; 0 débordement ; réduit : 0 texte caché, rien ne bouge ; `noHoverChange` vide ; `colorOnly` : nom Englebert et téléphone (soulignement) ; `idleMotion` false (décidé). Audit final : 0 FAIL, 2 WARN (robots.txt et sitemap vus depuis la base : faux positifs, `sitemap-index.xml` présent). Page la plus lourde : matières, environ 503 Ko ; site 2,9 Mo.
Grep déontologie sur `dist/` : « spécialisation(s) » (titres reconnus, sourcés), « garantie » (texte du cabinet sur la procédure), « 100% » (CSS). Robots présent partout, aucun tiret long.

## Points non résolus

- [jury] pas de critique indépendant : lancer `/jury` pour une note neuve.
- [perf] le retrait final du scrub du pied (accessoire) est postérieur au dernier shoot : revérifié par build, audit et capture à 390, pas par un shoot complet.
- [design] 404 : titre plus petit que sur les autres pages.

## Placeholders et hypothèses

Aucun placeholder ni contenu illustratif. À confirmer avec le client : le formulaire ouvre la messagerie (`mailto:`), aucun envoi ; photos créditées © Alexis Haulot, droits de réutilisation à confirmer.

## Décisions de théâtre

Pas de loader, pas de GL, pas de curseur suiveur ; repos immobile (public en situation de stress). Accessoire retiré : le nom du pied découvert au défilement, le moins utile des effets.

## Leçons structurelles

Voir `data/usage/avocats-1/lecons-proposees/englebert-law.md`.

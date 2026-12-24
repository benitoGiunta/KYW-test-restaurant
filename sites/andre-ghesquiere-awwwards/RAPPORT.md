# Julie André et Blaise Ghesquiere, avocats : variante awwwards

**Concept** : « Le seuil », deux avocats, une même porte : la baie de pierres dit qui pratique quelle matière.
**Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun besoin de 3D). Base `/andre-ghesquiere/awwwards/`.
**Lancer** : `scripts/q.sh andre-ghesquiere-awwwards-build pnpm build:site sites/andre-ghesquiere-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 5436`.

## Scores (Self-score, non indépendant)

Notation faite sur les captures et l'audit, sans lancer la skill jury ni de critique neuf.

| Critère | Passe 1 | Passe 2 | Preuve |
|---|---|---|---|
| Design (40 %) | 7,6 | 7,8 | jambage du « g » de « légales » rétabli ; pages intérieures sobres |
| Usability (30 %) | 7,8 | 8,3 | liens de texte soulignés ; téléphone et adresse au premier écran de 320 à 1366 px |
| Creativity (20 %) | 7,8 | 7,8 | la baie à deux côtés est propre au cabinet, peu présente hors de l'accueil |
| Content (10 %) | 7,8 | 7,8 | faits sourcés ; explications de matières génériques |
| Sém./SEO, Anim., A11y, WPO, Responsive, Markup | | 8,5, 7,8, 8,5, 8,5, 8,5, 8 | audit 0 FAIL, axe 0, LCP mobile 2,0 s, 0 débordement |

Pondéré : 7,7 (passe 1), 7,9 (passe 2). Estimation jury : environ 9,0 (critique + 1,1), peu fiable sur une auto-notation.
Lecture de l'idée : non testée par un critique extérieur.
Sous 8 : Design, Creativity, Content, Anim. Pour monter : prolonger la baie sur la page Cabinet et les matières ; textes de matières rédigés par le cabinet.

## QA (passe finale)

- Audit : 0 FAIL, 2 WARN (« no robots.txt », « no sitemap ») : faux positifs sous base ; `sitemap-index.xml` est présent et le meta noindex est sur chaque page.
- Contrôle métier : aucune ligne ALERTE ; liens déontologie et aide juridique en 200 ; 0 police tierce.
- Couples avocat et matière de la page Matières : 8 matières conformes à `donnees.json`.
- LCP mobile 2032 ms (accueil), CLS mobile 0,005, loader aucun, settledMs 2,2 à 2,7 s, 60 i/s, axe sérieux 0, débordement 0.
- Formulaire : JS coupé, bouton désactivé et aucune navigation ; avec JS, « Zoé & fils » correctement encodé dans le `mailto:`.
- Clavier : lien d'évitement premier arrêt, hors écran sans focus. `skipLinkFirst: false` est un faux négatif (libellé français) ; sa présence au milieu des captures pleine page est un artefact.
- `colorOnly` (marque, téléphone de l'en-tête) : soulignement et fond d'accent vérifiés. `idleMotion: false` : immobilité voulue (DESIGN.md).
- Corrections de cette phase : liens de texte soulignés (le survol de l'e-mail ne changeait rien), jambages des titres masqués, phrase redondante des Mentions.
- Non repris après correction : shoot et mesures complets (les corrections sont du CSS et une phrase). `og.png` inchangé (hero inchangé).

## Points non résolus

- [Creativity] pages intérieures : la signature s'y réduit aux blocs de noms.
- [Content] matières : information générale en droit belge, à relire par le cabinet.
- [Usability] l'adresse e-mail dépend de la messagerie du visiteur (pas de serveur).

## Placeholders et hypothèses (à confirmer par le cabinet)

Aucun placeholder sur le site. Hypothèses retenues :
- Adresse 343 boîte 4 (BCE, annuaire) et non 317 (site actuel).
- Médiation agréée affichée en « matière familiale » seulement (annuaire) ; civile et commerciale non affichées.
- GSM de Me Ghesquiere : 0475 (site) et non 0495 (BCE).
- Mandats non datés non publiés. Pas de page Honoraires (rien de publié).
- La porte en photo n'est ni nommée ni située.
- Assurance RC, numéro de TVA : non publiés.

## Leçons structurelles

Une ligne dans `data/usage/avocats-2/lecons-proposees/andre-ghesquiere.md`.

# THALES Namur : variante awwwards

**Concept** : la figure de Thalès, trois parallèles qui classent les demandes. **Stack** : Astro 5 + GSAP + Lenis (OGL non : des aplats suffisent). Base `/davreux-avocats/awwwards/`.

**Lancer** : `scripts/q.sh davreux-avocats-awwwards-build pnpm build:site sites/davreux-avocats-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4521`.

## Scores (auto-notation, non indépendante)
Self-score, non indépendant : la skill jury et le critique neuf n'ont pas été exécutés (pas d'outil Agent, budget de réponses). Estimation sur les captures et les report.json du build.

| Critère | Score | Preuve |
|---|---|---|
| Design | 7,5 | planche accueil : figure et nom ; pages intérieures plus sobres |
| Usability | 8 | téléphone et adresse au premier écran à 390 ; 0 débordement sur 6 pages |
| Creativity | 7,5 | la parallèle est forte sur l'accueil, peu présente ailleurs |
| Content | 7,5 | textes et portraits réels ; ni horaires ni accès publiés |

Pondéré environ 7,6 ; la relecture indépendante reste à faire.

## Mesures
- Accueil, matières, 404 (QA-build.md, avant les deux retouches de la phase 3) : LCP mobile 864 à 928 ms, CLS 0, loader aucun, settledMs 2219 à 2295, 60 FPS, axe 0, texte caché en réduit 0.
- Cabinet, mentions, rendez-vous (captures 1440 et 390) : 0 débordement, 0 erreur console, 0 requête échouée. Axe, clavier et LCP non mesurés sur ces trois pages.
- Ancres, clic réel à 1440 et 390 : ancre distante et ancre locale à 0 px du haut.
- Audit final : 0 FAIL, 4 WARN. Phrases répétées sur /cabinet/ : faits identiques propres à chaque fiche. robots.txt et sitemap : l'audit les cherche à la racine servie ; `sitemap-index.xml` est présent dans le site et lié, le meta noindex est sur chaque page.
- Contrôle métier : lien du code en 200, 0 police tierce, aucune ALERTE. « Expertise immobilière » est un nom de matière du cabinet. Les « % » du grep sont des encodages d'URL.

## Corrections de la phase 3
- Logo de l'en-tête : filet or au survol et au focus (seul survol sans retour).
- Mentions : le cabinet est nommé responsable du traitement (déontologie § 7).

## Points non résolus
- [jury] pas de critique indépendant.
- [repos] `idleMotion` false : un seul balayage borné puis immobilité, voulu (DESIGN.md point 36).
- [clavier] `skipLinkFirst` false : faux négatif, le premier arrêt est « Aller au contenu ».

## Placeholders et hypothèses (à confirmer avec le client)
- Aucun placeholder sur le site ; seule la mention du pied KYW.
- Statut actuel de François Davreux (absent de l'annuaire).
- Graphie Sylvianne ou Sylviane Leprince.
- Barreau : « Namur » sur le site et les fiches, « Namur-Dinant » dans l'annuaire.
- RGPD : la politique du cabinet désigne « votre avocat » comme responsable ; la règle métier désigne le cabinet. Les deux phrases figurent aux Mentions, à valider par le cabinet.
- Horaires, honoraires de Namur, TVA et assureur : non publiés, donc absents.

## Décisions de théâtre
Ni loader ni GL (le numéro doit être visible tout de suite). Repos : un balayage unique. Accessoire retiré : aucun dans cette phase (seul effet de repos : le balayage, qui porte l'idée).

## Leçons structurelles
Voir data/usage/avocats-2/lecons-proposees/davreux-avocats.md.

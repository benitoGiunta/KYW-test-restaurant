# Heger Association : variante awwwards
**Concept** : « Le constat », le site se lit comme un constat amiable à deux colonnes et cases à cocher.
**Stack** : Astro 5, GSAP, Lenis, sans OGL. Base `/avocats-heger/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/avocats-heger-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores (Self-score, non indépendant)
Aucun critique neuf n'a été lancé (outil `Agent` absent) et la skill jury n'a pas été exécutée. Estimation de l'auteur de la QA, sans valeur de jury : Design 7,5, Usability 8, Creativity 7,5, Content 7,5. Pas d'estimation jury.

## Mesures (passe finale)
- LCP mobile 912 ms sur l'accueil (bridé), CLS 0, pas de loader, settledMs 2272, 60 img/s (bureau).
- Axe : 0 violation, aucun débordement, aucune cible trop petite, 0 erreur console, 0 requête échouée.
- Audit : 0 FAIL, 5 WARN (4 phrases répétées réelles sur `/cabinet/` ; « no sitemap » car la racine de QA n'en a pas, `sitemap-index.xml` est bien dans le site).
- `skipLinkFirst` false dans `report.json` alors que « Aller au contenu » est le premier arrêt clavier : faux négatif probable.

## Corrections de la phase 3
- Numéro des matières collé au titre ; virgule rejetée à la ligne après les noms d'avocats.
- Six liens identiques « Appeler au sujet de cette matière » : chacun nomme sa matière.
- Marque et page courante sans état de survol.
- Secrétariat tassé sur mobile ; « échelle ci-contre » fausse sur mobile.

## Points non résolus
- [jury] pas de critique indépendant : relancer `/jury` sur le site servi.
- [mouvement] repos du constat et transition A / B non vérifiés en mouvement réel (captures fixes seulement).
- [captures] après le retrait de la révélation des titres, seuls l'accueil, les matières et les honoraires ont été repris avant ou après ; `/cabinet/`, `/rendez-vous/`, `/mentions/` et 404 datent d'avant ce retrait.

## Placeholders et hypothèses (à confirmer avec le client)
- Aucun placeholder. Seule mention illustrative : celle du pied KYW.
- Nom public « Heger Association » ; adresse BCE ; e-mail du cabinet seulement.
- Classement A / B des situations éditorial ; matières par avocat d'après leurs fiches.
- Perrine Colot et Inès Pierard : initiales, pas de portrait.
- Honoraires repris du site du cabinet avec leurs conditions, quelques formulations adoucies (voir ETAT.md).

## Décisions de théâtre
Pas de loader ni de GL ; premier écran immobile ; accessoire retiré : révélation mot à mot des titres.

## Leçons structurelles
Sans outil `Agent`, la phase 3 ne peut pas obtenir de critique indépendant.

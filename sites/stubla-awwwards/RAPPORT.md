# Cabinet d'avocats STUBLA : variante awwwards

**Concept** : lumière rasante sur des panneaux de boiserie, tirés des moulures du bureau.
**Stack** : Astro 5 + GSAP + Lenis, sans OGL (les ombres CSS suffisent). Base `/stubla/awwwards/`.
**Lancer** : `scripts/q.sh stubla-awwwards-build pnpm build:site sites/stubla-awwwards`, puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4866`.

## QA (construction-3)
Preuves : captures de l'agent « captures » (accueil, matières), captures 390 et 1440 des pages cabinet, honoraires, rendez-vous, mentions et 404, contrôle à 900 px, contrôle métier, audit.

Corrections :
- mentions légales : texte désaligné par rapport au titre ;
- 404 : titre sur trois lignes étroites, boutons soulignés ;
- « : » rejeté en début de ligne (espaces insécables) ; « boîte 1A » insécable ;
- logo d'en-tête sans retour au survol ;
- deux phrases à la voix d'observateur (recrutement, introduction des honoraires).

## Scores (Self-score, non indépendant)
Lecture unique des captures, sans la skill `jury`, sans carte ni deuxième passe : ces notes sont indicatives.

| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7 | panneaux et frise cohérents ; pages intérieures sobres, grands vides sur 404 et honoraires |
| Usability (30 %) | 8 | téléphone et adresse dans l'en-tête, aucun débordement à 390, 900, 1440 |
| Creativity (20 %) | 7 | la lumière se voit peu sur une image fixe |
| Content (10 %) | 7,5 | faits sourcés ; matières aux textes courts |

Pondéré environ 7,35, soit « environ 8,4 » avec la carte (+1,1), à confirmer par un critique neuf. Les notes Sem/SEO, animation, accessibilité, WPO, responsive et markup n'ont pas été attribuées.

## Mesures
- LCP mobile : 860 ms (accueil), 836 ms (matières) ; CLS 0 ; pas de loader ; 60 images/s au défilement (headless). Mesures prises avant les corrections de cette phase.
- axe 0 violation sur les deux pages du crawl ; `reduced.hiddenText` 0, `reduced.moving` non.
- Après corrections : audit 0 FAIL, 5 WARN ; page la plus lourde environ 291 Ko ; JS 6 Ko gz.
- Maj+Tab depuis le pied à 900 et 1440 : aucun focus sous l'en-tête.

## WARN justifiés
- Phrases répétées sur `/matieres/` : deux matières partagent le même avocat avec les mots de sa fiche, et un nom de matière figure dans l'index puis en titre.
- robots.txt et sitemap : attendus à la racine ; le site porte `noindex` et `sitemap-index.xml`.
- `hover.noHoverChange` « Réalisé par » : pied KYW partagé. `colorOnly` : liens et boutons dont l'épaisseur du soulignement ou le fond change.

## Contrôle métier
- « préférentielles » : terme de l'annuaire pour Fatmir Stubla seulement.
- « succès » : honoraire sur résultat, repris en complément de la base, dans le même bloc.
- « expert agréé » : mots exacts du cabinet (à faire confirmer). « experts-comptables », « expert-conseil » : sans objet.

## Points non résolus
- [jury] aucun score indépendant.
- [mesure] pas de nouveau shoot bridé après les corrections (CSS et typographie seulement).
- [index] `pnpm index` non lancé : `dist/index.html` est partagé, à la charge de la publication.

## Placeholders et hypothèses (à confirmer par le client)
Aucun placeholder ; la seule mention illustrative est celle du pied KYW.
- Barreau affiché « Barreau de Namur-Dinant » (annuaire) ; le site du cabinet écrit « barreau de Namur ».
- Agrément « expert agréé » ; intérêt de 10 % et « débours sans TVA » non repris.
- Horaires, montant horaire et déroulé du premier rendez-vous non publiés : sections absentes.

## Décisions de théâtre
Pas de loader (la personne vient appeler), pas de GL, repos de la lumière arrêté après 4,5 s. Aucun accessoire retiré dans cette passe.

## Leçons structurelles
Voir `data/usage/avocats-3/lecons-proposees/stubla.md`.

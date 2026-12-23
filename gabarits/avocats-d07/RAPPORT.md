# Rapport avocats-d07

**Concept.** On choisit ce qui vous arrive, le site range le droit derrière.

## État QA (phase 3)

- Build : 40 pages. Audit : 0 FAIL, 11 WARN (phrases répétées par conception : horaires, assistante, source FAQ ;
  `robots.txt` et sitemap non vus à l'adresse du gabarit).
- Accueil : 0 erreur console, 0 violation axe, pas de débordement, CLS 0 (0,387 avant), LCP mobile 1,2 s.
- Corrigé : décalage de mise en page mobile (les styles de la roue s'appliquent dès la classe `js`, avant le module),
  titres et descriptions trop longs, tiret des horaires.
- La violation de contraste relevée sur la 404 venait de la page 404 servie à la racine pour l'URL sonde, pas de la
  page du gabarit (non revérifié page par page).
- Les captures finales portent sur l'accueil seul.

## Placeholders

Export `placeholders` de `src/data/site.ts` (72 champs `placeholder: true` : fondation, langues, géolocalisation,
titres, e-mails des avocats, etc.). Illustratifs : documents et étapes du rendez-vous.

## Ce qui manque

- Planche à deux contre l'étalon d.law et passe « retire un accessoire » non faites.
- FAQ juridique non datée : à faire relire par le cabinet. Droits des portraits à confirmer.
- Graduations de la roue peu visibles à 1440 px. Menu mobile coupé à droite (défilement horizontal).

## Leçons structurelles

- Un composant transformé par JS doit avoir son état final en CSS sous `html.js` ; sinon le repli sans JS (liste
  complète) s'affiche d'abord et provoque un CLS élevé en réseau lent. La mesure à l'arrêt en desktop ne le montre pas.

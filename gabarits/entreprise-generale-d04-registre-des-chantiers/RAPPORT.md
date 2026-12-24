# d04 · Registre des chantiers : rapport

Concept : tout ce qui a été fait, dans un registre qu'on trie ; la ligne devient la fiche.

## QA (22/12/2026)
- Accueil, services, devis, entreprise, une fiche, 404 : 0 erreur console, 0 requête en échec, axe sans violation,
  CLS 0, pas de débordement, LCP mobile <= 1,8 s. Audit sur URL : 0 FAIL, WARN restants sans objet (robots/sitemap
  vus à la racine, titre répété dans les liens « Au registre »).
- Corrigé : méta-descriptions des fiches trop longues.
- Les 2 contrastes de la « 404 » relevée au build venaient de la 404 générale du dépôt, pas du gabarit.

## Placeholders
- Titres, textes, métiers et phases des 7 réalisations (lus sur les photos, marqués « * »).
- Étapes 1, 3 et 5 de la méthode et aides (marquées « exemple »).

## Ce qui manque (à demander au client)
Communes, surfaces, durées et budgets des chantiers ; paires avant/après confirmées ; accord sur les photos ; avis.
`og.jpg` : photo de chantier héritée du socle, à remplacer pour un autre client.

## Leçons structurelles
- Ne pas mettre `transition:animate` sur `<html>` : les deux pages se superposent.
- Finir les tweens d'entrée par `clearProps` : un `transform` résiduel fait passer des libellés sous l'aperçu.

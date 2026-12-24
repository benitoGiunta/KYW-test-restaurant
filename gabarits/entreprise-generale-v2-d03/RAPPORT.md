# Rapport d03 « Index des réalisations »

Concept : le registre des chantiers ; on ouvre une ligne et ses photos s'écartent sur toute la largeur.

## Contrôle (`qa/controle-heros.json`, 24/12/2026, après révision des heros)
21 pages, **0 FAIL**, 25 WARN, 196 s. Captures : 840 vues, 84 planches, 0 erreur (`qa/captures/captures.json`).

| WARN | Nb | Justification |
|---|---|---|
| page-pauvre | 17 | Les lignes fermées (visibility hidden) ne sont pas comptées ; cahier : ne rien gonfler. |
| cliche-metier | 3 | « Devis gratuit » (accueil, devis) et « 25 ans d'expérience » (entreprise) : faits présents dans les données du client, repris tels quels. |
| phrases-copiees-accueil | 2 | Devis : méthode demandée au cahier ; fiche annexe brique foncée : c'est la ligne ouverte de l'accueil. |
| meta-description-longueur | 1 | 404, 64 caractères : page non indexée. |
| canonical-404 | 1 | Vient du SEO du socle ; page en noindex. |
| image-surdimensionnee | 1 | Service rénovation à 1440 : variante de photo supérieure à la case, coût faible. |

Revue visuelle de la planche de l'accueil (360, 390, 768, 1024, 1440) après la révision : ligne ouverte menée par
annexe-04, accent olive, aucune composition cassée. Les pages intérieures n'ont pas été modifiées par la révision.

## Leçons structurelles
- `garanties` des données arrive dans `site.certifications` (déjà noté dans les leçons).
- FLIP sans `will-change` sur les images, ligne cliquée immobile (déjà noté dans les leçons).

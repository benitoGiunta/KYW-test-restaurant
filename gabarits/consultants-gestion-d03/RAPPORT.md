# Rapport · consultants-gestion-d03

**Concept** : un anneau de neuf arcs, tirés du déroulé de cession publié, se remplit au défilement et se ferme sur le mot « closing ».

## Contrôle (`qa/controle-build.json`, 2026-12-24)
0 FAIL, 4 WARN, 15 pages.

| WARN | Justification |
|---|---|
| `page-pauvre` montage financier (275 mots), conseil financier stratégique (261), transmission familiale (232), reporting (215) | Matière publiée épuisée ; pas de remplissage (charte de véracité). |

## Captures
`qa/captures/` : 15 pages, 0 erreur. Planches relues : accueil (fenêtres et épinglage 1440, 1024, 768), expertises, cession, reporting, études de cas, cabinet, contact, proposition (pleines pages).
- Corrigé en QA : de 1024 à 1279 px, « Études de cas » passait à la ligne et la navigation touchait le logo (aucun FAIL ni WARN). Vérifié à 1024, 1100, 1279 et 1440 ; contrôle relancé. Les captures 1024 de `qa/captures/` datent d'avant ce correctif.
- Artefact : sur les pleines pages mobiles, le bouton fixe apparaît au milieu de la page. La piste d'épinglage de l'accueil peut apparaître en aplat vide ; elle n'est pas visible au défilement.

`apercu.png` : haut de l'accueil à 1440×900, pris après le dernier correctif.

## Leçons structurelles
- Une navigation à cinq liens avec téléphone et action tient mal entre 1024 et 1279 px : à regarder sur la planche 1024.

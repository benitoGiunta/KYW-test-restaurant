# Rapport · consultants-gestion-d01

**Concept** : le grand livre d'une banque d'affaires de province ; l'accueil est le registre filtrable des opérations.

## Contrôle (24/12, `qa/controle-build.json`, recopié dans `controle.json`)
15 pages, 0 FAIL, 2 WARN. Captures : 600 images, 60 planches, 0 erreur (`qa/captures/`). `apercu.png` à jour.

WARN justifiés :
- `phrases-copiees-accueil` (1) : /expertises/cession/ reprend trois intitulés du registre visibles à l'accueil ; le
  cahier veut le registre pré-filtré sur la fiche, c'est la donnée même.
- `canonical-404` (1) : comportement du socle.

## Corrigé en phase 3
Entre 1024 et 1279 px, le nom du cabinet était écrasé à zéro par les cinq liens et les deux actions, sans FAIL :
téléphone replié en « Appeler » sur cette plage, liens resserrés et insécables (mesuré à 1024, 1180, 1280, 1440).

## Leçons structurelles
- Voir `agents/lecons/portfolio-gabarit.md` (transition de vue séquencée, fonction perdue après interruption).

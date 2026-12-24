# Rapport · consultants-gestion-d11 « Cinq atouts »

Concept : la phrase d'atouts du cabinet reste fixe et ses cinq compléments prennent sa fin l'un après l'autre.

## Contrôle (phase 3, essai 1)
`controle-gabarit` sur 15 pages : **0 FAIL**, 5 WARN. Détail : `qa/controle-build.json`.
`capture-gabarit --pages toutes` : 15 pages, 610 captures, 0 erreur. Planches relues : accueil (fenêtres, pleine page,
épinglage 1440 et 1024 de 1/5 à 5/5) et pages intérieures à 1440, 1024 et 390 : aucune composition cassée.
L'aplat vide sous la phrase sur les pleines pages de l'accueil est la piste d'épinglage (artefact de capture).

## WARN justifiés
- `page-pauvre` × 5 : fiches conseil financier stratégique, évaluation, montage financier, reporting, transmission
  familiale (environ 195 à 214 mots). Le cahier (`pages_interieures.fiche.longueur`) veut ces fiches peu
  documentées plus courtes, sans remplissage ; le dossier n'a pas d'autre matière pour elles.

## Points relus
- `data/reperes.ts` développe la matière d'`exemples.json` (repères et questions) en texte générique du métier :
  aucun fait sur le cabinet, aucun chiffre, délai ni promesse.
- Fiches courtes non fondues dans /expertises : 0 FAIL obtenu avec elles.

## Leçons
Rien de structurel nouveau en phase 3 ; `capture-gabarit --pages toutes` dure environ 9 min sous charge (à lancer en
arrière-plan, déjà noté dans les leçons).

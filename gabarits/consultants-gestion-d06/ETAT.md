# ETAT · consultants-gestion-d06

## Phase 1 (structure, contenu, voix) : FAITE le 2026-12-24
- 15 pages, build OK, `controle-gabarit` 0 FAIL, 7 WARN page-pauvre (contenu publié limité, sans remplissage).
- Mesures 1440×900 : h1 72 px, chiffres 53 px, 2 rangées finissent à 898 px, cases 200×267, pas de débordement à 390.
- 5 titres de méthode présents sur /cabinet (grep). `motion` = M2 dans fiche.json.

## Reste
- Phase 2 (opus) : signature. Accroches : `[data-mosaique]`, `.mo > .case--chiffre[data-chiffre="operations"]`,
  `[data-bande] > li[data-chiffre]` (mêmes id : fondation, bureaux, operations, fusacq, expertises).
  L'état actuel (mosaïque + bande l'une sous l'autre) est l'état de mouvement réduit : le garder sans JS.
  À 100 % : bande seule + mosaïque des portraits (masquer alors la bande statique ou y faire voler les cases).
  Mobile : case 28 sur 2 colonnes au passage, sans épinglage. Aucun `data-motion` posé pour l'instant.
- Phase 2b : pages intérieures (déjà complètes en statique).
- Phase 3 : QA, apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- `.case--action` est un `li` avec un lien `.case__lien` (styles dans index.astro) ; `order: -1` sous 640 px.
- Sous 640 px, `.mo` est en rangées auto avec `aspect-ratio: 3/4` par case (la case d'action reste courte).
- Ligne 1-2 de la mosaïque calée sur `.ouverture { min-height }` (≥ 1200 px de large et ≥ 820 de haut) : revérifier après l'épinglage.
- Personne.astro a reçu les props `alt` et `prioritaire`.

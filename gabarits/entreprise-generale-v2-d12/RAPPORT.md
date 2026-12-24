# Rapport · entreprise-generale-v2-d12

Concept : une seule façade en brique à baie cintrée ouvre le site, de la petite fenêtre au plein cadre, entre les
deux moitiés du titre.

## QA phase 3 (essai 1, 24/12/2026)
- `capture-gabarit` : 21 pages, 855 captures, 85 planches, 0 erreur (`qa/captures/`).
- `controle-gabarit` : 0 FAIL, 28 WARN (`qa/controle-build.json`).
- Corrigé : `sizes` des photos étroites (`Figure`, 3 WARN `image-surdimensionnee`) ; légende des rangées
  « Type. Sujet, état » au lieu de « Type, Sujet, état ».

## WARN justifiés
- `page-pauvre` (17) : textes du dossier très courts (4 à 15 mots), aucune réalisation propre à plusieurs services ;
  pas de remplissage.
- `cliche-metier` (9) : « devis gratuit » (une fois par page, dans la méthode) et « 25 ans d'expérience » (rattaché à
  Eric Depasse) sont des faits des données du client.
- `phrases-copiees-accueil` (2) : légendes de la maison cintrée (`actifs.json`) et inclus de la construction neuve,
  données factuelles reprises telles quelles.

## Leçons
- Une photo dont `largeur_max` est sous la largeur de sa case doit recevoir un `sizes` borné à cette largeur.

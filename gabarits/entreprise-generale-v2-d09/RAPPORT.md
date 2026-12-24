# Rapport · entreprise-generale-v2-d09 « Triptyque »

Concept : chaque service est un retable à volets qu'on ouvre pour voir trois de ses propres photos.

## Contrôle (QA, essai 1, étape build)
`controle-gabarit` sur les 21 pages : **0 FAIL, 18 WARN** (`qa/controle-build.json`, copié dans `controle.json`).
Captures de l'accueil (5 largeurs, normal et mouvement réduit) sans erreur : `qa/captures/`. Les pages intérieures ont
été relues à 1440, 768 et 390 (capture de contrôle supprimée ensuite pour le poids).

| WARN | Nb | Justification |
|---|---|---|
| page-pauvre | 12 | 9 fiches, zone, entreprise, toiture-façade : matière absente du dossier, aucune page gonflée. |
| phrases-copiees-accueil | 5 | Légendes de photos et inclus de service, mêmes données, quand le service n'a pas d'autre photo. |
| contraste | 1 | Filtre « Rénovation » de l'index : rendu correct aux captures à 1440, 768 et 390 ; état transitoire probable au moment de la mesure. |

## Corrigé en phase 3
- Cliché « 25 ans d'expérience » (durée qui vieillit) retiré du chapeau de la page Entreprise, remplacé par
  « Une entreprise fondée par » suivi du nom du fondateur.
- Cliché « devis gratuit » de l'étape « Devis » reformulé en « Établi sans frais, clair et détaillé. » (même fait).

## Leçons structurelles
- Un texte de dossier repris tel quel peut contenir un cliché interdit (méthode, expérience en années) : le reformuler
  dans la page qui l'affiche, la donnée restant intacte.

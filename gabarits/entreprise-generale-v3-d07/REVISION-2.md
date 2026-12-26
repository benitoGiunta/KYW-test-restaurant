# Révision 2 · entreprise-generale-v3-d07 « Maison en coupe » (verdict JURY-2, A_REVISER, 6,9)

## Arbitrages
- Consigne du cahier « largeur_max, jamais en grand » avant la demande « photo finie en grand » (F1 n° 9) : la grange
  ouvre sur transformation-03 (état fini) à sa largeur_max de 500 px, en tête de page à droite du titre ; la
  séquence ne garde que le départ et les travaux (chaque photo une fois), cadre borné à 500 px.
- R5 (« CTA sur l'étape de premier échange », `Deroule.astro` du socle) contre « retirer le bouton de devis de
  l'étape 1 » (F2 n° 17) : R5 l'emporte, le bouton reste. Étapes par service : non fait, le contenu propre à chaque
  service (fourni, reçu, durée) est `null` au dossier ; rien n'est inventé (déjà à demander au client, révision 1).
- Envoi réel du formulaire (F2 n° 18) : composant du socle (pas de version maison) et pas de service d'envoi pour une
  maquette ; à traiter au socle. Le téléphone et l'e-mail restent dans la carte voisine du formulaire.
- Récit des fiches (F1 n° 10) : commune, année, durée sont `null` ; le récit (départ, contrainte, solution,
  résultat) n'utilise que le texte des données et les sujets des photos d'`actifs.json` (`data/travaux.ts`, `R`).

## Corrections
| # | Niveau | Correction | Fait | Preuve |
|---|---|---|---|---|
| 1 | F1 design | Séquence grange > largeur_max 500 | fait | `--seq-max` = min des largeur_max ; mesure : vues 500 px à 1440, 768 et 1440 réduit (avant 667 / 704 / 1291) |
| 9 | F1 design | Fiches ouvertes sur le dessin | fait | en-tête 5fr \| 7fr : photo finie à droite, coupe réduite à un repère de 7,5 rem sous le service ; grange : transformation-03 500×755 en y 167 à 1440 (premier écran) ; salle de bain 669 px en y 167 ; maison en brique (390) photo en y 437 |
| 10 | F1 contenu | « Le projet » d'une phrase, conseil recopié | fait | 2 paragraphes de récit par fiche ; liste des repères du service retirée (reste le conseil propre à la fiche + renvoi) ; mots : fiches 202 à 271 |
| 24 | F1 design (R8) | Site cru | en partie | /services/ photo par service et fin ardoise ; /contact/ carte sable ; accueil bloc « Qui suit le chantier » (fond) entre sable et ardoise ; fiches : vues isolées fusionnées, voisines pleines. Teintes de service non changées |
| 2, 12 | F2 usab. | Panneau coupé à 1366×768 | fait | catégories en 3 colonnes ≥ 900 px, liste et panneau resserrés : bas du panneau 692/768 (avant 903), lien 657 ; 1440×900 699/900 ; 1280×720 691/720 ; 1024×768 699 |
| 3, 14 | F2 design | /services/ six dessins, aucune photo | fait | photo du service (3:2) en tête de chaque carte, coupe réduite à 5,5 rem à côté du nom (flèche) ; 6 images à 1440 et 390 ; bouton isolé remplacé par une fin ardoise avec phrase |
| 11, 6 | F2 / F3 design | Vignette seule, voisine seule, grange avec une voisine | fait | vignettes (floues) sous la galerie dans « En photos » ; voisines complétées à 3 (même service d'abord), sans chantier sans vue nette : 3 cartes sur toutes les fiches mesurées, plus de renovation-03 en carte de voisine |
| 13 | F2 usab. | 390 : liste après le panneau | fait en partie | liste juste sous le dessin (le panneau suit) : premier nom en y 643, 2 noms dans l'écran (avant 1) ; détail dépliable sous la ligne : non fait (plafond) |
| 15 | F2 usab. | Lignes sans signe de lien | fait | flèche au bout de chaque ligne (glisse au survol/focus), la ligne entière est le lien |
| 16 | F2 contenu | Aucune personne | fait | section « Qui suit le chantier » : équipe du dossier (Eric Depasse, fondateur, bachelier en construction, présent sur chantier ; deux ouvriers ; un apprenti) + engagement « présence sur le terrain » ; pas d'années d'expérience (cahier) |
| 17 | F2 contenu | Déroulé identique | non fait | voir Arbitrages |
| 18 | F2 usab. | Envoi | non fait | voir Arbitrages |
| 19 | F2 technique | 1024 réduit : liste et panneau désaccordés | non reproduit | capture pleine page à 1024×768 et 1366×768 réduit : ligne lue = panneau visible, un seul panneau visible avant et après la capture |
| 5 | F3 design | /contact/ coupe grande, sans relief | fait | coupe de 144 px déplacée juste sous le champ « type de travaux » (y 603, champ 564) ; coordonnées dans une carte sable, grille 7fr \| 5fr |
| 7 | F3 technique | garage-piscine-04, terrasse-07 > largeur_max à 768 | fait | `max-inline-size` = largeur_max par vue : 353 et 700 px |
| 22 | F3 contenu | Deux titres pour « Vos travaux » | fait | un seul h2 (« Une partie de la maison, ou plusieurs ? », qui devient « Votre choix : … ») |
| 23 | F3 technique | sanitaire-04 ×2,5 | fait | `sizes` du panneau 18vw ≥ 900 px |
| 4 | F3 contenu | Conseil plus long que le récit | fait | voir n° 10 |
| 8 | F3 technique | page-pauvre | non fait | 11 WARN restent (fiches 202-271 mots après récit ; matière absente du dossier) |
| 20 | F3 design | Teintes partagées | non fait | demande deux teintes hors des jetons de DESIGN.md (cahier) |
| 21 | F3 usab. | Menu 390 | non fait | en-tête du socle ; plafond |

## Contrôle
`controle-gabarit` après la dernière retouche (build `scripts/build-site.mjs` + élagage) : 20 pages, **0 FAIL**, 12 WARN (page-pauvre 11, cliche-metier 1 « devis gratuit » imposé par le cahier), `qa/controle-revision.json` ; image-surdimensionnee tombé. `apercu.png` recopié (liste en trois colonnes).

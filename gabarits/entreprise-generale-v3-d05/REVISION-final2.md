# Révision final 2 · entreprise-generale-v3-d05 (26/12/2026)

Verdict recopié dans `JURY-final2.md` (A_REVISER, note stricte 6,6). Contrôle final : **0 FAIL, 20 WARN**
(image-surdimensionnee 15 = images servies trop grandes, sans agrandissement ; page-pauvre 5),
`qa/controle-revision.json`. Matrice de diversité : 0 FAIL après la mise à jour de `directions.json`.

## Arbitrages
- **Photo d'ouverture** : la limite de 2 ouvertures par chantier écarte annexe-bois-terrasse, maison-brique-baie-cintree,
  batiment-en-pierre, annexe-brique-foncee et garage-et-piscine. terrasse-01, d'un chantier qu'aucun gabarit n'ouvre, est
  « floue » d'après actifs.json (refus de la matrice : jamais en grand, consigne du cahier). Retenue :
  `recadrages/exterieur-01` (abords côté rue, finie, nette, largeur_max 1300). Seul d13 ouvre aussi sur ce chantier, avec
  une autre photo (exterieur-05), et la carte « abords » de la rangée garde exterieur-04 : aucune photo répétée.
- **H1** : le critique demande 56 à 64 px, le cahier plafonne à 56 px. Retenu : 56 px à 1440 et 1366, sans dépasser le cahier.
- **R8 sans ombre** : DESIGN.md interdit ombres et rayons. Le relief vient des plans de couleur : nuancier, surfaces enduit, une seule surface crème au contact, photo de fiche à fond perdu.
- **Nuancier sans légende** : la consigne « aucun texte de matière » s'applique. Couleurs seules, `aria-hidden`.

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | Ouverture sur une autre prise de vue | **fait** | `index.astro` : exterieur-01 ; `apercu.png` refait ; `directions.json` d05 mis à jour (photo, chantier, imagerie) ; matrice 0 FAIL |
| 21 | F1 | R8 site cru | **fait en partie** | nuancier brique/pierre/bois en bas de l'ouverture (remplace le filet), signature du nom (nuancier + Newsreader), services de `/services/` posés sur une surface enduit, contact sur une seule surface, tête de fiche à fond perdu. Les schémas : il n'y en a pas dans ce gabarit |
| 2 | F2 | Photos agrandies | **fait** | `Photo.astro` prend une prop `cadre` : en cover, chaque longueur de `sizes` est multipliée par le rapport format photo / format cadre. Elle est passée à la rangée, aux grandes cartes, aux galeries et têtes (fiches et services), aux vignettes et à l'ouverture. Mesure Playwright (rapport affiché / fichier, cover compris) : accueil 1440 et 1024 ≤ 1,15 (avant : 2,07 à 2,43, vignettes comprises), combles 1440 = 1,0, services 1024 = 0,96, registre 768 = 1,02 |
| 3 | F2 | R11 annotations d'étapes | **fait** | `d05.ts` : 10 textes réécrits. Chacun dit ce que l'étape apporte (isolation par l'extérieur sous le parement, évacuations posées avant la dalle, portique qui tient l'ouverture), uniquement d'après les faits déjà au dossier (PROJETS, sujets) |
| 11 | F2 | Étape 1 active tant que son texte est lisible | **fait** | `Sequence.astro` : l'étape active est la première dont le bas reste sous 40 % de l'écran (au défilement, via rAF), à la place de la bande −45 %. Mesure à 1366×768, séquence en haut d'écran : active = 0 (« Avant les travaux ») |
| 9 | F2 | /services/ en rubans | **fait** | vignette 3:2 au-dessus du texte à toutes les largeurs ; liste réduite à 3 puces courtes (`Services.astro`, `inclus`) |
| 10 | F2 | « Suivant » après un appui | **fait** | `ChampTeinte.astro` : au focus et à l'appui, fond crème et bordure encre ; aplat de teinte seulement au survol sur pointeur fin |
| 12 | F2 | Tête de fiche | **fait** | `[slug].astro` : photo sur la moitié droite à fond perdu, largeur min(50vw, largeur_max), hauteur min(72svh, largeur_max ÷ format) : cover sans agrandissement. Prise des combles (renovation-03) éclaircie par filtre. « Meilleur cliché en tête » : couvertures inchangées (déjà choisies sur les vues finies) |
| 13 | F2 | H1 et nom | **fait** | h1 56 px à 1440 (mesuré, avant 44,8 px) ; nom en Newsreader 21 px, précédé du nuancier (vertical sous 480 px) ; nuancier visible au premier écran |
| 14 | F2 | Filtres | **fait** | 6 filtres dans l'ordre des familles, plus « Toutes » (mesuré à 768). Un chantier à plusieurs services porte `data-services` et le filtre utilise `~=` |
| 15 | F2 | Contact | **fait** | une surface crème en deux colonnes séparées par un filet ; titre posé sur le fond bois (encre : FAIL contraste corrigé) |
| 5 | F3 | Phrase pièces jointes | **fait** | « Des plans ou des photos de l'existant ? Envoyez-les à cette adresse. » |
| 19 | F3 | Niveaux de famille | **fait** (intitulés) | intitulés en capitales espacées, en encre, sous un filet de 2 px, toujours plus petits que les noms (R1). Sous-titres « Pour quels projets » : non faits |
| 4 | F3 | Séquences clairsemées | non fait | il faut recomposer la séquence ; à faire en finition |
| 6, 17, 18 | F3 | Textes de « Pour quels projets », accroche des fiches, bloc Échange/Devis | non fait | réécriture de contenu, coût supérieur à une ligne |
| 7 | F3 | mailto | non fait | décision qui revient au socle |
| 8 | F3 | page-pauvre | non fait | matière des données épuisée (5 WARN ; la tête de fiche ne s'appuie plus sur les légendes) |
| 16 | F3 | Terrasses 3 + 1 | non fait | le cahier ne prévoit pas de légende (R11 : aucune légende sous les photos) |
| 20 | F3 | Menu 390 | non fait | coût supérieur à une ligne |

## Reste à vérifier par la revue suivante
- Ouverture exterieur-01 : la photo est nette selon actifs.json, mais elle paraît douce à 1440 sur 864 px de large.
- Mise en page de la tête de fiche à 900–1100 px et en mouvement réduit : mesurée seulement au contrôle (0 chevauchement, 0 débordement).

# Cabinet d'avocat Yves Printz, variante portfolio

## Choix du gabarit

Matière disponible : un seul avocat, six matières avec leurs intitulés détaillés, honoraires publiés (taux horaire,
frais, débours), portrait et trois vues du bureau. Pas de FAQ, pas de publications, pas d'horaires.

| Gabarit | Note / 5 | Raison |
| --- | --- | --- |
| d07 roue des situations | 4 | les intitulés publiés deviennent les crans ; fonctionne sans FAQ ; jamais utilisé |
| d13 affiches | 3 | 6 matières possibles, mais pensé pour des associés |
| d02 phrases « je » | 3 | demande des phrases et des étapes à écrire |
| d06 dossier annoté | 3 | honoraires publiés, mais dense, FAQ attendue, déjà très utilisé |
| d11 panneau | 2 | ton frontal, situations d'urgence et FAQ |
| d01, d04, d08, d15 | 1 | corpus de questions obligatoire |
| d03 | 1 | barème par tranches obligatoire |
| d05, d09, d10, d12, d14 | 1 | juridictions, deux publics, dessins propres à Heger, deux voies par question |

Retenu : **avocats-d07**.

## Adaptation

- Retiré : FAQ, question par situation, assistantes et pastille, horaires, juridictions, services, aide juridique
  (non établie), consultation écrite en ligne (déontologie § 4), publications (articles d'exemple en anglais).
- Ajouté : ligne « avocat, adresse, téléphone » dès le premier écran, parcours et mandats, valeurs, frais détaillés,
  vues du bureau.
- 24 situations (quatre par matière), reformulation à la première personne d'un intitulé publié.
- Direction : encre bleu nuit #111F32 tirée du logo, aplats bleu pâle, bronze clair (accent du site actuel) et
  gris vert. Bespoke Slab et General Sans conservées. Favicon et en-tête : logo du cabinet.
- Composants modifiés : `Roue`, `Panneau`, `Header`, `Footer`. Supprimé : `Pastille`.

## Adéquation

Environ 75 % : beaucoup de situations publiées, parole « visage humain » cohérente avec le ton du gabarit, honoraires
publiés. Limites : un avocat seul, pas de FAQ (le panneau répète la présentation de la matière), aucune réponse par
situation.

## Révision 1
- Panneaux de situation : seules les phrases du cabinet qui concernent la situation ; sinon les autres prestations de la matière.
- Mobile : seule la navigation de l'en-tête reste collée au défilement (hauteur des barres fixes réduite).

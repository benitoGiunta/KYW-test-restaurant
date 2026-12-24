# Terra Law, variante portfolio : DESIGN

## Choix du gabarit

Cabinet à 8 avocats, 12 matières avec une cinquantaine de sujets publiés, ni honoraires, ni FAQ, ni horaires, ni
téléphone général ; numéros directs et portraits disponibles ; publics : collectivités, particuliers, entreprises.

| Gabarit | Note /5 | Raison |
|---|---|---|
| d07 roue des situations | 4 | la roue porte les sujets publiés par matière et mène à l'avocat et à son numéro ; 1 seul usage |
| d13 affiches | 3 | 6 à 10 matières (12 ici), portraits détourés à produire, déjà 5 usages |
| d09 deux portes | 2 | exige de classer les matières par public : non sourcé |
| d06 dossier | 2 | signature liée aux honoraires publiés |
| d04 accroche | 2 | demande une accroche de trois mots et des questions publiées |
| d05 juridictions | 1 | juridictions non publiées |
| d02, d11, d14 | 1 | phrases en « je », questions, voies alternatives à inventer |
| d01, d08, d15 | 1 | corpus de questions et réponses absent |
| d03 barème | 0 | aucun barème |
| d10, d12 | 1 | dessins par matière ou liste de pièces inexistants |

Retenu : **d07**.

## Adaptation

- **Signature** : la roue ne porte plus des « situations » à la première personne mais les 48 sujets de la page Matières
  du cabinet, en intitulés nominaux (déontologie § 2.6). Titre « Qu'est-ce qui vous arrive ? » remplacé par le nom du
  cabinet et la ville.
- **Couleur** : bleu nuit du site du cabinet (encre, en-tête, logo blanc) ; l'aplat suit trois familles de matières
  (sauge : territoire et environnement ; bleu pâle : pouvoirs publics ; sable : construction et immobilier). Ces
  familles sont un rangement éditorial, pas une information du cabinet. Un quatrième groupe « Assurances » (aplat
  sable rosé) porte le droit des assurances (page Matières du cabinet) : la roue compte 48 entrées. Circulation
  routière, droit social et droit des étrangers, matières du seul avocat groupé, ne paraissent que sur sa fiche et sur
  la page Avocats (revue 2). Sur la scène, les raccourcis portent les noms courts pour tenir sur une rangée.
- **Roue ou liste** (revue 1) : roue seulement à partir de 1024 px de large et 561 px de haut avec pointeur fin ; sinon
  liste horizontale à crans (même condition dans `base.css` et `Roue.astro`). En paysage bas, tête compacte.
- **Typographie** : Bespoke Slab et General Sans du gabarit ; tous les textes à 17 px au moins.
- **Mouvement** : roue, transition de page tournante ; oscillation de repos sans fin retirée.
- **Pages** : accueil, matières (index et 12), avocats (index et 8 fiches), actualités, honoraires (paragraphe général),
  contact (numéros directs et préparation d'e-mail), mentions, 404.
- **Retiré** : pages situations, rendez-vous, assistantes, étapes du rendez-vous, horaires, FAQ, services, avis.
- **Ajouté** : fiches d'avocat (parcours, publications), actualités (liens vers terra.law).
- **Composants** : `Roue` et `Panneau` réécrits autour de `cabinet.json`.

## Adéquation

Environ 75 %. Pour : la roue rend lisible une liste de matières sans texte explicatif ; chaque sujet mène à des
personnes et à un numéro direct ; les portraits existent. Limite : le ton du gabarit est pensé pour les particuliers,
et aucune matière n'a de texte descriptif (pages matières courtes).

# Rive Avocats, variante portfolio : DESIGN

## Choix du gabarit

Cabinet : 5 avocates (2 avec fiche publiée), 4 matières (famille, jeunesse, étrangers, pénal), situations listées,
2 portraits exploitables, pas de FAQ, pas de tarif, pas de publications, clientèle de particuliers souvent en difficulté.

| Gabarit | Taille | Matières | Matière disponible | Parcours | Signature | Total /25 |
|---|---|---|---|---|---|---|
| d01 tiroir de questions | 3 | 3 | 1 | 4 | 1 | 12 |
| d02 phrase et réponse | 5 | 5 | 4 | 5 | 5 | **24** |
| d03 barème | 3 | 2 | 1 | 3 | 1 | 10 |
| d04 accroche jouable | 3 | 2 | 1 | 3 | 2 | 11 |
| d05 carte des juridictions | 3 | 3 | 1 | 3 | 1 | 11 |
| d06 honoraires détaillés | 4 | 3 | 2 | 4 | 2 | 15 |
| d07 roue des situations | 4 | 4 | 2 | 4 | 4 | 18 |
| d08 chapitres de réponses | 3 | 3 | 1 | 4 | 1 | 12 |
| d09 deux publics | 2 | 2 | 3 | 3 | 1 | 11 |
| d10 pile de matières | 4 | 3 | 3 | 4 | 3 | 17 |
| d11 panneaux d'urgence | 2 | 2 | 2 | 3 | 2 | 11 |
| d12 table des pièces | 3 | 3 | 1 | 3 | 1 | 11 |
| d13 affiches | 4 | 2 | 3 | 4 | 3 | 16 |
| d14 fourche | 3 | 3 | 1 | 3 | 2 | 12 |
| d15 lettres du nom | 2 | 3 | 1 | 2 | 1 | 9 |

d02 retenu : la situation dite en « je », puis l'avocate qui répond, correspond à un cabinet de proximité et aux
situations qu'il liste lui-même ; les deux portraits tiennent l'arche ; jamais utilisé auparavant.
Notes établies sur les FICHE.md (extraits) et un échantillon de 6 aperçus, pas les 15.

Adéquation estimée : 85 %. Raisons : situations listées, portraits, parcours appel ou e-mail. Limites : pas de FAQ,
3 avocates sans portrait ni fiche, composition de l'équipe à confirmer.

## Sections

- Conservées : accueil (phrase, réponse, liste des phrases, équipe), 4 matières, fiches Richir et Velle, honoraires,
  rendez-vous, contact, mentions, 404.
- Retirées : FAQ, mémos, publications, barème et forfaits, juridictions, secrétariat, pastilles « exemple »,
  champs « partie adverse », urgence, date d'audience, créneaux, profil.
- Ajoutées : deux lignes directes partout (pas de numéro général), équipe non avocate séparée, aide juridique.

## Direction artistique

Accent tiré du logo (marine et turquoise) : fond eau claire `#eaf2f2`, bloc d'ouverture turquoise pâle `#aedad8`,
encre marine `#14233f`, accent `#0b5d68`. Polices du gabarit (Sofia Sans Extra Condensed, Literata), corps 17 px
minimum. Symbole du logo dans l'en-tête et en favicon ; OG composée (`public/og.jpg`).

## Signature (gabarit)

Les demi-lignes de la phrase s'écartent autour de l'arche (variable `--ouvre`, `src/motion/setup.ts`), inchangé.

## Ajouts au gabarit (phase 2)

- Premier écran mobile : adresse et les deux lignes directes, arche réduite.
- Cibles de 44 px, texte secondaire à 17 px, états actif, survol des arches et `:user-invalid`.
- Message après « Préparer mon e-mail », e-mail aux libellés lisibles.
- Barre mobile effacée devant tout bouton ; deux avocates côte à côte sur les pages Matière.
- `og.jpg` refaite avec les polices du site.

## Adéquation

La matrice et la décision sont dans « Choix du gabarit ». Limite principale : la matière publiée par le cabinet
(pas de tarifs, pas de publications, pas de barreau prouvé, portraits pour une partie de l'équipe seulement).

## Révision 1 (24/12/2026)

- Hero : adresse et lignes directes visibles aussi au bureau, en bas à gauche de l'arche (appeler dès le premier écran).
- En-tête : le bouton « Rendez-vous » se masque avec lui.
- Matières et fiches : déroulé réduit aux titres d'étapes, détail sur la page de rendez-vous (répétitions).

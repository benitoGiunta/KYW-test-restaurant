# Révision heros · consultants-gestion-d13 (planche des heros, tour 1, 24/12/2026)

Source : `data/portfolio-consultants-gestion/heros/tour-1/HEROS.md`, paire **d08 / d13**, d13 bouge.
Motif : deux héros « outil » qui sont tous deux un formulaire sur aplat bleu-indigo (231° / 247°) ; en mobile, la
moitié basse de d13 était un bloc indigo à champs blancs, comme d08.

## Correction : fait

Choix : bande d'inscription en **encre quasi noire** (`#16162A`, l'encre déjà présente dans la palette de DESIGN.md),
plutôt qu'une teinte ocre/olive vers 90°, qui aurait changé la couleur de la direction. Fond clair neutre conservé.
L'indigo ne vit plus que dans le texte tapé (la question écrite lettre à lettre, la saisie des champs) et le curseur.

- `src/styles/tokens.css` : jetons `--c-bande: #16162a` et `--c-sur-bande-discret: #c9ccd6` (le filet de la palette).
- `src/styles/base.css` :
  - `.bande` (accueil, pied des fiches, 404, filtre des études de cas, choix de contact) et calque de montée `.montee`
    en `--c-bande`, donc la signature (montée puis transition de vue vers la confirmation) reste d'un seul aplat ;
  - champs de l'inscription : texte saisi et `caret-color` en indigo, trait indigo au focus conservé ;
  - bouton d'envoi : avant encre plein (invisible sur une bande d'encre), maintenant contour blanc 1 px en `box-shadow`
    inset, soudé au champ ; survol : fond papier, texte encre ; ancien filet blanc mobile retiré (doublon du contour) ;
  - textes discrets sur la bande (mention RGPD, « facultatif », note de bande, adresse de la montée, `dt` du résumé) :
    indigo clair remplacé par `#C9CCD6` (contraste ≈ 11:1 sur `#16162A`), pour qu'aucune trace d'indigo ne reste dans
    la bande ;
  - boutons inversés et choix cochés dans la bande : texte encre au lieu d'indigo ;
  - action d'en-tête « Demander un entretien » : encre au repos (premier écran sans aplat indigo), balayage indigo au
    survol.
- Cahier : `directions.json` (entrée d13) : « bande indigo » → « bande d'encre » dans tous les champs de texte, palette
  (accent = texte tapé, curseur, questions ; ligne « bande (encre quasi noire) #16162A »), note `revision_heros`.
  Champs de la matrice inchangés (`fond_percu` clair_neutre, `accent_hue` 245, `type_heros` outil, chantier
  `cabinet-inscription-acquereur`). `matrice-diversite.py consultants-gestion` : 15 directions, 0 FAIL, 0 WARN.
- `DESIGN.md` : palette mise à jour.

## Preuve

Avant : `data/portfolio-consultants-gestion/heros/tour-1/consultants-gestion-d13-{bureau,mobile}.png`.
Après : `qa/revision-heros/` (port 5504, 1440×900 et 390×844, mouvement normal et réduit, 0 erreur de page).

| mesure (algorithme de `planche-heros.mjs`) | avant 1440 | après 1440 | avant 390 | après 390 | d08 |
|---|---|---|---|---|---|
| fond moyen | #bab7da | #b1b1b8 | #9b96cc | #8d8d96 | #3446ca |
| part de l'accent dominant (247°) | 0,253 | 0,015 | 0,384 | 0,009 (sous le seuil de 1 %, nul) | 0,93 (232°) |

Styles calculés (4 contextes) : bande `rgb(22,22,42)`, bouton transparent / texte blanc, saisie et curseur
`rgb(59,47,184)`, action d'en-tête `rgb(22,22,42)`. Signature vérifiée en mouvement : montée à 250 ms en encre plein
écran (1440, 390), arrivée sur `/expertises/acquisition/#confirmation` avec la confirmation en bande d'encre ; réduit :
bande affichée d'emblée. Pieds de fiche (cession) et 404 : bande d'encre, boutons lisibles.

## Fin

Build OK. `controle-gabarit` (`qa/controle-revision.json`) : 15 pages, **0 FAIL**, 9 WARN (les mêmes qu'au build :
page-pauvre 5, phrases-copiees-accueil 2, canonical-404, erreur-controle). `apercu.png` recopié (haut de l'accueil
changé).

Non fait : rien. Laissé tel quel, hors premier écran : boutons principaux indigo dans les pages, bloc « projet » indigo
du formulaire de contact, bande claire indigo clair des fiches (aucun ne paraît sur la planche).

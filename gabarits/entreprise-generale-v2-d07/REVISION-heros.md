# Révision heros · entreprise-generale-v2-d07 « Maison en coupe » (24/12/2026)

Source : `data/portfolio-entreprise-generale-v2/heros/tour-1/HEROS.md`, paire 4 (d07 / d04-d05, accents).
Demande : d07 était le troisième accent à 22° (après d04 et d05). Partie ouverte par défaut = toiture (sauge
#A9BFA8) ; le vert d'eau #2E9C7E promis par la matrice (164°) passe sur la carte détail, le bouton et la pastille
active, à la place de la carte terracotta « Murs et baies » qui dominait le premier écran.

## Corrections

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | Partie par défaut murs → toiture (sauge) | fait | `PARTIE_DEFAUT = 'toiture'` ; mesure 1440, 1440 réduit, 390, 390 réduit : zone, pastille, bouton et panneau actifs = toiture |
| 2 | Vert d'eau #2E9C7E sur la sélection | fait | jeton `--c-selection` : pastille active `rgb(46,156,126)`, bouton actif idem, onglet du panneau idem, bouton « Décrire ces travaux » et jauge. Texte #14110F sur vert d'eau : 5,5:1 |
| 3 | La carte terracotta ne domine plus | fait | panneau toiture : corps sauge (aplat de la partie, règle 3 du cahier conservée) sous un onglet vert d'eau |
| 4 | Photo d'ouverture distincte des autres accueils | fait | panneau toiture : transformation-03 puis -08 (plus -08 en tête, déjà photo d'ouverture de d06, ni -02, celle de d10) ; murs : -04 + -01 (ne répète plus -03) |
| 5 | Matrice du cahier | fait | `directions.json` d07 : photo_ouverture transformation-03, chantier_ouverture batiment-en-pierre (2 directions avec d10, la limite est 2), signature, screenshot et reduced_motion (« toiture » active), entrée `revisions`. `matrice-diversite.py` : 0 FAIL, 1 WARN (d03, hors gabarit) |

### Mesure de l'accent (même calcul que `scripts/planche-heros.mjs`, captures du scratchpad)

| Écran | Avant (heros.json) | Après |
|---|---|---|
| 1440×900 | 22°, part 0,182 (#b8755a) | **157°** (case 150-165° du vert d'eau 164°), part 0,030 ; le 22° tombe à 0,005 |
| 1440 réduit | — | 157°, 0,027 |
| 390×844 | 22°, part 0,095 | **157°**, part 0,060 ; 22° à 0,001 |

Le fond perçu se rapproche du fond du système (#E9EEF0) : il n'y a plus de grande carte brique. Le type de héros
(schéma) et le sujet (outil) ne changent pas. Planche avant/après : `qa/revision-heros-avant-apres.jpg`.

## Ajustements faits pour tenir la correction dans le système

- **Ordre des parties** : 1 toiture, 2 murs, 3 intérieur, 4 dalle, 5 annexe, 6 terrasse. Les paliers du défilement
  tiennent l'image fixe du cahier : 0 % toiture, 50 % intérieur, 100 % terrasse (mesuré à 1440×900 : piste épinglée,
  y = 1 / 671 / 1342 → toiture / intérieur / terrasse). Pastilles, boutons, panneaux et /devis/ suivent la numérotation.
- **Boutons de partie** : le bouton actif prend le vert d'eau ; chaque bouton porte une pastille numérotée remplie de
  l'aplat de sa partie, la même légende que les pastilles du dessin. Padding et écarts resserrés : **2 rangées à 1440
  comme avant** (mesuré). Rangées et hauteurs aux autres largeurs : identiques à l'état d'avant ou plus basses (390 :
  page de 5981 à 5928 px ; scène 1322 → 1269 px).
- **Geste** : un clic sur le bouton « intérieur » puis sur la zone « murs » du dessin ouvre le bon panneau. L'onglet
  vert d'eau reste en tête des panneaux brique, ardoise et sable (planche `planche-gestes.png` du scratchpad).
- **Pages service** (effet de bord du nouveau panneau visible) : les photos de « Sur nos chantiers » excluent aussi
  celles du panneau ouvert par défaut sur l'accueil, sinon leurs légendes répétaient l'accueil (3 WARN
  phrases-copiees-accueil apparus au premier contrôle). /services/renovation/ garde 2 photos (renovation-04,
  transformation-02). /services/toiture-facade/ n'a plus qu'une photo nette disponible (transformation-02 ; annexe-08
  est floue) : elle s'affiche seule en grand, légende en regard (`.cliches--seul`), plutôt que de reprendre les deux
  photos de l'accueil.

## Contrôle final

- Build OK (21 pages). `controle-gabarit` → `qa/controle-revision.json` : **0 FAIL**, 14 WARN (page-pauvre 11,
  cliche-metier 2, phrases-copiees-accueil 1 sur /devis/, tous déjà présents avant).
- WARN nouveau : page-pauvre /services/toiture-facade/ (237 mots, contre 260 avant). Il manque la légende d'une
  deuxième photo. Je n'ai pas gonflé le texte : la page n'a pas d'autre matière réelle (trois photos de toiture, dont
  deux sont désormais sur l'accueil).
- `apercu.png` recopié (le haut de l'accueil a changé).

## Constat hors périmètre (non corrigé)

L'épinglage de la maison ne s'active pas à 1280×900 ni à 1100×900 : la scène fait 1151 et 1186 px, plus que l'écran,
et le filet `sans-epingle` se déclenche. Le chiffre est le même sur l'état d'avant (mesuré en reconstruisant la version
précédente : 1153 / 1188 px). Les légendes des photos du panneau (jusqu'à six lignes) font la hauteur : des légendes
plus courtes dans le panneau rendraient l'épinglage possible dès 1280. C'est à traiter à la revue suivante.

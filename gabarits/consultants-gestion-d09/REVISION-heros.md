# REVISION-heros · consultants-gestion-d09 (24/12/2026)

Source : `data/portfolio-consultants-gestion/heros/tour-1/HEROS.md`, paire d09 / d04 (d09 bouge).
Motif : même type `nom_geant` et même fond `evolutif` que d04 ; d09 s'ouvrait sur un papier uni (fond moyen mesuré
#d5d0ca) qui gonflait l'excès de fonds clairs neutres (7 pour un plafond de 5).

## Correction · fait

Premier écran sur l'état saturé de l'évolution : **violet plein 267°** (accent #6B3FA0 du cahier), CLOSING et h1 en
couleur papier (#F1ECE2) ; le papier arrive au défilement.

- `src/components/PageMarge.astro` : prop `ton` (couleur d'ouverture, défaut ivoire) posée en `data-ton` et
  `data-ouverture` ; le script de couleur retombe sur l'ouverture au-dessus du premier chapitre (plus sur « ivoire »).
- `src/pages/index.astro` : `PageMarge ton="violet"` ; ouverture et « Deux métiers » en ton `violet` (l'ouverture seule
  s'arrête à 575 px sur 900 en 1440 et 615 sur 844 en 390 : le papier de la section suivante aurait refait un écran
  moitié violet / moitié papier, comme d04) ; familles `['ivoire', 'prune']`, associés et entretien nuit (inchangés).
  Évolution : violet → papier (Transactions) → prune (Conseil financier) → nuit.
- `src/styles/marge.css` : ton `violet` pour la marge (nom papier sur accent), fond de la rangée du h1, chapitre violet
  (texte papier, discret lilas, lignes papier 32 %, focus blanc), bouton principal papier sur violet, survol nuit,
  contour de focus blanc du bouton principal ; filet du chiffre FUSACQ en accent sur papier.
- Dans le système : palette, typo, grille et pivot inchangés ; le violet est l'accent du cahier en aplat.
  Contraste papier sur #6B3FA0 ≈ 6,2:1 ; lilas sur violet ≈ 5,4:1.
- Pages intérieures inchangées (ouverture ivoire par défaut).

## Preuves (script maison, `launch` de browser.mjs, sharp, même mesure que planche-heros)

| | fond moyen | part claire | tons au défilement (0 → 100 %) |
|---|---|---|---|
| avant 1440 | #d5d0ca | 81 % | ivoire > prune > prune > nuit… |
| après 1440 | #8561ac | 16 % | violet > ivoire > ivoire > prune > nuit… |
| avant 390 | #d8d2ce | 82 % | ivoire > ivoire > prune > nuit… |
| après 390 | #815daa | 14 % | violet > violet > ivoire > prune > nuit… |

- Mouvement réduit (1440 et 390) : mêmes fonds moyens (#8561ac / #815daa), même ordre de tons ; 0 erreur JS ;
  scrollWidth = largeur.
- Focus clavier sur « Demander un entretien » de l'ouverture : contour blanc 3 px (1440 et 390).
- Passage au papier (capture à l'arrivée de Transactions) et fin de page (pivot sur l'entretien nuit) : inchangés.
- `matrice-diversite.py consultants-gestion` : 15 directions, 0 FAIL, 0 WARN. Champs de matrice inchangés
  (`fond_percu` evolutif, `accent_hue` 267, `type_heros` nom_geant, chantier cabinet-approche) ; `directions.json` d09 :
  `concept.idee`, `signature` (image fixe 0 %), `screenshot` réécrits, champ `revision_heros` ajouté.
- Build OK ; `controle-gabarit` : 15 pages, **0 FAIL**, 1 WARN (canonical-404, socle) → `qa/controle-revision.json`.
- `apercu.png` recopié (1440×900, après).

## Non fait

- En-tête laissé papier (bande fine commune à toutes les pages) : il ne change pas la lecture en vignette.

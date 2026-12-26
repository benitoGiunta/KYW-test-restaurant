# Révision · entreprise-generale-v3-d02 « Cadres emboîtés » · correction de diversité (planche des heros, tour 1)

Source : `data/portfolio-entreprise-generale-v3/heros/tour-1/HEROS.md`, paire 1 (d02 / d07 / d08, « fond moyen et accent
proches »), **bouge d02** : écart à la matrice, `fond_percu: sature` (P6) prévu mais ouverture rendue sur papier clair
(#ccccc6), confondue avec d07 / d08. Demandé : aplats saturés au lieu du papier, aplat bleu-vert franc (189°) autour des
cadres emboîtés, cadres en aplats contrastés ; photo d'ouverture garage-piscine-05 inchangée.

## Arbitrages
- **Matrice inchangée** : la planche demande de rendre ce que la matrice prévoit déjà (`fond_percu: sature`, `accent_hue: 189`,
  `type_heros: photo_cadree`, `chantier_ouverture: garage-et-piscine`). `directions.json` n'est pas modifié ;
  `matrice-diversite.py entreprise-generale-v3` relancé : 15 directions, 0 FAIL, 0 WARN.
- **Aplat clair et franc plutôt que canard profond** : un canard sombre (#1F6E7C) aurait gardé les trois couleurs de
  catégorie lisibles, mais son fond moyen se serait rapproché du sombre vert de d06 (#4b6658). Le canard du système
  (#3FA3B5, celui de l'accent) est pris tel quel : rien n'est ajouté à la palette.
- **Couleurs de catégorie gardées** (écho « sable, gris, canard attachés aux trois catégories », cahier v3) : on ne repeint
  pas Aménager. Le contraste des cadres vient du filet d'encre de 3 px autour de chaque aplat (tirages et têtes de
  colonne) ; sans lui, le cadre canard disparaîtrait dans l'aplat canard une fois les tirages écartés.
- R2 tenue : trois photos au premier écran, un h1, un bouton principal et un secondaire, aucun compteur.

## Corrections

| Correction | État | Fait | Preuve |
| --- | --- | --- | --- |
| Fond perçu saturé (P6) | fait | `.ouverture` (titre, tirages, colonnes de services de l'écran 2) en `var(--c-canard)` ; `--c-texte` et `--c-discret` à l'encre, `--c-ligne` à 42 % d'encre dans la section ; `data-fond="accent"` (anneau de focus blanc) | 1440×900 : fond moyen **#649aa1** (avant #ccccc6), part d'accent **0,58 à 187°** (avant 0,03 à 37°) ; 390×844 : #5a969c, 0,64 à 187° ; 1366×768 : #6a999d ; réduit : #63979d |
| Cadres en aplats contrastés | fait | `.tirage__bord` et `.services__categorie-nom` : filet d'encre 3 px + ombre plus marquée ; trait de survol de la colonne Aménager à l'encre (`--trait`) | captures emboîtés / escalier (50 %) / alignés (100 %) à 1440×900, alignés à 1366×768, mouvement réduit, 390 : les trois cadres et têtes se détachent dans tous les états |
| Bouton principal visible | fait | `.ouverture .bouton--principal` à l'encre, texte blanc chaud (le canard sur canard serait invisible) | bouton rgb(28,27,25) / rgb(250,248,243) mesuré ; controle-gabarit contraste 0 FAIL |
| Photo d'ouverture garage-piscine-05 | gardée | — | même tirage 1 à 1440 et 390 |
| Distinction dans la collection | fait | — | distance de fond moyen aux 14 autres accueils (heros.json) : minimum 57 (d12), seuil de paire du script 18 ; accent 187° unique (le plus proche : d06 157°) |

Aucune erreur JS ; scrollWidth = largeur d'écran à 1440, 1366 et 390. En-tête et pages intérieures inchangés (blanc chaud),
le reste de l'accueil garde son alternance sable / blanc / encre : l'accueil enchaîne désormais canard, sable, blanc, encre.

## Fin
- Build : `scripts/build-site.mjs gabarits/entreprise-generale-v3-d02` puis `elaguer-dist.sh` (16 Mo → 8 Mo).
- `controle-gabarit` : **0 FAIL**, 1 WARN (cliche-metier, déjà justifié) → `qa/controle-revision.json`.
- `apercu.png` recopié (haut de l'accueil changé). `DESIGN.md` (ligne Fonds) et `ETAT.md` à jour.
- Tour 2 de la planche : vérifier « d02 rendu saturé » sur la nouvelle planche (`planche-heros.mjs entreprise-generale-v3`).

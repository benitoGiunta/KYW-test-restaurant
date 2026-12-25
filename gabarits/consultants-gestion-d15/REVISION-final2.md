# Révision final 2 · consultants-gestion-d15 (25/12/2026)

Verdict traité : `JURY-final2.md` (A_REVISER, note stricte 6,75). Réponses limitées par le plafond du rôle (35) :
F1 et F2 d'usabilité et de design de l'accueil d'abord, puis les F2/F3 qui coûtent une ligne.
Preuves : `.logs/consultants-gestion-d15r-arche.log` (avant) et `-arche2.log` (après), captures dans le scratchpad
(`consultants-gestion-d15r/avant.png`, `apres.png`), contrôle `qa/controle-revision.json`.

## Faites
- **1 (F1) et B (F2), liseré de l'arche rogné / flottant** : cause mesurée : la scène collante est en `overflow: clip`
  et `.enveloppe` n'a pas de padding, donc le bord droit de la figure (571+410 = 981 à 1024, 806+570 = 1376 à 1440)
  coupe le canvas qui déborde de 24 px. Scène en `overflow: visible clip` (vertical seul) ; second trait resserré
  (6 à 9 px au lieu de 9 à 16 px, `motion/arche.ts`) pour rester calé sur la découpe à toutes les étapes. Après :
  double filet complet des deux côtés à 1024, 1280, 1440, à 0 % et 100 % ; scrollWidth = largeur d'écran (1024, 1280, 1440).
- **2 (F1), associés en vignettes à 768/390/360** : sous 900 px, portrait de 15 rem (240 px) au-dessus du nom, plus
  grand que les vignettes de l'équipe (~165-200 px) ; le WARN image-surdimensionnee de /cabinet a disparu (= 21, H en partie).
- **A (F2), focus des portes invisibles** : `li:has(a:focus-visible)` pose la porte à sa place (opacité 1, échelle 1)
  et montre le surtitre.
- **4 et 5 (F2), premier écran sans preuve** : ligne « 23 transactions M&A · top 20 FUSACQ 2025 · depuis 2009 » sous
  le bouton (italique prune, filet), tirée de `cabinet.chiffres[0]` et `cabinet.fondation` ; visible au repos dans tous
  les modes (grep dist : 1 occurrence).
- **12 (F2), « + » de la FAQ pâles** : signe forcé en `--c-accent` pleine, opacité 1.
- **18 (F3), fil d'Ariane** : séparateur posé après chaque étape (`::after`), plus jamais en tête de ligne.

## Non faites (raison)
- **10 (F2) dates des opérations** : `annee` vaut 2026 pour les 9 références et toutes les transactions (année de
  collecte, pas de l'opération) ; dater serait inventer. Ajouté à `client/a-demander-au-client.md`.
- **3, D (signature : portes porteuses du passage, fermeture au bouclage)**, **6, 7 (grammaire et rythme des fiches)**,
  **8, 9, H page-pauvre**, **11 (mentions légales, page à créer : forme SRL, BCE et adresse sont au dossier)**,
  **13 (déliés de la didone)**, **14, G (/etudes-de-cas repliées et filtres collants)**, **15 (portrait de /proposition)**,
  **C, E, F, 16, 17, 19, 20** : non traitées dans ce passage, plafond de réponses atteint. Reprise : ETAT.md.

## Contrôle
`controle-gabarit` : 15 pages, **0 FAIL**, 6 WARN (page-pauvre 6 ; image-surdimensionnee corrigée). `apercu.png` non
recopié (le haut de l'accueil gagne une ligne de preuve, à recopier à la prochaine capture).

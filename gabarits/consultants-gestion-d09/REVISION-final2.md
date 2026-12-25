# REVISION · passe final2 · consultants-gestion-d09 (25/12/2026)

Verdict recopié dans `JURY-final2.md` (A_REVISER, note stricte 7). Mesures : script maison
`<scratchpad>/consultants-gestion-final2-d09/m.mjs` (9 routes × 1440, 1024, 768, 390, 360 ; 1280x720) et `p.mjs` (pivot,
1440 et 390, 0 / 50 / 88 / 100 % de la course) ; planches `planche1.png`, `planche2.png`.

## Changements de fond
- **Sous 900 px, plus de colonne de marge** (`--col-nom: 0`) : chaque page ouvre sur le mot en **enseigne horizontale**
  à la largeur de la page (`.marge__enseigne`, 70 à 144 px), qui **se range** une fois sortie dans le **bandeau collant
  de 48 px** prévu au cahier (classe `est-range`, fond et couleur du chapitre, jauge horizontale). Sur l'accueil, la
  vignette verticale disparaît : au premier écran, logo + grand CLOSING seulement.
- **Une seule couleur par écran** : la colle prend le fond du chapitre qui occupe le milieu de l'écran
  (`--fond-nom`, transition 0,3 s) ; le mot n'est plus peint en tranches (`est-tranche` retiré).
- **Compteur de chapitres « 01/0N » retiré** partout (jauge gardée).
- **Pivot** : texte, titre et boutons visibles dès l'entrée ; course raccourcie (190 → 165 svh, mobile 150 → 135),
  bascule finie à 72 % et pose à 88 % (bureau) ; sous 900 px, le mot part de sa place dans le bandeau (sans biais).

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | R-Medic sans « Issue » | Fait | `cas.ts` : `issue: null` ; la page n'affiche que rôle et situation |
| 2 | F2 | Nom trois fois au premier écran (390/768) | Fait | 390 et 768 à 0 : colle `hidden/0`, enseigne visible ; à 700 px de défilement bandeau `visible/1`, 48 px |
| 3 | F2 | Entretien vide avant la course | Fait | opacité du h2 = 1 à −30 % et à 0 % de la course (1440 et 390) |
| 4 | F2 | Phrases non sourcées (cession, évaluation) | Fait | « Avant le premier contact… » remplacé par le déroulé de `expertises[].deroule` ; « échange franc » par le résumé de l'expertise |
| 5 | F3 | Équipe de l'accueil, vide à droite | Fait | portraits des associés à 320 px (`Portrait max`), grille 3 × 20 rem |
| 6 | F3 | Compteur sans libellé | Fait | compteur retiré : 0 `.marge__etape` sur 9 routes × 5 largeurs |
| 7 | F3 | Bouton à 725 px à 1280x720 | Fait | bas du bouton à 621 px (h1 resserré sous 760 px de haut) |
| 8 | F1 | Mot géant minuscule sous 1024 | Fait (sous 900) | enseigne horizontale en tête puis bandeau ; de 900 à 1023 px la colonne verticale garde 200 px (mot ≥ 140 px), non changée |
| 9 | F1 | EXPERTISES coupé en deux couleurs | Fait | 1440 et 1024 : 0 page avec `est-tranche` ; capture /expertises/ 1440 à 0 : mot d'une seule teinte sur la colle ivoire |
| 10 | F1 | Cas en mur | Fait | groupés par type (Cession 6, Levée de fonds 2, Acquisition 1) avec sommaire d'ancres ; issue en tête, en corps moyen ; situation repliée sous 600 px (`details`) |
| 11 | F2 | Moitié droite vide, portraits timbres | Fait | ≥ 1100 px : cas en deux colonnes (nom et fait à gauche, récit à droite) ; associés agrandis (n° 5) |
| 12 | F2 | Preuve FUSACQ enterrée | Fait | « 23 » en grand chiffre sous les boutons de l'ouverture, libellé complet ; retiré de la liste des transactions |
| 13 | F2 | Gouttière gauche de 60 px sur téléphone | Fait | `--col-nom: 0` : marges égales (var(--marge)) ; scrollWidth = largeur partout |
| 14 | F2 | Course morte, mot en biais au départ mobile | Fait | 1440 : mot posé à 88 % (identique à 100 %, arrivée tenue courte) ; 390 : départ dans le bandeau (bas 102 px), aucune rotation |
| 15 | F2 | « 01/04 » sur la méthode | Fait | compteur retiré ; cinq temps numérotés 01 à 05 dans le balisage |
| 16 | F2 | « Intervention » creuse, années 2026 | Fait en partie | rubrique « Rôle du cabinet » : côté cédant ou acquéreur repris de `transactions[].role` (Fidusud, Synaco, Entreprises Denis, SI-HBEL) ; années retirées de l'affichage (cas, fiches, registre, accueil). **Difficulté par cas non écrite** : absente du dossier (ajoutée à `a-demander-au-client.md` avec la confirmation des années) |
| 17 | F2 | Un objet propre par expertise | Non fait | demande une conception par fiche (frise, fourchette, calendrier) hors budget de passe ; la fourchette de valeur serait de plus une donnée absente |
| 18 | F2 | Proposition : texte avant le premier champ | Fait en partie | avant le formulaire, la seule ligne de confidentialité ; conseil et chèques-entreprises sous le bouton. Regroupement des champs facultatifs non fait : `Formulaire` est un composant du socle |
| 19 | F3 | « Parcours de … + » | Fait (libellé) | « Parcours + » (nom en `sr-only`) ; alignement en bas de carte non fait |
| 20 | F3 | 404 « 01/01 » | Fait | compteur retiré partout |
| 21 | F3 | CLOSING collé à l'en-tête | Fait | enseigne : `padding-top` 1,25 → 2,25 rem |
| 22 | F3 | Pied hors grille à 1440 | Fait | ≥ 900 px, le pied s'aligne sur la colonne de contenu (`--col-nom + --marge`) |

## Contrôle
Voir la fin de ce fichier (controle-gabarit, `qa/controle-revision.json`).

controle-gabarit (après rebuild) : **15 pages, 0 FAIL, 0 WARN** (`qa/controle-revision.json`). Build OK ; 0 erreur JS ; scrollWidth = largeur sur 9 routes × 5 largeurs. apercu.png recopié (1440×900, preuve chiffrée ajoutée). Serveur 5496 arrêté. Rien n’est commité.

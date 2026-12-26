# REVISION-2 · entreprise-generale-v3-d08 (verdict JURY-2, A_REVISER, note stricte 6,35)

## Arbitrages
- **h1 « … : ce que nous construisons »** (F2 n° 15, réécrire le titre) : non appliqué. Le cahier impose le h1 exact
  (`consignes_construction`, `premier_ecran.h1`) ; consigne du cahier > F2.
- **Repères « + » sans nom** (F2 n° 14) : le cahier interdit toute étiquette sur le trait (repères nommés en
  aria-label seulement) ; consigne gardée. L'intention est servie par le bouton renommé et le cartouche qui nomme le service.
- **Déroulé répété** (F2 n° 17) : R6 exige un déroulé sur chaque page service ; il est gardé sur /services/ et les six
  pages service (sans le bouton coincé dans la première colonne) et retiré des neuf fiches (R6 ne l'y demande pas).
- **Légendes de photos** (F2 n° 18) contre R11 (pas d'étiquette qui décrit l'image) : la légende nomme l'ouvrage
  (sujet d'actifs.json, partie après « : », sans la remarque après « ; ») et jamais l'état de la photo. Lieu et
  contrainte sont `null` : rien d'inventé, demandés au client (`client/a-demander-au-client.md`).
- **Double « Demander un devis »** (F3 n° 7, F2 n° 15, R2) : le bouton plein du héros est retiré, l'action principale
  est celle de l'en-tête (R2 : 1 CTA primaire + 1 secondaire) ; le héros garde « Voir les réalisations », posé juste
  après le sous-titre, aligné à gauche (en colonne, il poussait le bouton de bascule sous la flottaison à 1366×768).

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Promesse de rappel sur /services/ | **fait** : « Décrivez-le en quelques lignes, avec plans ou photos si vous en avez : le devis est gratuit, clair et détaillé. » (données methode/faq) | grep `rappelle` dans dist : 0 |
| 9 | F0 | « Le travail relève de… » sur les fiches | **fait** : phrase supprimée ; « Bon à savoir » (conseil du service) rejoint « Le projet » | grep `relève de` : 0 (9 fiches) |
| 10 | F1 | Fiche annexe : héros = dessin | **fait** : tête = photo annexe-05 (1278 px à 1440) ; trait en option dans une section « L'annexe au trait : une partie par service » sous le projet | mesure `svgTete=false` ; capture annexe.png |
| 11 | F1 | Services extensions / toiture / extérieur : même dessin | **fait** : chaque page service montre sa photo propre (annexe-05, transformation-08 longère à toiture neuve, exterieur-04), bornée à sa largeur utile | `svgTete=false` sur 6/6 services ; capture toiture.png |
| 12 | F1 | Accueil en mouvement réduit | **fait** : témoin supprimé, plus d'ouverture d'office ; même composition qu'en normal (photo seule + repères, cartouche fermé, bouton), transitions coupées | 1440/1366/768/390 : `vue=photo`, 0 panneau ouvert, 1 image, mêmes boîtes normal = réduit à 768 et 390 |
| 23 | F1 | R8 site cru | **fait (structure et relief)** : plan décalé gris/blanc derrière chaque photo encadrée, filet épais noir avant chaque intertitre de section, fonds alternés recalculés sur la fiche (projet gris, galerie grise après une séquence ou le trait, liées à l'opposé), cartes de /services/ sans bande, combles éclaircis | planche.png (accueil, fiche, combles, service, cartes) |
| 2 | F2 | Photos au-delà de leur largeur utile | **fait** : `Photo.astro` pose `data-lmax` et `--lmax` ; tête de fiche bornée (`max-width` = largeur_max), duo si la couverture a < 1000 px ou est floue (pierre 498+498, salle de bain 628+628, combles 598+598) ; galerie `max-width: var(--lmax)` ; tête de service bornée (sanitaire-04 698/700) | mesure max(l, h × ratio) ≤ 1,05 × lmax sur 15 pages à 1440 et 390, sauf garage-piscine-04 dans la Sequence (non cité, voir Reste) |
| 3 | F2 | Bande blanche des cartes /services/ | **fait** : cartes paires en `1fr 520px`, photo pleine colonne sous 900 px | écart cadre/photo = 0 sur toutes les cartes à 1440 et 390 ; services-cartes.png |
| 4 | F2 | Pages sous la longueur du cahier | **partiel** : légendes d'ouvrage ajoutées (1 à 5 par fiche) ; rien d'inventé ; la matière manque (`commune`, `contrainte`, `surface_m2` null), demandée au client | WARN page-pauvre conservés (aucun FAIL < 100 mots) |
| 13 | F2 | Trait grossier, photo délavée (zones) | **non fait** : redessiner le trait vectoriel dépasse une révision ciblée ; la consigne du cahier (trait à segments droits, voile) reste. À reprendre en finition si le gabarit passe | — |
| 14 | F2 | Repères, bouton obscur, cartouche | **partiel** : bouton renommé « Voir quel service a fait chaque partie » ; repères non étiquetés (arbitrage) ; 3 services sur 6 = trois parties réelles de l'annexe (on n'invente pas de partie) | capture accueil-1440 |
| 15 | F2 | Appels flottants, devis double, titre | **partiel** : appel aligné après le sous-titre, devis unique (en-tête) ; titre gardé (arbitrage) | `boutonsPleins=1` au premier écran à 1440, 1366, 768, 390 |
| 16 | F2 | « Capacités enregistrées » | **fait** : bloc retiré des six pages service | grep : 0 |
| 17 | F2 | Échange/Devis/Chantier, FAQ, Eric partout | **fait** : déroulé retiré des fiches, sans bouton sur les pages service ; questions filtrées sur la question seule (plus de réponses générales répétées) | `deroule=0` sur 9 fiches |
| 18 | F2 | « Le projet » en une ligne, photos sans légende | **partiel** : légendes d'ouvrage + conseil dans le projet ; lieu, contrainte, résultat absents des données | `leg` 1 à 5 par fiche |
| 19 | F2 | Combles : héros à 40 %, sombre | **fait** : deux vues côte à côte (598 + 598 sur 1280), éclaircies (`brightness 1,32`, table `SOMBRES` de choix.ts) | combles.png |
| 24 | F2 | R2 trop de texte / titres | **fait en partie** par 9, 16, 17 et le retrait du bouton du héros | — |
| 8 | F3 | « chiffrage poste par poste » (étape Devis) | **fait** dans le déroulé (« plus le devis l'est aussi ») ; la page contact garde la phrase d'exemples.json (matière du dossier) | grep pages service et fiches : 0 |
| 7 | F3 | Deux devis pleins | **fait** (voir 15) | idem |
| 21 | F3 | « Autres vues » à une vignette | **fait** : vignette seule au ratio naturel dans 46 rem | — |
| 22 | F3 | Libellés des cartes | **fait** : `RangeeRealisations` affiche le nom du service (`serviceDe`) au lieu du type | dist accueil |
| 5, 6, 20 | F3 | Défilement à l'ouverture d'un repère, terrasse rallumée, bande pâle | **non faits** (plus d'une ligne chacun) | — |

## Fin
Build `scripts/build-site.mjs gabarits/entreprise-generale-v3-d08` (20 pages), élagage, `controle-gabarit` →
`qa/controle-revision.json` : **0 FAIL**, WARN page-pauvre, cliche-metier (cahier), phrases-copiees-accueil
(formulaire du socle). Haut de l'accueil changé (bouton du héros) : apercu.png recopié.

## Reste
- garage-piscine-04 (largeur utile 600) dans la Sequence de garage-et-piscine : rendu ~1120 px effectifs (non cité).
- Trait de l'accueil (n° 13), défilement à l'ouverture d'un repère (n° 5), terrasse (n° 6), bande pâle sanitaire-04 (n° 20).

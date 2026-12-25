# Révision 2 : entreprise-generale-v2-d01 « Numéro direct » (24/12/2026)

Verdict recopié dans `JURY-2.md` (A_REVISER, note stricte 6,35). Mesures : script Playwright du scratchpad (port 6320),
`qa/controle-revision.json` : **0 FAIL**, 14 WARN (page-pauvre ×11, cliché ×2 faits du client, erreur-controle ×1 : capture
du pied KYW à /realisations/ 390 hors image, pied visible à la mesure : top 756 / bas 844 sur 844).

## F0 / F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 1, 13 | Bascule : étape « Pendant » d'un autre bâtiment, légendes contradictoires | Fait | `Bascule` devient « Avant, après » (transformation-01 / -03, deux photos côte à côte). Légendes arbitrées dans `metier.ts` (une vérité par photo, alt compris) : « Grange rénovée : parement en pierre, pignon vitré, abords encore en terre » partout ; transformation-02 = « Bâtiment en pierre en cours d'isolation de façade » (plus « la grange »). grep « Façade de la grange / même type / Pendant » : 0 sur rénovation, toiture, fiche. |
| 2 | Colonne du numéro absente de l'accueil | Fait | Légende sous la photo active : « SERVICE — 0479 25 26 16 » (texte, pas de second bouton) puis le sujet ; suit la ligne active (mesuré : « AMÉNAGEMENTS INTÉRIEURS — 0479 25 26 16 … »). |
| 3 | Intérieurs > 640 px | Fait | `grande()` exclut le service intérieur ; galeries et aperçus bornés. Mesure 1440 : /services/interieur/ max 640 px, salle de bain 640 px, accueil ligne intérieurs 640 px (au lieu de 1376 / 664). |
| 4, 9 | Nom coupé à 360 | Fait | `word-break: keep-all`, horaires de l'en-tête masqués sous 480 px. Mesure par Range à 360 sur 3 pages : 0 mot coupé. |
| 10 | Numéro coupé en deux lignes (colonne, 404, accueil ≤ 768) | Fait | Une ligne insécable, corps en unités de conteneur (`15cqi` / `14cqi`). Mesuré sur 9 cas (index 1440/390, rénovation 1024, fiche, devis 1440/390, accueil 768/360, 404 1024) : 1 ligne, aucun débordement. |
| 11 | Index : liste de texte, petit aperçu, vignettes illisibles à 390 | Fait | Variante `large` de `ListeLiee` : aperçu à 45 % de la largeur au bureau (colonne du numéro déplacée dans une bande claire sous la liste), une grande photo par ligne sous 1024 px. |
| 12 | Deux aperçus et légendes superposés | Fait | Reproduit en fondu croisé (sortant 150 ms + entrant 150 ms). Le sortant disparaît sans transition, l'entrant fond. 10 bascules rapides par page (construction neuve, bâtiment en pierre) : au plus 1 aperçu visible. |
| 14 | Malonne hors de la province | Fait | Les disques deviennent des contours simplifiés des trois provinces, le point est dans la province de Namur (capture zone 1440). |
| 15 | Aucune photo au premier écran (services, fiches 390) | Fait | Service : photo principale à côté du titre (1440 : top 101 px) ou sous le chapeau (390 : top 315 à 354, 269 px visibles) ; colonne du numéro descendue dans « Ce que ça couvre ». Fiche 390 : colonne déplacée après la galerie (top photo 305 à 370). |
| 16 | Avant / après petit, derrière des onglets, absent de l'accueil | Fait | Deux états côte à côte, en grand (500 px, largeur utile des sources : jamais agrandies), étiquettes condensées au filet brique ; remonté à l'accueil en bande claire (le chantier sort des vignettes pour ne pas se répéter). Trois états : non, voir correction 1. |

## F2
| # | Correction | État | Pourquoi / preuve |
|---|---|---|---|
| 5 | Photos de la grange répétées sur Rénovation | Fait | La galerie exclut la photo d'ouverture et celles de l'avant/après : avant ×2 (aperçu de liste, avant/après) au lieu de ×3, « pendant » ×1. |
| 6 | Schéma de zone en bulles | Fait | Voir 14. |
| 17 | Grilles à trous, pas d'image maîtresse | Fait | `vignettes--compte` : colonnes selon le nombre de photos (2, 3 ou 4 → 1, 3, 2 colonnes), intérieurs bornés à 640 px. |
| 18 | Même rythme sur 21 pages | Fait en partie | Section claire (papier #EDE8E1, texte noir, mêmes filets) : accueil (avant/après), services (« Ce que ça couvre »), index (appel), entreprise (engagements). Bandes d'images pleine largeur : non, les sources utiles font 500 à 1300 px. |
| 19 | « 6 dont 6 en cours » et « (en cours) » sous chaque photo | Fait | L'état est dit une fois (« Photos prises pendant le chantier ») dans la colonne et sous la galerie ; vues finies en tête de galerie. Aucune vue finie n'existe pour la maison à baie cintrée. |
| 20 | Entreprise en extrait de registre | Fait en partie | TVA, ONSS, forme et capacités passent en mentions en petit corps. Portrait du fondateur : aucune photo au dossier (ajouté à `a-demander-au-client.md`). |
| 21 | « Ce que ça couvre » maigre, garage sans photo | Fait en partie | Un cas photographié par inclus quand une photo du service le montre (Extensions : « Garages » → élévation d'un garage ; Rénovation : « Ouverture de baies » → mur porteur). Déroulé et matériaux par service : aucune donnée, demandés au client ; page-pauvre reste en WARN (11). |
| 22 | Construction neuve liste une extension | Fait | Les chantiers sont filtrés par type du service (titre « Chantiers de ce type » seulement s'il y en a). |
| 23 | « Détail » sur la seule première ligne | Fait | « Détail → » visible sur les six lignes (mesuré : 6/6), en clair sur la ligne active. |

## F3
| 7 | 404 à 1024, bande sombre sous le pied KYW | Non fait : non reproduit à la mesure du contrôle (pied visible, aucun FAIL). |
| 8 | Combles dans « Chantiers de ce type » de Rénovation | Fait (voir 22). |
| 24 | Numéro final coupé, grand vide (768) | Fait : une ligne ; section de fin sans hauteur d'écran sous 1024 px (80vh au plus au-delà). |
| 25 | Filtres sur trois lignes à 390 | Fait : rangée défilante (`min-width: 0` sur le fieldset, sinon il déborde : 764 px mesurés avant correction). |

`apercu.png` recopié (haut de l'accueil changé : légende service + numéro).

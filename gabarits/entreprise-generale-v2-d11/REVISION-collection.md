# REVISION-collection · entreprise-generale-v2-d11 « Fiche à filets » (24/12/2026)

Entrée : section « d11 » de `data/portfolio-entreprise-generale-v2/REVUE-COLLECTION.md` (§ 7) et défauts communs
qui concernent d11 (§ 3 : méta-discours photo, « Fini » montré en premier, fiches sans récit ; § 5 : espace avant
la virgule). Ordre suivi : F0, F1, F2.
Preuves : build `scripts/build-site.mjs`, script Playwright maison (`launch` de browser.mjs) sur le port 6340, à 1440
et 390, en mouvement normal et réduit. Grep sur `dist/gabarits/entreprise-generale-v2-d11/`. Captures dans
`<scratchpad>/entreprise-generale-v2-r3/`, hors dépôt.

## F0
| Correction | État | Preuve |
|---|---|---|
| Faux avant/après : « Le même chantier photographié à 3 moments » sur des vues différentes | fait | `actifs.json` n'a aucun champ « vue ». Les 9 fiches ont donc été vérifiées à l'œil sur les fichiers (planche des photos). Deux vraies séries existent : la grange (`transformation-01/02/03`, même pignon vu de face : avant, isolation, rénovée) et la maison à baie cintrée (`neuf-04` puis `neuf-01` : même arche, coffrée puis vitrée). Elles sont déclarées dans `SERIES` (metier.ts), et `parEtat` ne rend plus que ces séries, dans l'ordre chronologique. Les vues différentes ne passent plus en comparaison : perron puis trottoir (abords, `exterieur-03` ≠ `exterieur-04` : autre porte, autres marches), baignoire puis douche (salle de bain), fouilles puis piscine, combles. Le texte nomme l'objet commun : « Le même pignon, vu du même côté, à 3 moments : avant travaux, puis en cours, puis fini. » Le titre des fiches devient « La même baie cintrée, état par état ». Grep : `etats-cote` ne figure plus que sur l'accueil, `/realisations/batiment-en-pierre/` et `/realisations/maison-brique-baie-cintree/`. « photographié à » : 0 occurrence. |
| Défaut commun § 3.1 (méta-discours, comptes de photos) | fait | La rubrique de repli « États photographiés » (« En cours · 3 pièces ») réapparaissait sur 7 fiches quand la comparaison tombait : elle est supprimée. Ont aussi été retirés le nombre de photos du registre (« 3 photos »), « Autres pièces agrafées : N » (le titre reste, sans compte) et « 9 fiches, chacune avec ses photos » sur l'accueil (remplacé par la liste des types de travaux, lue dans les données). Grep `[0-9] photos?` et « États photographiés » : 0. |

## F1
| Correction | État | Preuve |
|---|---|---|
| L'état « Fini » apparaît en premier alors que le texte annonce « avant, puis en cours, puis fini » | fait | La règle `.etats-cote .etat--dernier { order: -1 }` (sous 900 px) est supprimée, et `order: 0` est retiré au-delà de 900 px. Mesure à 390 (mouvement normal et réduit) : État 1 Avant travaux y = 1513, État 2 En cours y = 1840, État 3 Fini y = 2166. À 1440 : x = 112, 473, 834 sur la même ligne. |
| Hero : photo à contre-jour d'un volume inachevé, tampon BCE posé sur l'image | fait | Photo d'ouverture : `photos/exterieur-05.webp` (pavage et perron en pierre bleue devant la maison, `phase: fini`, net, plein jour). Elle remplace `exterieur-07` (maison en blocs à contre-jour, échafaudage). Cette photo n'ouvre aucun autre gabarit et n'apparaît pas ailleurs sur l'accueil : la vignette des abords reste `exterieur-01`. Le tampon BCE sort de l'image : il est posé dans la marge, sous la légende. Mesure : 0 recouvrement entre la boîte du tampon et celle de l'image, à 1440 (image 155-528, tampon 609-697) et à 390 (image 380-647, tampon 728-793), en mouvement normal et réduit. Diversité : `directions.json` (d11 : `photo_ouverture` = exterieur-05, `chantier_ouverture` = abords-pierre-bleue, 2 directions sur ce chantier avec d05). `matrice-diversite.py` : 0 FAIL ; le seul WARN porte sur d03 et ne vient pas de cette révision. `apercu.png` recopié. |
| « devis gratuit » répété 20 fois ; fiches et services pauvres (157 à 190 mots) | fait | `Cloture` prend une prop `texte` : la phrase « Un devis gratuit, clair et détaillé. » reste sur l'accueil, et le chapeau de /devis/ garde la sienne. Ailleurs, la clôture reprend la réponse « Comment vous joindre ? » de la FAQ des données ; elle n'a pas de phrase sur /zone/, qui montre déjà cette réponse. `cliche-metier` : 20 → 2. Fiches : sous « Services liés », « Ce service comprend : … » (postes `inclus`) ; rubrique « Qui suit nos chantiers » (réponse de la FAQ) ; description de chaque fiche du même type. Services : rubrique « 04 Questions » (trois réponses de la FAQ : qui suit le chantier, où, quels travaux). Mots mesurés par le contrôle : fiches 232 à 244 et plus (avant 157 à 190), services 233 à 250 et plus (avant ~162). Tout vient des données, rien n'est inventé. Restent sous 250 : 9 pages à 232-244 mots (WARN, consigne 7 : pas de gonflage). Commune, année et durée des chantiers restent absentes (`null`) : la demande est déjà dans `client/a-demander-au-client.md`. Une ligne y est ajoutée pour des séries avant/après prises du même point de vue. |

## F2
| Correction | État | Preuve |
|---|---|---|
| « Eric Depasse , Fondateur » : espace avant la virgule | fait | Le HTML ne contenait pas d'espace (`<span class="personne__nom">Eric Depasse</span><span class="personne__role">, Fondateur…`). L'espace venait du rendu : nom en Courier Prime (chasse fixe), virgule du rôle en Public Sans. Le rôle passe dans la police du nom dans les listes à cases (`.cases .personne__role`), sans toucher au composant `Personne` du socle. Mesure à 1440 et 390 : écart de 0 px entre la fin du nom et la virgule, qui suit le nom sans blanc visible (capture `equipe-1440.png`). |

## Contrôle final
`controle-gabarit` (port 6340, `qa/controle-revision.json`, copié dans `controle.json`) : **0 FAIL**, 12 WARN
(page-pauvre 10, dont /zone/ à 150 mots, inchangé et hors de cette liste ; cliche-metier 2, accueil et /devis/, fait
présent dans les données). Avant : 0 FAIL, 36 WARN.

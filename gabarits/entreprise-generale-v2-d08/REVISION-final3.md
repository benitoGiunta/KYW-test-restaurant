# REVISION final3 · entreprise-generale-v2-d08

Verdict : `JURY-final3.md` (A_REVISER, 6,75). Preuves : `scripts/q.sh` journaux `entreprise-generale-v2-revf3-*`,
mesures Playwright (script `<scratchpad>/entreprise-generale-v2-revf3/mesure.mjs`, 1440/1024/390), contrôle
`qa/controle-revision.json`.

Avant : 0 FAIL, 28 WARN (phrases-copiees-accueil 10, page-pauvre 15, cliche 2, epinglage 1).
Après : voir fin de fichier (contrôle complet relancé après la dernière correction).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 12, 1 | F1 | Grille « Six réalisations » pleine | fait : 3 x 2 sans tuile double (`.planches--trois`), vignettes interdites (annexe-05, neuf-01) exclues | 1440 : 6 tuiles 420 px sur 2 rangées (y 2513/2978 à 1024), plus de colonne vide |
| 13, 3 | F1 | Photos portrait perdues dans des boîtes grises | fait : boîte grise retirée, légende à côté de la photo (grille photo / cartouche, `--lmax` posé par PhotoReperee) ; portraits ≥ 400 px sur toute la ligne, petits par deux à ≥ 1280, seuls sur la ligne entre 720 et 1279 | bâtiment en pierre 1440 : photo 500×755 + cartouche 321 ; combles 1024 : 200×356 + 399 (au lieu de 83 px). Les sources à `largeur_max` 200 ne sont pas agrandies (flou) |
| 14 | F1 | Légende du héros en sortie de base | fait : une phrase par repère (rôle de l'ouvrage, gain pour le client ; matière générique du métier) + lien « Voir <service> » ; plus de « poste », « lot » | capture 1440 : « Murs en blocs. Les murs en blocs forment la structure… » |
| 15 | F1 | Fiches sans récit | partiel : ordre avant travaux → en cours → terminé (tri stable, intertitres de phase), relevé nommé par photo. Demande, commune, année, durée restent `null` au dossier (déjà dans `client/a-demander-au-client.md`) : rien d'inventé | phases mesurées : bâtiment en pierre « Avant travaux > En cours », garage « En cours > Terminé » |
| 16 | F1 | /entreprise/ sans image, redite | fait : section « L'équipe sur un chantier » (garage-piscine-04, deux ouvriers sur les fondations, visages non reconnaissables, repère « fondations ») ; section de cartes qui redisait le registre supprimée ; étape du devis sous le cartouche. Portrait du fondateur : `null` (à demander) | 1 image dans main à 1440/1024/390 |
| 2 | F2 | Signature : quatre traits au repos | fait : les quatre traits du premier écran tracés au repos (0,55), l'actif plein et plus épais, aussi à 390 (le svg n'est plus masqué ; tracé recalculé sur le DOM par Reperage) | `traits 4/4` à 1440, 1024 et 390 |
| 4, 5 | F2 | Section annexe : 4 photos, chapeau confus | fait : annexe-07, 02, 03, 04 ; « Le même chantier que la photo d'ouverture, quatre vues plus loin… » ; sujet des photos retiré ici (repris sur la fiche) | capture 1440 |
| 6, 22 | F2 | Phrases de l'accueil recopiées | fait : lots de l'accueil sans résumé ni postes (renvoi aux chantiers qui les montrent), présence et liste des capacités retirées de « Qui fait vos travaux », légendes des 4 vues annexe masquées | phrases-copiees-accueil 10 → 0 |
| 7, 18 | F2 | Étiquettes blanches et « 1 » isolé sur les vignettes | fait : plus d'étiquette posée sur la photo ; 2 ou 3 repères par vignette, listés sous l'image | capture 1440 ; scrollWidth 390 = 390 |
| 17 | F2 | Annexe bois en chantier en tête | fait : vignette annexe-05 (fini, baies coulissantes posées) sur /realisations/ ; absente de l'accueil (consigne) | `VIGNETTES` |
| 19, 10 | F2/F3 | Notes de service administratives | fait : construction, toiture, intérieur : ce qui se vérifie avant de chiffrer ; extensions sans la phrase générale | `NOTES` |
| 20 | F2 | Petits textes gris | partiel : déjà 14 px (étiquettes 0,875 rem, `--c-discret` #5c5c58 à 7:1) ; tableau d'accueil réduit à 5 cases lisibles | tokens.css |
| 21, 8 | F2/F3 | « Planche n » muet, « poste », « lot » | fait : relevé nommé par le début du sujet (« Dalle de béton », « Mur en blocs », « Élévation d'un garage ») ; « Travaux visibles sur ces photos », « Photos du chantier » | relevé mesuré sur garage, combles, bâtiment |
| 23, 11 | F2/F3 | Carte de zone sans noms | fait : Prov. de Namur, Hainaut, Brabant wallon écrits sous leur lettre, Namur (point) et Malonne situés | 13 px à 390, 21 px à 1440, aucun nom hors du svg |
| 24 | F2 | /realisations/ : blanc sous la grande carte | fait : grille 3 x 3 sans tuile double | 9 tuiles, rangées alignées (écart de hauteur ≤ 51 px selon le nombre de repères) |
| 25 | F2 | Garage absent | fait : garage-piscine-03 (« Élévation d'un garage en blocs et brique », même chantier dans actifs.json) ajoutée par `PHOTOS_PLUS`, sans repère (positions non relevées) | relevé : « Élévation d'un garage » |
| 26 | F2 | « Baie courbe en attente » | fait : « assise de la baie courbe » | héros |
| 9 | F3 | Ordre des repères du héros | fait : portique, murs, étais, baie | capture 1440 |
| 27 | F3 | « Un apprenti » | fait : minuscule après le premier nom | /entreprise/ |
| 30 | F3 | Colonne épinglée 221 vh | fait : epinglage-trop-long garage disparu ; fiche technique collante à partir de 1280 seulement (FAIL chevauchement à 1024 apparu pendant la passe) | contrôle ciblé garage + annexe bois : 0 FAIL |
| 28, 29, 31 | F3 | 404 photo, cartes orphelines du devis, moitié droite du devis | non fait : hors plafond de réponses (F3 non gratuits) | — |

Reste : WARN page-pauvre (le cahier interdit de gonfler) ; epinglage-trop-long annexe-bois-terrasse (151 vh, apparu avec les
nouveaux noms du relevé) ; 404 et devis (F3).

## Contrôle final
Build OK. `controle-gabarit` (21 pages) : **0 FAIL, 18 WARN** (page-pauvre 15, cliche-metier 2, epinglage-trop-long 1) →
`qa/controle-revision.json`. `apercu.png` recopié (haut de l'accueil changé : traits et légendes du héros).

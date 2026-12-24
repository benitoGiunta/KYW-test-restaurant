# Direction photo : inventaire et affectation (D3)

Inventaire produit par un script hors dépôt (dimensions, luminance, température, centroïde des contours). Les points focaux retenus ont été corrigés à l'œil sur planche contact : le centroïde automatique tombait près du centre pour toutes les photos. Largeur d'affichage maximale = largeur native / 1,2 (en px CSS).

| Fichier | Natif | Sujet | Point focal | Lum. / contraste | Max affichage | Statut |
|---|---|---|---|---|---|---|
| 01-facade-vitrine-noel | 1600×1200 | façade de pierre, vitrine de Noël, nuit | 50 % 55 % (porte) | 91 / 56, chaude | 1333 px | héros Infos (contenu ≤ 1320 px) |
| 02-facade-jour | 2000×1500 | façade de jour, **enseigne verte** | 70 % 25 % (enseigne et vitrines) | 128 / 59, chaude | 1666 px | héros Maison |
| 03-salle-colonne | 1500×2000 | salon, colonne, tables | 50 % 45 % | 98 / 60 | 1250 px | Accueil (salon) |
| 04-salle-tableau-rayures | 1500×2000 | rayures, tableau doré | 50 % 35 % (tableau) | 103 / 76 | 1250 px | Maison (diptyque) |
| 05-salle-fenetre | 1500×2000 | fenêtre, rideaux, table | 45 % 50 % | 99 / 67 | 1250 px | Maison (diptyque) |
| 06-patisserie-millefeuille | 2000×2000 | tranche feuilletée sur fond crème | 50 % 42 % | 178 / 67 | 1666 px | héros Carte |
| 07-patisserie-entremets-chocolat | 2000×2000 | entremets chocolat, **étiquette**, plateau noir | 45 % 55 % | 43 / 37 | 1666 px | **héros Accueil** (objet directeur) |
| 08-patisserie-entremets-rouge | 2000×2000 | entremets rouge, étiquette | 50 % 55 % | 73 / 42 | 1666 px | Accueil (comptoir) |
| 09-patisserie-dome-chocolat | 640×888 | dôme chocolat, étiquette | 50 % 50 % | 112 / 49 | **533 px** | Carte (pâtisseries), ≤ 440 px |
| 10-patisserie-entremets-dore | 1013×1175 | entremets doré au ruban, étiquette | 50 % 45 % | 145 / 58 | **844 px** | Comptoir (fêtes), ≤ 640 px |
| 11-pain-rond-croute | 1500×2000 | pain rond | 50 % 55 % | 157 / 58 | 1250 px | Comptoir (pains) |
| 12-pain-rond-craquele | 1500×2000 | pain craquelé | 50 % 55 % | 147 / 56 | 1250 px | Comptoir (pains) |
| 13-pain-aux-graines | 1500×2000 | pain aux graines | 50 % 60 % | 162 / 61 | 1250 px | Comptoir (pains) |
| 14-pain-campagne | 1500×2000 | pain de campagne | 50 % 60 % | 162 / 52 | 1250 px | Comptoir (pains) |
| 15-mie-baguette | 2000×1500 | mie et croûte de baguette | 45 % 50 % | 155 / 35 | 1666 px | héros Comptoir |
| 16-viennoiseries | 960×1280 | croissants | — | — | — | **écartée** (banque d'images) |
| 17-chocolat-epices | 853×1280 | chocolat, épices | — | — | — | **écartée** (banque d'images) |
| 18-cupcakes-orange | 960×1280 | cupcakes | — | — | — | **écartée** (banque d'images) |
| 19-logo.png | 330×150 | logo doré | — | — | 275 px | imprimé en noir sur l'étiquette |

## Affectation (une photo au plus une fois par page ; jamais deux fois en héros)
| Page | Héros (ratio bureau / mobile) | Photos de support |
|---|---|---|
| Accueil | 07 (1:1 / 1:1), fondue dans le plateau | 08 (1:1), 03 (3:4) |
| Carte | 06 (21:9 / 1:1) | 09 (3:4) |
| Comptoir | 15 (21:9 / 1:1) | 11, 12, 13, 14 (3:4), 10 (1:1) |
| Maison | 02 (21:9 / 1:1) | 04, 05 (3:4) |
| Infos | 01 (21:9 / 1:1), contenu ≤ 1320 px | — |

Substitut graphique (étiquette typographique sur plateau) : chocolaterie (Comptoir), commandes (Carte), adresse (Infos).

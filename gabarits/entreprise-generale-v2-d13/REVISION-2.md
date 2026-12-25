# REVISION-2 · entreprise-generale-v2-d13 (jury p2, verdict A_REVISER, note stricte 6,3)

Build OK (`scripts/build-site.mjs`). `controle-gabarit` : **0 FAIL**, 25 WARN (`qa/controle-revision.json` : 16 page-pauvre,
5 image-surdimensionnee, 3 cliche-metier, 1 phrases-copiees-accueil). Mesures maison (script Playwright, 20 pages × 1440,
1024, 768, 390, 360) avant → après : images affichées au-delà de `largeur_max` 35 → 0 ; photos en bandeau (> 2,2:1) à 768
17 → 0 ; choix hors écran (filtre, sélecteur de travaux) 14 → 0. Accueil et devis : 7 choix sur 7 dans le premier écran à
1440, 1280, 1024, 768 et 390 (avant : 4 sur 7 à 390). `grep samedi|dimanche|Fermé, ouvre` dans dist : 0 page (avant : 21).

| # | Niv. | Correction | État | Preuve / raison |
|---|---|---|---|---|
| 1 | F0 | Horaires du week-end non sourcés | fait | `Horaires.astro` ne rend plus les groupes sans plage ; statut d'ouverture retiré sur devis et zone (`statut={false}`) ; `Demande` filtre « fermé » au succès. grep dist : 0. |
| 2 | F1 | Titre coupé « Transformatio / n » à 1024 | fait | fiche en une colonne de 1024 à 1279, deux colonnes 1,5/1 dès 1280 ; `h1` sans coupure de mot, `text-wrap: balance`. |
| 3 | F1 | Intérieurs agrandis | fait | `Photo.astro` pose `data-lmax` (largeur utile, 640 au plus pour un intérieur) ; `d13.css` plafonne le cadre (`.cadre:has(> img[data-lmax])`). Mesure : 0 image > largeur_max. |
| 4 | F2 | Accueil/devis 1440 tassés à gauche | fait | au repos : une colonne, question centrée, mosaïque 12 colonnes (80-1360 px) ; photo d'appoint 240 px à droite du titre (≥ 1280), aucune sous 1280 (cahier : pas d'encart au repos). Capture `apercu.png`. |
| 5 | F2 | Autres photos agrandies | fait | même plafond (transformation-03/-01 à 500, garage-piscine-04 à 600, terrasse-05 à 700). |
| 6 | F2 | « Qui répondra à vos questions » | fait | « L'entreprise et son fondateur ». |
| 7 | F2 | Vignette intérieurs illisible | fait | `PHOTO_PAR_SERVICE.interieur` = sanitaire-08 (accueil, encart). |
| 8 | F3 | Champs du récapitulatif / carte seule à 768 | fait | `align-items: start` au récapitulatif ; dernière carte impaire centrée à sa largeur (640-1023). Engagements non touchés. |
| 9 | F3 | Photo répétée (bâtiment en pierre), BCE répété | fait | tête = « après », section « Avant et pendant les travaux », pas d'encart dans la demande (`photo={false}`) ; numéros BCE/TVA repliés. |
| 10 | F0 | Filtre des réalisations coupé à 390/360 | fait | grille de deux colonnes (« Tout voir » sur toute la largeur) ; mesure : 0 choix hors écran. |
| 11 | F1 | Sélecteur de travaux coupé | fait | même grille de deux colonnes, libellés à la ligne. |
| 12 | F1 | Mobile : photo avant la question | fait | au repos, pas d'encart sous 1024 (la photo arrive après le choix) ; chapeau raccourci (« Six réponses courtes ; … »). 390 : légende à y 335, 7 choix visibles. |
| 13 | F1 | Photo petite, sombre, chantier non fini | partiel | photo de repos = exterieur-04 (ouvrage fini, clair). Demi-écran à fond perdu non appliqué : le cahier exige « aucune photo de fond », question centrée et mosaïque qui remplit le bas (correction 4, même verdict) ; h1 déjà au maximum du cahier (64 px). |
| 14 | F1 | Succès trompeur (mailto) | fait | titre « Dernière étape : envoyez l'e-mail. » + première ligne « Envoyez l'e-mail qui vient de s'ouvrir ». Envoi serveur hors périmètre d'une maquette statique. |
| 15 | F1 | « Ce que montrent les photos » recopie les légendes | fait (sans récit) | section retirée. Demande, solution, durée, résultat : absents du dossier (null), ajoutés à `client/a-demander-au-client.md`. Fiches 132-220 mots (WARN page-pauvre, pas de FAIL). |
| 16 | F1 | Portrait d'Eric Depasse, phrase de sa bouche | non fait | `equipe[].photo` null et consigne « aucun visage » ; aucune citation au dossier. Demandé au client. |
| 17 | F2 | Légendes en texte alternatif | fait | `legende()` coupe au premier « : » (le détail reste dans l'alt) ; « , en cours » au lieu de « (chantier en cours) ». |
| 18 | F2 | Cartes redondantes | fait | type et légende retirés : titre + résumé. |
| 19 | F2 | Bandeaux à 768 | fait | encart en 3/2 de 360 px au plus (640-1023) ; mesure : 0 bandeau. |
| 20 | F2 | Services : liste maigre, photo petite | fait | `.duo` 1/1,3 avec photo 3/2 pleine colonne, alignée en haut ; pleine largeur sous 900 (plafonnée à sa largeur utile). |
| 21 | F2 | « Ajouter » ne ressemble pas à un bouton | fait | ligne vide en ambre soulignée (`data-vide`), ligne remplie suivie de « · modifier ». |
| 22 | F2 | L'idée disparaît hors formulaire | partiel | réalisations : le filtre prend la réponse « Quels travaux ? » gardée en mémoire et l'affiche (« Selon votre réponse à la demande : … », lien vers la demande). Entreprise : la demande est déjà en bas de page ; jauge globale non ajoutée. |
| 23 | F2 | Zone sans carte | partiel | le texte qui expliquait l'interface est remplacé par un fait (siège à Malonne, quatre zones). Carte non dessinée : le dossier ne donne que « Malonne et environs » et trois provinces, aucune commune servie ; une carte inventerait une couverture. Demandé au client. |
| 24 | F2 | Mentions du registre recopiées | fait | entreprise : « Ce que vous pouvez vérifier » + phrase de garantie, numéros dans un `<details>` ; services : « Accès à la profession reconnu pour ces travaux (…), inscrit à la BCE ». |
| 25 | F3 | Questions 2-6 centrées en hauteur | fait | `justify-content: flex-start`. |
| 26 | F3 | Champ e-mail décalé | fait | voir 8. |
| 27 | F3 | Nom sur deux lignes (en-tête 390) | non fait | demande une refonte de l'en-tête du socle (trois actions) ; coût > une ligne. |
| 28 | F3 | Titre en 3-4 lignes à 1024 | fait | voir 2. |
| 29 | F3 | Listes des services liés pâles | fait | corps courant, `--c-texte-2`. |
| 30 | F3 | Libellés d'étapes qui se touchent à 768 | fait | masqués sous 900 px. |

## Reste
- WARN image-surdimensionnee (5) : cadres plafonnés dont le `sizes` annonce encore la colonne entière (combles, salle de bain,
  terrasses, rénovation) ; à resserrer par page si le jury le relève.
- À 1440 la légende de la photo d'appoint descend jusqu'au haut de la ligne de la question (boîtes, pas de texte superposé :
  la question est centrée, la photo à 1120 px).

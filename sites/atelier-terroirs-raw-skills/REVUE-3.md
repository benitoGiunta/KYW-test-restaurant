# Revue raw-skills · L'Atelier Terroirs · passe 3

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 6)

Lecture en une ligne : un restaurant-bar de terroir dont la silhouette de moulin à poivre découpe les photos ; les images floues et les cartes de partage tronquées de la passe 2 ont disparu.

Preuves : `QA-revue3.md` et planches home et carte (postérieures au `dist/`) ; contrôle maison sur 5 pages x 5 largeurs (1440, 1024, 768, 390, 360), avec `/atelier/` et `/infos/` que le QA n'a pas capturées.

## Corrections annoncées dans REVISION-2

| finding passe 2 | état | preuve |
|---|---|---|
| F1-1 cartes OG | tenu | 4 fichiers 1200 × 630 relus : titres entiers dans le panneau sur une ou deux lignes, apostrophe « ’ », polices du site ; `public/og` identique à `dist/og` ; chaque page pointe sa carte |
| F1-2 photo floue (Infos) | tenu | terrasse nette ; aucun agrandissement au-delà de 1,05 (DPR compris) sur `/infos/` aux 5 largeurs |
| F2-1 étagère | tenu | aucun agrandissement au-delà de 1,05 sur `/atelier/` aux 5 largeurs ; les 5 bouteilles sont entières à 1440 et 390 (captures de fenêtre) |

## Contrôles

- 5 pages x 5 largeurs : 0 erreur console, 0 réponse >= 400, 0 débordement, 0 violation axe, un seul h1, `noindex`, mention KYW, un logo, JSON-LD.
- 17 liens internes et ancres valides, 0 mort.
- Carte : 26 plats confrontés à `donnees.json`, 0 écart de prix ; les 5 plats à emporter sont résumés par une fourchette.
- CLS 0 et LCP mobile 0,2 à 1,4 s (repris de `QA-revue3.md`, non remesurés).

## Scores /10

- Design 7,5 : les deux images floues sont corrigées, silhouette et palette tenues ; les rangées mobiles occupées par la seule mascotte coûtent de la hauteur.
- Usabilité 8,5 : 17 liens valides, sommaire mobile de la carte, 0 débordement.
- Créativité 7 : la silhouette de moulin et les bandes de grains restent propres au lieu.
- Contenu 8 : aucun fait faux relevé ; salles, vignerons et horaires présents.
- Technique 8,5 : 0 erreur, 0 violation axe, CLS 0, cartes de partage correctes.

## Findings

Aucun F0, F1 ni F2.

- F3-1 (reste) : `carte.astro`, section des menus et de l'emporter : « Prix du dernier relevé », « au dernier relevé », vocabulaire de fabrication. Écrire « Prix indicatifs, à confirmer sur place ».
- F3-2 (reste) : pied de page à 1440, la ligne des horaires se coupe au milieu des plages (« jeu.–ven. / 10 h–23 h », « dim. / fermé » ; planche maison Atelier et Infos). Une ligne par plage.
- F3-3 (reste) : à 390, carte et infos, la mascotte occupe seule une rangée avant le titre (`atelier-terroirs-item/planche.png`, m-01). La placer à côté du titre.
- F3-4 (reste) : meta description de `/atelier/` à 176 caractères (cible 160).
- F3-5 (reste) : surtitre au-dessus des h1, h1 d'Infos réduit à l'adresse, pastilles « Midi / Soir » sans légende, grand vide avant « Sur l'étagère ».
- F3-6 : `carte.astro:40`, la planche apéritive est agrandie 1,13 fois à 1440, 1024 et 768 (fichier 360 × 480 dans un cadre 360 × 540). Ajuster `sizes` à environ 405 px.

## Écartés après contrôle

- 404 du QA (contraste, cible 128 × 20) : réponse brute du serveur ; `404.html` passe axe sans violation.
- « Réserver une table » sans changement au survol (h-01 du QA) : faux positif ; mesuré, fond terracotta vers vert nuit et rayon modifié.
- Zones vides sur `/atelier/` en capture pleine page : artefact de capture ; les images sont chargées et peintes en capture de fenêtre.
- Tirets signalés par l'audit : demi-cadratins des plages horaires, aucun cadratin dans le texte relevé.

## Hypothèses

- Liens externes (réservation, réseaux, carte-cadeau, Maps) non appelés.

## Ce qui est bien

1. La silhouette du moulin, tenue sur toutes les pages et largeurs.
2. Les cartes de partage, désormais lisibles et cohérentes avec le site.
3. Le bloc des trois salles de réunion, complet et sourcé.

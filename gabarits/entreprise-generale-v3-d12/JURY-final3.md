# Jury final 3 — entreprise-generale-v3-d12 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.75 < 7.2","3 F0/F1 (dont 1 des règles v3)","10 F2 design/usabilité > 2"],"note_stricte":6.75,"notes":{"design":7,"usabilite":7,"creativite":6,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne depuis 2010 : construction, rénovation et aménagements, du gros œuvre à la terrasse.","services":"Construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade ; aménagements intérieurs ; aménagements extérieurs.","contact":"Téléphone 0479 25 26 16 et « Demander un devis », dans l'en-tête et le héros.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"defaut"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"partielle"}
```

- Verdict : **A_REVISER** — note stricte 6.75 (< 7.2) ; 3 F0/F1 (dont 1 des règles v3) ; 10 F2 design/usabilité (> 2).
- Notes : design 7, usabilité 7, créativité 6, contenu 6.5. Étalon : en dessous (gabarit 6.5/6 contre 8/7).
- Grille : services visibles ok ; hiérarchie défaut ; interaction utile ok ; pages structurées ok ; finition pro défaut ; segment équilibré défaut.
- Signature image fixe : partielle.

## Corrections (dans l'ordre du verdict)

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F2 | design | Signature partielle : la bande centrée découvre sa photo sur toute la largeur et révèle le résumé, mais garde sa hauteur (342 px à 1440, au lieu de 40 à 56 vh) ; à l'arrêt l'écart avec les voisines reste modeste (signature-*.jpg). |
| 2 | F2 | contenu | Sous 700 px, le résumé des six services est masqué (display: none) alors que le cahier le veut toujours visible sous le nom au mobile (composants_cles, mobile_390). |
| 3 | F2 | contenu | Écran 2 de l'accueil : compteur « Nos six métiers en images » et phrase « Trois familles de travaux, deux métiers chacune. Chaque bande mène à la page du service. », qui décrit l'interface (sous 900 px ce sont des cartes). |
| 4 | F2 | contenu | La section engagements prévue au cahier (qualité du travail et présence sur le terrain, engagements[] des données) est absente, remplacée par les étapes « Devis » et « Chantier » de la méthode. |
| 5 | F2 | design | Vides dans les fiches : « Pour un projet semblable » réduit à un bloc étroit (garage-et-piscine, batiment-en-pierre), vignette isolée sous « Les travaux réalisés » (garage), galerie « En images » des combles avec deux vues sombres minuscules et un tiers vide. |
| 6 | F3 | design | Accueil à 1440 : la photo d'ouverture (terrasse-06, nette et finie) occupe un cadre étroit de 518 px dans un grand aplat bleu. |
| 7 | F3 | design | Vues de la grange (section étape par étape) sombres sous ciel couvert, et annexe en brique encore en coque reprise en grande bande sur /realisations/. |
| 8 | F3 | usabilite | « Combles aménagés » figure parmi les chantiers de la page Rénovation ; libellés « Extension » et « Aménagement intérieur » sur les cartes contre « Extensions et annexes » et « Aménagements intérieurs » ailleurs. |
| 9 | F3 | contenu | « De l'échange au chantier » identique sur toutes les pages services ; 14 pages sous 250 mots environ (WARN page-pauvre). |
| 10 | F3 | technique | Images agrandies ×1,36 à ×1,61 (renovation-03, garage-piscine-08, transformation-02) ; transformation-01 servie en 1200 px pour 500 px affichés. |
| 11 | F1 | design | accueil-haut-1366x768.jpg : l'unique photo du héros est un dallage, le visiteur pense d'abord à un paveur ; 3 des 6 réalisations de l'accueil montrent aussi dallage ou piscine. Mettre la maison en brique à baie cintrée, ou trois images (neuf, rénovation, aménagement). |
| 12 | F1 | usabilite | contact-envoi-1440.jpg : après « Préparer l'e-mail de ma demande », « il reste à l'envoyer » depuis sa messagerie ; des demandes se perdront. Envoyer depuis le site et confirmer la réception. |
| 13 | F2 | design | accueil-haut-1366x768.jpg et planche-accueil-reduit-pleine.jpg (768/390) : la flèche de « Construction neuve et gros œuvre » flotte loin du texte et le lien colle à « Extensions et annexes ». Placer la flèche après le dernier mot, espacer régulièrement, une seule colonne sous 1024. |
| 14 | F2 | contenu | signature-1440x900-bande1.jpg : « Nos six métiers en images » et « Trois familles de travaux, deux métiers chacune. Chaque bande mène à la page du service. » décrivent l'interface. Supprimer, titrer sur le besoin du client, et retirer le bouton « Nos services » qui redouble la liste du héros. |
| 15 | F2 | design | signature-1440x900-bande1.jpg, bande6.jpg et signature-1366x768-bande3.jpg : au repos, le résumé disparaît et laisse un grand aplat bleu vide ; en actif, un voile à bord flou brouille la photo. Garder le résumé toujours visible et séparer nettement texte et image. |
| 16 | F2 | design | planche-accueil-reduit-pleine.jpg et planche-realisations-batiment-en-pierre-reduit-pleine.jpg : photos d'étapes en portrait et paysage de largeurs différentes, grand vide à droite, images sombres. Cadre commun 4:3, mêmes points de vue, photos éclaircies. |
| 17 | F2 | contenu | planches realisations-*-reduit-pleine.jpg et controle.json (page-pauvre, 170 à 203 mots) : les pages réalisation listent des postes sans raconter. Ajouter besoin, difficulté, solution, commune, durée et résultat. |
| 18 | F2 | usabilite | planche-realisations-normal.jpg (390/360) : filtres coupés (« Construction neuve et g »), les autres choix sont cachés. Passer les boutons à la ligne ou utiliser une liste déroulante. |
| 19 | F2 | usabilite | planche-accueil-reduit-pleine.jpg (390/360) : la phrase et « Demander un devis » passent après les six liens. Les remonter sous le titre et réduire la hauteur de la photo. |
| 20 | F2 | design | planche-services-exterieur-normal.jpg et planche-services-toiture-facade-reduit-pleine.jpg : sous-titre et fil d'Ariane posés sur des chaises et des briques, lecture gênée. Aplat plein derrière le texte, photo à côté. |
| 21 | F2 | design | planche-realisations-garage-et-piscine-reduit-pleine.jpg : petite photo orpheline sous « Les travaux réalisés ». L'intégrer à la séquence d'étapes ou lui donner toute la largeur. |
| 22 | F2 | creativite | sequence-1440x900-vue1.jpg à vue3.jpg : la grange est la seule idée propre au sujet et reste un défilement collant banal. En faire un avant/après à cadrage constant, visible plus tôt, repris sur d'autres chantiers. |
| 23 | F3 | usabilite | menu-390.jpg : les six services sont absents du menu mobile et le bas de l'écran reste vide ; les lister sous « Services ». |
| 24 | F3 | design | planche-accueil-reduit-pleine.jpg : « Toutes les réalisations » est un lien minuscule sous la grille ; en faire un bouton secondaire. |
| 25 | F3 | design | accueil-haut-1366x768.jpg et contact-envoi-1440.jpg : le filet du héros vient buter contre la photo ; « 8 h – 19 h » est très écarté de son libellé. Raccourcir le filet et rapprocher les horaires. |
| 26 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 27 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |
| 28 | F2 | contenu | R10 un segment domine la page (CRITIQUE.md) |

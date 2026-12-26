# Jury 2 · entreprise-generale-v3-d14 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.7 < 7.2","4 F0/F1 (dont 1 des règles v3)","7 F2 design/usabilité > 2"],"note_stricte":6.7,"notes":{"design":6.5,"usabilite":7,"creativite":7,"contenu":6},"lecture_5s":{"que_fait":"Entreprise générale à Malonne (Entreprise Depasse).","services":"Aménagements intérieurs, extensions et annexes, aménagements extérieurs, rénovation et transformations, toiture, isolation et façade, construction neuve et gros œuvre.","contact":"0479 25 26 16 et « Demander un devis » en haut à droite, second bouton devis dans le héros.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"defaut","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"proche","gabarit":{"design":7,"creativite":7},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

## Corrections (copie du verdict, ordre du workflow)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | design | Fiche combles-amenages : renovation-05 et renovation-02 (sources de 309 px, floues, largeur_max 200) affichées à 410 px à 1440, 308 à 1024, 351 à 768 et 357 à 390, visiblement agrandies. Les retirer ou les plafonner à 200 px. |
| 2 | F3 | technique | Fiche batiment-en-pierre : la séquence affiche transformation-01 et 03 à 650 px (1440) et 704 px (768) pour une largeur_max de 500 (source 677). |
| 3 | F3 | design | La phrase du h1 casse juste après l'article : « j'ai une / terrasse à faire » à 1440, « j'ai une / salle de bain » à 390. |
| 4 | F3 | usabilite | À 360x740, le bouton « Demander un devis » du héros est sous la fenêtre (haut à 757 px) ; seul « Devis » en en-tête reste visible. |
| 5 | F3 | design | Section Services à 768 et 390 : les trois photos forment une bande détachée des familles (Construire, Rénover, Aménager) qu'elles illustrent. |
| 6 | F3 | contenu | Fiche de la grange : l'appel « J'ai une grange à rénover » est suivi d'un conseil sur un « mur à percer ». |
| 7 | F3 | contenu | Toiture (héros et page service) : la photo montre un toit en tuiles alors que le service annonce des toitures plates (écart déjà assumé ; photo d'un toit plat à demander au client). |
| 8 | F3 | contenu | Filtre « une maison à construire » : l'annexe en brique et le garage avec piscine apparaissent à côté de la seule maison. |
| 9 | F3 | design | « J'ai … » répété au-dessus des six services sur /services/ ; rangées liées à 1 ou 2 cartes avec un grand vide à droite. |
| 10 | F3 | technique | controle-gabarit : 13 WARN page-pauvre, aucune page sous 100 mots. |
| 11 | F1 | usabilite | accueil-1366x768-haut.jpg : « Entreprise générale à Malonne : j'ai… » fait parler l'entreprise. Détacher le surtitre (sans deux-points) et marquer la voix du visiteur (guillemets ou « Vous vous dites »). |
| 12 | F1 | contenu | realisations-batiment-en-pierre-normal-pleine.jpg et interaction-sequence-grange-1440-1366.jpg : sous « J'ai une grange à rénover », le conseil parle d'un « mur à percer » et d'un doublage. Écrire un texte propre à la grange. |
| 13 | F1 | design | realisations-batiment-en-pierre-normal-pleine.jpg : aucune photo en tête aux cinq largeurs, sur le chantier le plus parlant. Y placer le pignon vitré terminé, idéalement avec l'état d'avant. |
| 14 | F2 | contenu | realisations-salle-de-bain-sous-toiture, combles-amenages, maison-brique-baie-cintree et abords-pierre-bleue (normal-pleine) : « Pendant le chantier » sous des ouvrages qui paraissent finis, répété jusqu'à cinq fois. Corriger l'état ou écrire une légende qui décrit la photo. |
| 15 | F2 | design | services-*-normal-pleine.jpg et realisations-*-normal-pleine.jpg à 768 : photo de tête calée à gauche sur environ 60 % de la largeur, vide à droite. La passer pleine largeur. |
| 16 | F2 | usabilite | interaction-filtre-realisations-1440.jpg : après le clic, seule la pointe d'un toit est visible (pire à 768 px de haut). Réduire l'en-tête ou amener les résultats sous les boutons. |
| 17 | F2 | design | Fiches à 1440 (realisations-*-normal-pleine.jpg) : la photo finie reste une vignette d'un quart de largeur ; services-renovation et realisations-combles-amenages : une carte seule, trois quarts de rangée vides. Agrandir la photo de tête et passer la carte unique en format large. |
| 18 | F2 | design | accueil-normal-pleine.jpg à 390 et 768 : trois vignettes minuscules empilées au-dessus des trois groupes de services, sans lien visible avec eux. Mettre chaque photo sous son intertitre. |
| 19 | F2 | contenu | services-*-normal-pleine.jpg et controle.json (page-pauvre, 13 pages) : « Comment se passe le chantier » identique partout, listes de mots-clés en fin de fiche, pages minces. Remplacer par des faits propres à chaque métier (durée, matériaux, permis, commune du chantier). |
| 20 | F2 | contenu | accueil-normal-pleine.jpg : « Qui vient chez vous » sans aucune photo, colonne gauche vide. Montrer Eric Depasse et son équipe au travail. |
| 21 | F2 | usabilite | envoi-contact-1440.jpg : rien n'est envoyé, il faut une messagerie configurée. Envoyer directement, ou offrir au moins « Copier ma demande ». |
| 22 | F3 | design | accueil-1366x768-haut.jpg : le bouton de métier actif a le même aplat rose que l'appel primaire et « Pause » flotte comme un septième choix. Distinguer l'état actif (contour ou trait de progression) et rattacher « Pause » au trait. |
| 23 | F3 | technique | accueil-phrase-repos-changement-suivant-1440.jpg : en cours de transition, « une » sort de la ligne et le bouton actif change avant la phrase. Animer la phrase d'un bloc et synchroniser. |
| 24 | F3 | contenu | interaction-filtre-realisations-1440.jpg contre interaction-phrase-1440x900-six-choix.jpg : « un mur à ouvrir » au héros, « une grange à rénover » au filtre. Harmoniser les libellés. |
| 25 | F3 | design | realisations-salle-de-bain-sous-toiture-normal-pleine.jpg (triangle de lecture vidéo en haut d'une photo) et realisations-terrasses-et-allees-normal-pleine.jpg (pastille en bas d'une photo) : recadrer. |
| 26 | F3 | usabilite | services-normal.jpg : un seul métier visible au premier écran à 1440. Ajouter un sommaire des six métiers sous le titre. |
| 27 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 28 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |
| 29 | F2 | creativite | R4 interaction sans bénéfice ou mal placée (CRITIQUE.md) |

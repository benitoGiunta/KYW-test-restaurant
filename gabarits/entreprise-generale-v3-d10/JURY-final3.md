# Verdict calculé — passe final3 (recopié du workflow, non discuté)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.85 < 7.2","3 F0/F1","8 F2 design/usabilité > 2"],"note_stricte":6.85,"notes":{"design":7,"usabilite":7,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne pour toute la maison, du gros œuvre aux abords et à la salle de bain.","services":"Construction neuve et gros œuvre ; extensions et annexes ; toiture, isolation et façade ; aménagements extérieurs ; rénovation et transformations ; aménagements intérieurs.","contact":"Téléphone 0479 25 26 16 et « Demander un devis » en en-tête et sous le titre, plus le menu « Contact ».","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"ok","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"partielle"}
```

## Corrections (ordre du verdict)

1. F2 design — Signature appauvrie : l'accueil au repos est déjà l'état « Dehors » (porte, mêmes lignes sous les six noms) ; le clic sur Dehors ne change rien par rapport au repos et seul « Dedans » révèle une photo, avec la légende et le grisé de l'autre colonne. L'allée (terrasse-05) du cahier n'apparaît jamais. Donner à Dehors une vue distincte, ou revenir à un repos neutre.
2. F2 design — Photos visiblement agrandies (affiché / fichier servi) : environ 1,8 sur annexe-05 en tête et dans les cartes du service extensions à 1440 ; jusqu'à 2,25 à 1024 (garage-piscine-08 ×2,25, annexe-05 ×2,17, renovation-01 ×2,11). Borner les cadres ou servir des fichiers plus grands.
3. F2 design — Page service Rénovation à 1440 : les deux cartes de réalisations ont des largeurs, des hauteurs et des titres désalignés ; la grille n'est pas régulière.
4. F3 design — Photo du seuil en paysage au bureau (491x396 à 1440) et en 16:9 à 390 (357x201), au lieu de la verticale 3:4 ou 4:5 du cahier (conflit arbitré avec la revue de collection).
5. F3 usabilité — Premier écran : 2 services sur 6 visibles à 390x844, 1 à 360, 4 à 768 (6 sur 6 de 1024 à 1440).
6. F3 design — Colonne « Dedans » à moitié vide à côté des quatre services Dehors ; fiche combles : une seule petite photo centrée sous « Le chantier en photos ».
7. F3 contenu — Sous le filtre « Rénovation et transformations », les cartes affichent d'autres services ; le bâtiment en pierre est étiqueté « Toiture, isolation et façade » à l'index et « Rénovation » sur la page service.
8. F3 contenu — Texte alternatif d'annexe-02 (photo en_cours) : « gros œuvre terminé » ; reformuler (« gros œuvre monté »).
9. F1 design — accueil-1440x900-haut.jpg, accueil-390-haut.jpg : la légende du héros annonce une « grande baie cintrée » qu'on ne voit pas sur la photo, et le chantier paraît inachevé (gravats, ruban sur la porte). Mettre la vue de l'arche ou un ouvrage fini.
10. F1 contenu — realisations-1440-filtre-renovation.jpg, service-renovation-1440-cartes.jpg : un même chantier change de service selon la page ; le filtre Rénovation montre des cartes étiquetées autrement. Afficher tous les services du chantier, à l'identique partout.
11. F1 usabilité — envoi-contact-1440.jpg : après envoi, « Votre e-mail est prêt : il reste à l'envoyer ». Sans messagerie configurée, la demande se perd. Faire envoyer réellement la demande par le formulaire.
12. F2 design — planche-accueil-normal (1024) : la photo du héros devient une bande verticale cadrée sur la porte et les boutons s'empilent à côté du sous-titre. Sous 1200 px, placer l'image en pleine largeur au-dessus des services.
13. F2 design — accueil-1440-bascule-dedans.jpg : la bascule ne change que la photo ; les colonnes de services ne répondent pas et sont déséquilibrées (4 contre 2). Titrer les colonnes Dehors et Dedans et mettre en avant le groupe actif.
14. F2 design — planche-services-normal : vignettes étroites à filets latéraux, grand vide central, listes de travaux plus pauvres que sur les pages détail. Grandes images et mêmes travaux que les pages service.
15. F2 contenu — planche-accueil-normal-pleine : « dehors comme dedans » mais 5 chantiers sur 6 dehors, aucun étiqueté rénovation. Ajouter les combles ou une rénovation intérieure.
16. F2 créativité — avant/après de la grange caché en page profonde. En faire le moment signature de l'accueil.
17. F2 design — service-renovation-1440-cartes.jpg : deux cartes de tailles et de ratios différents. Même cadre aux cartes.
18. F2 contenu — fiches chantier de 109 à 188 mots (page-pauvre) : projet en une ligne, une seule photo dans la galerie des combles. Raconter la demande, la solution et le résultat.
19. F2 contenu — services extensions et intérieur : chapeau « Annexes et garages. », étape « Chantier » identique, questions génériques. Répondre sur les délais, le permis et le prix avec la voix de l'entreprise.
20. F2 design — séquence garage : deux lignes de texte par écran et grands vides autour de l'image épinglée. Resserrer la hauteur des étapes.
21. F3 usabilité — menu-390 : les six services absents du menu mobile, boutons téléphone et e-mail collés.
22. F3 technique — filtre Rénovation : compteur « 2 chantiers » affiché deux fois, le premier coupé sous l'en-tête fixe.
23. F3 design — service-extensions-1440-haut : « Dehors » collé au fil d'Ariane ; « Les travaux du service » libellé mécanique.
24. F3 design — accueil 768 : photo du héros plus étroite que la bascule et mal alignée.
25. F3 technique — /realisations/batiment-en-pierre/ : transformation-03 servie à 1312 px pour 500 px affichés. Ajuster srcset et sizes.

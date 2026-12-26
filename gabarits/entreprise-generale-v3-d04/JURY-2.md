# Jury 2 — entreprise-generale-v3-d04 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","7 F0/F1 (dont 2 des règles v3)","8 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"« DEPASSE, entreprise générale à Malonne », lu immédiatement en grand (accueil-1440x900-haut, accueil-1366x768-haut).","services":"Construction neuve, extensions, rénovation, toiture et façade, aménagements intérieurs et extérieurs : lus dans une phrase en texte courant, au bas du premier écran, sous le nom géant et la photo.","contact":"0479 25 26 16 et « Demander un devis », en haut à droite, immédiat.","effort":["services"]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"partielle"}
```

Verdict : **A_REVISER** — note stricte 6.65 (seuil 7.2).

Motifs : note stricte 6.65 < 7.2 ; 7 F0/F1 (dont 2 des règles v3) ; 8 F2 design/usabilité > 2.

## Corrections (dans l'ordre du verdict)

1. F1 design — Accueil : l'en-tête porte « ENTREPRISE DEPASSE » au-dessus de l'enseigne « DEPASSE » (consignes 1 et 5). Retirer le nom sur l'accueil seulement, garder le téléphone et « Demander un devis ».
2. F1 design — Haut de la bande bois des métiers invisible au premier écran (901/769/721 px pour 900/768/720). Réduire le héros pour qu'au moins un titre de service entier dépasse.
3. F2 design — Signature partielle sur image fixe : enseigne sur une plaque au-dessus de la photo, métiers invisibles au repos au bureau.
4. F2 technique — garage-piscine-04 (largeur_max 600) affichée à 702 px à 768 et 1179 px à 1440 en mouvement réduit.
5. F3 technique — Mouvement réduit à 1440 : photos de séquence à 1179 px avec un fichier de 800 px.
6. F3 contenu — Fiche bâtiment en pierre : galerie « Avant et pendant les travaux » hors ordre chronologique.
7. F3 contenu — « deux ouvriers… » en minuscule ; ton administratif BCE/TVA/ONSS et « Capacité … ».
8. F3 technique — 13 pages sous 250 mots (page-pauvre).
9. F1 design — Héros de la fiche maison en brique : la baie cintrée est coupée à toutes les largeurs.
10. F1 design — Bandeau « DEPASSE » géant redondant ; services en texte courant tout en bas : réduire le bandeau, services en titres cliquables au premier écran.
11. F1 contenu — « deux ouvriers qualifiés et un apprenti… » : majuscule.
12. F2 design — Galeries à formats inégaux, orphelines, vide à droite : grille à ratio unique, dernière rangée remplie.
13. F2 design — Photos sombres ou molles affichées très grand : retoucher, limiter la largeur, privilégier les vues nettes.
14. F2 design — Bandeau brun à moitié vide (services, réalisations, contact) : le réduire ou y placer une photo.
15. F2 contenu — Même photo dans « Pour quels projets » et « Chantiers de ce métier ».
16. F2 contenu — Mentions BCE administratives : preuve courte, numéro en pied de page.
17. F2 contenu — Conseils génériques avant l'appel sur les fiches : retirer ou remplacer.
18. F2 usabilite — Formulaire qui ouvre la messagerie : brancher un envoi réel.
19. F2 design — Réalisations de l'accueil en petites vignettes, L'entreprise sans image.
20. F2 usabilite — Pas de filtre « Toiture, isolation et façade » ; pastille seule à la ligne.
21. F3 design — Déroulé : première colonne surlignée comme un onglet actif.
22. F3 design — Deux cartes dans une grille à trois colonnes.
23. F3 usabilite — Fil d'Ariane replié avec « / » en début de ligne à 390/360.
24. F3 contenu — 404 « Pas d'enseigne ici » obscur ; « Extension » contre « Extensions et annexes ».
25. F1 usabilite — R12 : services lus avec effort au premier écran.
26. F1 design — R8 finition amateur.
27. F2 design — R2 hiérarchie : trop de texte, titres ou images par écran.

Preuves : `jury/p2/PREUVES.md`, carte du critique : `jury/p2/CRITIQUE.md`.

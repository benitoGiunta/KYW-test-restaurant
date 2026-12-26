# Verdict calculé — passe final2 (recopié du workflow, non discuté)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","5 F0/F1 (dont 1 des règles v3)","6 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne, pour toute la maison (lu dans le H1).","services":"Construction neuve et gros œuvre, extensions et annexes, toiture, isolation et façade, aménagements extérieurs, rénovation et transformations, aménagements intérieurs (les six au premier écran à 1440 et 1366).","contact":"Téléphone 0479 25 26 16 et bouton « Demander un devis » en haut à droite.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

## Corrections (ordre du verdict)

1. F1 contenu — Déroulé des 6 pages service (src/data/pages.ts, l. 77 et 79) : « L'ordre des travaux est fixé avant l'ouverture du chantier » transforme un conseil d'exemples.json (« mieux vaut avoir arrêté ») en engagement de l'entreprise. « Vous venez avec vos plans » suppose un rendez-vous chez elle, non publié. Déjà signalé en F2 à la passe p3, non traité.
2. F2 design — Photos agrandies parce que `sizes` est sous-estimé : des fichiers de 480 ou 800 px sont affichés jusqu'à 2,1 fois leur largeur (cartes liées et héros de service à 1440, accueil et cartes à 768, étapes en mouvement réduit à 1291 px).
3. F2 contenu — Page Rénovation : sous « Réalisations de ce service », les deux cartes sont étiquetées d'autres services (Toiture, isolation et façade ; Aménagements intérieurs). Changer le titre ou le contenu.
4. F2 contenu — Accueil au repos : la ligne « compris » la plus courte répète le nom (« Annexes » sous « Extensions et annexes », « Isolation » sous « Toiture, isolation et façade ») ou réduit le service (« Dalle en béton » sous « Construction neuve et gros œuvre »).
5. F3 design — La photo du seuil est en largeur au bureau (491x396 à 1440) au lieu de la verticale 3:4 du cahier, et en 4:3 à 390. Conflit arbitré avec la revue de collection ; à la lettre du cahier ce serait une F1. Les filets mousse manquent sur le seuil et les fiches.
6. F3 design — Séquence des fiches : grand vide sous le cadre collant (363 px de haut dans une fenêtre de 900 px). Au repos, la colonne Dedans de l'accueil est à moitié vide.
7. F3 usabilité — Sous 900 px, « Dehors » et « Dedans » restent écrits deux fois (boutons et têtes de liste).
8. F3 usabilité — À 390, juste après un filtre, la barre collante couvre les 30 premiers px de la première photo.
9. F3 usabilité — Pas de « Demander un devis » sous le sous-titre (cahier) ; seul l'en-tête le porte au premier écran.
10. F1 contenu — planche-realisations-normal-pleine.jpg : « Rénovation et transformations » manque au filtre (cinq services sur six), et planche-services-renovation-normal-pleine.jpg montre pour ce service des chantiers étiquetés « Toiture » et « Aménagements intérieurs ». Autoriser plusieurs services par chantier et ajouter le filtre.
11. F1 design — sequence-garage-1440-etape3.jpg et etape5.jpg, planches garage-et-piscine et annexe-brique-foncee : une étape par écran, photo sur la moitié haute, le reste vide. Réduire la hauteur des étapes (environ 45vh), agrandir et centrer le cadre collant.
12. F1 contenu — accueil-1440x900-haut.jpg : sous-libellés réduits au premier élément (« Annexes », « Isolation », « Dalle en béton », « Ouverture de baies »), redites ou fragments. Écrire un résumé de 3 à 5 mots par service, identique au repos et actif, ce qui supprime aussi le saut de texte de la bascule.
13. F2 usabilité — interaction-bascule-dehors-1440x900.jpg : aucun état actif au repos, puis « Dehors » remplace la belle façade par une allée étroite. Activer « Dehors » par défaut avec la façade et intituler les deux colonnes comme sur mobile.
14. F2 design — accueil-1024x768-haut.jpg et accueil-390x844-haut.jpg : 4e service coupé à 1024, deux services sur six au premier écran à 390. Réduire le H1 et les espacements à 1024, abaisser la hauteur de la photo ou remonter la liste à 390.
15. F2 design — planche-realisations-batiment-en-pierre-normal-epingles.jpg : cadre collant avec grandes bandes beiges. Harmoniser le ratio des photos ou adapter le cadre.
16. F2 contenu — controle.json (page-pauvre, fiches de 109 à 188 mots) et planche-realisations-combles-amenages-normal-pleine.jpg : ajouter besoin, contrainte et résultat ; pleine largeur pour la photo unique de « Le chantier en photos ».
17. F2 contenu — planches services : bloc « Comment se déroule le chantier » presque identique partout et réponses évasives (« Cela dépend du chantier »). Répondre avec des faits propres à chaque service.
18. F2 technique — formulaire-apres-envoi-contact-1440.jpg : la demande ne part que via la messagerie du visiteur. Envoi réel, ou au minimum un bouton « Copier ma demande ».
19. F2 design — planche-realisations-normal-pleine.jpg et fiches bâtiment en pierre, combles, annexe foncée : photos sombres ou ternes. Corriger exposition et perspective.
20. F3 design — filtre-registre-1440.jpg et planche-services-normal-pleine.jpg : traits verts verticaux au bord des images. Les retirer ou faire un cadre complet.
21. F3 usabilité — filtre-registre-defile-1440.jpg : « 2 chantiers » à demi caché sous l'en-tête et vide au-dessus de la barre de filtre.
22. F1 design — R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md).
23. F2 design — R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md).

# Jury final 3 · entreprise-generale-v3-d13 (verdict calculé par le workflow, recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.66 < 7.2","2 F0/F1 (dont 1 des règles v3)","6 F2 design/usabilité > 2"],"note_stricte":6.66,"notes":{"design":6.4,"usabilite":7.1,"creativite":6.5,"contenu":6.7},"lecture_5s":{"que_fait":"Entreprise générale à Malonne (lu dans le titre).","services":"Construction neuve et gros œuvre, rénovation et transformations, extensions et annexes, toiture/isolation/façade, aménagements intérieurs, aménagements extérieurs.","contact":"Téléphone 0479 25 26 16 en haut à droite ; sinon la demande via « Continuer » (rien au premier écran ne dit que ce bouton mène à un devis).","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

## Corrections (ordre du workflow)

1. F2 design : Demande (accueil) : les montants de budget sont coupés sur deux lignes dans les blocs de réponse à 1440 et 1366 (« Moins de 25 / 000 € », « 75 000 à 150 / 000 € ») et dans le récapitulatif. Rendre les espaces des montants insécables ou élargir les colonnes (planches/interaction-questions-1440.jpg).
2. F3 usabilite : Surface et budget sont posés sur le même écran, ce qui contredit « une question à la fois ».
3. F3 usabilite : À 390, la photo reste entre la progression et la question à chaque étape et repousse les champs du récapitulatif.
4. F3 usabilite : L'envoi dépend de la messagerie du visiteur (maquette statique, annoncé clairement, arbitrage de la révision).
5. F3 design : Têtes des fiches terrasses et combles : petite photo dans un grand aplat.
6. F3 design : Accueil, « Comment se passe le chantier » : titre et étapes à droite, photo de chantier à gauche décalée, bloc déséquilibré.
7. F3 design : Têtes des pages service : renovation-01 et annexe-05 agrandies de 1,25 à 1,35 (1024 à 1440).
8. F3 contenu : Le h1 « Entreprise générale à Malonne » diffère du h1 exact de la consigne du cahier (arbitrage de la révision 2, à ne pas annuler sans décision).
9. F1 usabilite : accueil-1366x768-haut.jpg : aucun mot « devis » au premier écran, bouton « Continuer » muet, et l'accueil n'a pas le « Demander un devis » des autres pages. Écrire « Devis gratuit : quels travaux ? » et « Demander mon devis » ; renvoyer la phrase sur l'e-mail au récapitulatif.
10. F2 design : planche-realisations-combles-amenages-normal-pleine.jpg et planche-realisations-batiment-en-pierre-normal-pleine.jpg : photos sombres et grises sur fond sombre, portrait qui laisse une bande vide à 768. Corriger exposition et redressement, recadrer en pleine largeur, mettre en tête les vues les plus finies.
11. F2 usabilite : interaction-questions-390.jpg : la photo occupe le haut de chaque étape mobile et repousse la question. La réduire en vignette ou la retirer dès l'étape 2.
12. F2 design : interaction-questions-1440.jpg, interaction-questions-390.jpg, confirmation-1440.jpg : libellés de champs en grand serif (centrés sur mobile), blocs centrés dans une colonne alignée à gauche, « Voir les services » au milieu du parcours et avant « Copier le message ». Libellés sans serif alignés à gauche, retirer le lien pendant la demande.
13. F2 creativite : interaction-survol-reponses-1440.jpg et planche-contact-normal.jpg : la photo ne dit pas quel chantier elle montre et l'idée disparaît sur Contact. Ajouter une légende liée à la réalisation, et le même échange de photo sur Contact et au toucher.
14. F2 design : planche-accueil-normal-pleine.jpg (1440), « Comment se passe le chantier » : petite photo flottante, titre décalé à droite, panneau à moitié vide. Titre au fer à gauche, photo à la hauteur de la séquence.
15. F2 contenu : planche-accueil-normal-pleine.jpg et planche-services-normal-pleine.jpg : la présence quotidienne du fondateur et l'activité depuis 2010 sont en accordéon, en bas de page ou en petit gris. Les dire en clair dans les deux premiers écrans de l'accueil.
16. F2 contenu : planche-realisations-combles-amenages-normal-pleine.jpg et controle.json (page-pauvre, 102 à 175 mots) : pages réalisation maigres, parfois une photo et deux cases. Ajouter le besoin, la contrainte et le résultat à partir de faits réels.
17. F2 usabilite : planche-services-normal-pleine.jpg (390 et 360) : « Entreprise / Depasse » passe sur deux lignes, trois boutons serrés dans l'en-tête. Menu en icône ou appels en barre basse.
18. F3 usabilite : planche-services-renovation-normal.jpg (1440, 1024) : « Demander un devis » deux fois dans le même écran. Masquer celui de l'en-tête tant que celui du haut de page est visible.
19. F3 design : planche-services-interieur-normal-pleine.jpg et planche-services-normal.jpg : les cases « Ce que comprend le service » et « Les travaux » ressemblent à des champs ; « Construire / Rénover / Aménager » sont minuscules. Liste à filets ; intertitres lisibles ou rien.
20. F3 contenu : planche-services-renovation-normal-pleine.jpg et les autres pages service : « Deux réponses avant de commencer » identique sur les six pages. Mettre une question propre à chaque service.
21. F3 design : planche-realisations-normal.jpg : « Quel type de travaux ? » collé au titre ; filtres sur quatre à cinq lignes à 360-390. Aérer et faire défiler les filtres horizontalement.
22. F3 technique : confirmation-1440.jpg : logo KYW absent après « Réalisé par » et sections vides après envoi (apparitions au défilement). Vérifier que logo et contenu s'affichent sans défiler.
23. F3 technique : planche-realisations-maison-brique-baie-cintree-normal-pleine.jpg (4e photo) : petites formes blanches en bas de la photo du garage, à vérifier ; dans les pieds de page, « 8 h – 19 h » paraît espacé (« 1 9 h »).
24. F1 design : R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md)

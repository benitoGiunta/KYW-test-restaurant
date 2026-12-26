# Jury final2 — entreprise-generale-v3-d03 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.55 < 7.2","3 F0/F1 (dont 1 des règles v3)","9 F2 design/usabilité > 2"],"note_stricte":6.55,"notes":{"design":6.5,"usabilite":7,"creativite":6,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne, du gros œuvre aux finitions (accueil-haut-1440x900 et 1366x768).","services":"Construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade ; aménagements intérieurs ; aménagements extérieurs.","contact":"0479 25 26 16 dans l'en-tête, bouton « Demander un devis » (en-tête et héros), page Contact.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"partielle"}
```

## Corrections

| Niveau | Nature | Correction |
| --- | --- | --- |
| F1 | technique | Correction de la revue de collection non faite : « Préparer l'e-mail » n'envoie rien (« Votre e-mail est prêt : il reste à l'envoyer », 0 requête à 1440 et 390). La révision l'a renvoyée au socle commun (Formulaire.astro). |
| F2 | design | Aucune ligne de la table ouverte au chargement, contrairement au cahier : la signature reste invisible avant un clic et les vignettes de famille font quelques dizaines de pixels de haut. |
| F3 | design | Vignette « Aménager » de l'accueil au cadrage illisible. |
| F3 | design | Accueil 390 : écarts inégaux entre nom et résumé (grand vide sous « Extensions et annexes »). |
| F3 | design | Fiche Combles aménagés : galerie de trois vignettes minuscules et sombres. |
| F3 | design | Registre des réalisations : filtres sur deux lignes avec pastille orpheline, collés au chapô. |
| F3 | design | Formulaire : messages d'erreur mécaniques (« Ce champ est obligatoire : nom. »). |
| F3 | usabilite | Menu mobile à 390 sans les six services. |
| F3 | contenu | Registre : « Des chantiers à Malonne et alentour » situe les réalisations alors que leur commune est inconnue. |
| F3 | contenu | 12 pages sous 250 mots (page-pauvre) ; matière à demander au client, ne rien inventer. |
| F1 | design | page-fiche-combles-1440, page-fiche-maison-1440, page-fiche-bain-1440, planche-services-renovation-normal-pleine : la photo de héros s'arrête avant le bord droit de la grille (grand vide pour les combles). La recadrer pour remplir la colonne, ou choisir une source assez large. |
| F2 | design | accueil-equipe-1440 : « Deux ouvriers qualifiés » et « Un apprenti » sont des colonnes vides qui ressemblent à des onglets inertes. Donner à chacun une ligne de rôle, ou fondre le tout en une phrase avec une photo de chantier. |
| F2 | design | page-service-interieur-1440, planche-services-toiture-facade-normal-pleine, planche-services-renovation-normal-pleine : une à trois vignettes isolées sous « Pour quels projets » ; en intérieur, « Carreler » reprend la même douche qu'« Équiper la salle de bain », mal cadrée. Montrer de grandes images sur toute la largeur, sans doublon. |
| F2 | contenu | page-fiche-maison-1440, page-fiche-combles-1440, page-fiche-bain-1440 : fiches pauvres (178 à 226 mots), sans contrainte ni résultat ; « Le service » est un texte mécanique qui finit par « … » et répète le lien du héros. Ajouter situation de départ, travail et résultat ; supprimer ce bloc et le surtitre de famille. |
| F2 | usabilite | accueil-haut-390 : lignes de service à l'espacement inégal (description collée au titre ou détachée), vignettes minuscules. Unifier l'espacement, agrandir ou retirer les vignettes. |
| F2 | usabilite | accueil-haut-1440x900 : chaque ligne porte un « + » et une flèche lointaine ; le visiteur ne sait pas ce que fait un clic sur le titre. Rendre les deux actions explicites (libellés « Détail » et « Voir le service », ou toute la ligne vers la page). |
| F2 | technique | formulaire-envoi-1440 et formulaire-envoi-390 : « Rien ne part avant que vous envoyiez cet e-mail » ; sans messagerie configurée, la demande est perdue. Brancher un envoi réel en production. |
| F2 | contenu | page-service-interieur-1440 et page-service-neuve-1440 : « Comment se passe le chantier » est identique d'une page à l'autre, avec un bouton logé dans la première étape. Adapter les étapes au service et sortir le bouton de la séquence. |
| F2 | design | page-404-1440 : « Rien à cette adresse » cassé sur trois lignes dans une colonne étroite, moitié droite vide. Mettre le titre sur une ligne et aligner le contenu dessous. |
| F2 | usabilite | registre-1440 : un filtre orphelin à la ligne, en-têtes de tableau « Réalisation / Service », moins de deux chantiers au premier écran. Resserrer le haut de page et présenter les chantiers en grille. |
| F2 | usabilite | menu-390 : ni les services ni bouton d'appel (numéro en simple texte), deux tiers de l'écran vides. Ajouter les six services et un bouton « Appeler ». |
| F3 | usabilite | planche-realisations-normal-pleine (390 et 360) : filtres coupés au bord (« Construc »). Ajouter un fondu signalant le défilement ou passer à la ligne. |
| F3 | design | interaction-ligne3-ouverte-1440x900 : la vignette de la colonne de gauche s'allonge à l'ouverture sans rien apprendre. La garder fixe. |
| F3 | design | page-404-1440 (pied de page) : « du lundi au vendredi » et « 8 h – 19 h » trop écartés. registre-1440 : filtres en pastilles rondes alors que les boutons sont droits. |
| F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |

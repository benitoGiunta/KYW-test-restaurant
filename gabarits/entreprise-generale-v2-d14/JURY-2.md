# JURY-2 · entreprise-generale-v2-d14 « Vous avez »

Verdict calculé par le workflow (recopié tel quel) :

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.7 < 7.2","9 F0/F1","6 F2 design/usabilité > 2"],"note_stricte":6.7,"notes":{"design":6.5,"usabilite":7,"creativite":7,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Horaires inventés : « samedi et dimanche fermé » (pied de toutes les pages, accueil, devis, zone) et « Fermé, ouvre lundi à 8 h » (statut calculé, qui suppose aussi les jours fériés fermés). Les données donnent seulement du lundi au vendredi, 8 h-19 h (horaires de bureau) ; n'afficher que cette ligne, sans statut. |
| 2 | F2 | design | Accueil 1440 : la colonne d'aperçu montre la même photo et le même nom de service que la réponse juste dessous (douche noire deux fois dans le même écran). Elle s'approche aussi du panneau latéral écarté par la consigne de construction. |
| 3 | F2 | usabilite | Accueil 1440 : ouvrir la liste de la phrase pousse la photo d'aperçu d'environ 380 px vers le bas ; la réponse saute pendant le choix. |
| 4 | F2 | design | Fiches réalisations : les photos sont en bande de petites vignettes (4 à 6 par rang), avec une ou deux orphelines plus grandes au rang suivant. |
| 5 | F2 | contenu | Fiches, ligne « À faire » mal construite (« un aménagement intérieur, pour rénovation et transformations et aménagements intérieurs » ; « une extension, pour extensions et annexes et toiture, isolation et façade et… »). |
| 6 | F2 | contenu | Méta-discours de dossier à la limite : « pas encore en photo : les 5 photos suivent le chantier » (fiches) et « Source : KBO Public Search, consulté le 23/12/2026 » (entreprise). |
| 7 | F3 | design | Index des réalisations : vignettes des intérieurs très petites (bornées par largeur_max) à côté de grandes, avec des trous dans la grille. |
| 8 | F3 | design | E-mail en très grand coupé au trait d'union sur l'accueil ; à 390, la phrase passe à quatre lignes après certains choix (« J'ai / une terrasse / ou des / abords »). |
| 9 | F3 | contenu | Page entreprise : « forme Entreprise en personne physique » est une formulation de registre maladroite. |
| 10 | F3 | usabilite | Menu mobile ouvert à 390 : le nom « Entreprise » touche le bouton « Appeler ». |
| 11 | F0 | contenu | planche-realisations-*-normal-pleine.png, ligne « À faire » : phrases assemblées, cassées et tautologiques (« une rénovation, pour aménagements extérieurs », « un aménagement intérieur, pour aménagements intérieurs », « une extension, pour extensions et annexes et toiture, isolation et façade et aménagements extérieurs »). Écrire une phrase par chantier sur ce que le client avait à faire, ou supprimer la ligne. |
| 12 | F1 | contenu | planche-realisations-*-normal-pleine.png, ligne « À la fin » : c'est la légende de la dernière photo (« Détail d'angle d'une sous-face... ») ou une note de fabrication (« pas encore en photo : les 6 photos suivent le chantier »). Écrire le résultat du chantier ; sans photo finale, retirer la ligne. |
| 13 | F1 | contenu | planche-accueil-normal-pleine.png (« Tout ce que nous faisons ») et planche-services-*-normal-pleine.png (« en photo : ... ») : les descriptions de photos sont imprimées comme texte de vente (« feuilles et outils sur le chantier, en cours de chantier ») et répétées sur les pages intérieures. Les laisser dans l'attribut alt et écrire une ligne sur le travail proposé. |
| 14 | F1 | design | planche-realisations-*-normal-pleine.png, 1440 : la fiche s'ouvre sur un titre et un tableau, moitié droite vide, photos en vignettes coupées au bas du premier écran. Ouvrir sur la meilleure photo du résultat en grand, le tableau à côté. |
| 15 | F1 | design | planche-accueil-normal.png et planche-accueil-normal-pleine.png : à 1440 la photo du héros est une petite vignette flottante d'une douche surexposée ; à 390 aucune photo au premier écran. Donner à la photo la moitié du héros (bande visible sur mobile) et choisir une meilleure vue. |
| 16 | F1 | design | planche-accueil-normal-pleine.png : la même photo de douche apparaît trois fois (héros, « Le chantier », « Sorti de nos chantiers »). Montrer trois vues différentes. |
| 17 | F1 | design | planche-realisations-*-normal-pleine.png et planche-services-exterieur-normal-pleine.png : galeries en 4+1, 4+2 ou 3+1 avec une orpheline plus grande que les autres, moitiés de rangée vides à 1440. Composer les grilles selon le nombre de photos, avec une vue maîtresse et un agrandissement au clic. |
| 18 | F1 | contenu | planche-entreprise-normal-pleine.png : la page « qui vient sur le chantier » ne montre ni personne ni chantier. Ajouter un portrait d'Eric Depasse et de l'équipe, à défaut une photo d'ouvriers au travail. |
| 19 | F2 | design | planche-realisations-normal-pleine.png et planche-realisations-combles-amenages-normal-pleine.png : des images plus étroites que leur colonne (bâtiment en pierre, salle de bain, combles 2/4 et 3/4) donnent l'air d'une grille cassée. Recadrer à un format commun ou composer les petits fichiers en paires. |
| 20 | F2 | usabilite | planche-accueil-interaction.png, 390 « choix » et « mur » : après le choix, seuls le titre et un lien changent au premier écran, la photo reste sous le pli ; à 1440 la hauteur du héros change d'un choix à l'autre. Réserver un cadre photo à hauteur fixe sous la phrase. |
| 21 | F2 | creativite | planche-accueil-interaction.png et planches « reduit » (pratiquement identiques aux normales) : la réponse au choix n'est portée par aucune mise en scène visible. Faire de ce changement le moment du site (photo et service qui se relaient dans le même cadre), coupé en mouvement réduit. |
| 22 | F2 | contenu | planche-realisations-normal-pleine.png : « Terrasses et allées » et « Abords et marches » sont rangés sous « Rénovation » à côté d'une grange. Créer une famille « Extérieurs ». |
| 23 | F2 | contenu | planche-services-toiture-facade-normal-pleine.png : « J'ai une isolation à poser » ne se dit pas ainsi par un client. Préférer « J'ai une façade à isoler » ou « J'ai une toiture à refaire ». |
| 24 | F2 | contenu | planche-entreprise-normal-pleine.png, « À quoi nous tenons » : cinq valeurs interchangeables (« La passion du métier »). Les remplacer par des faits de chantier vérifiables ou retirer le bloc. |
| 25 | F2 | usabilite | planche-entreprise-normal-pleine.png : « Les 10 capacités au registre » suit un tableau de 8 lignes, sans marque de dépliage. Afficher les 10 ou en faire un bouton reconnaissable. |
| 26 | F2 | contenu | planche-zone-normal-pleine.png : la zone est une liste de quatre noms, sans carte ni communes. Ajouter une carte dessinée ou les communes et les chantiers par secteur. |
| 27 | F3 | design | planche-accueil-interaction.png, 390 « choix » : « J'ai » reste seul sur sa ligne et le titre passe à cinq lignes. Lier « J'ai » à l'article suivant et réduire le corps pour les longues options. |
| 28 | F3 | design | planche-accueil-normal.png, 1024, 390 et 360 : « Entreprise Depasse » passe sur deux lignes et trois boutons se serrent dans l'en-tête mobile. Réduire « Appeler » (icône étiquetée) ou les marges. |
| 29 | F3 | contenu | planche-entreprise-normal-pleine.png : « Eric Depasse, Fondateur, bachelier » avec une majuscule au milieu de la phrase. Écrire « fondateur ». |
| 30 | F3 | technique | Aucune planche ne montre le survol, le focus clavier, le menu mobile ouvert ni la FAQ dépliée. Les ajouter aux preuves ; rien ne permet de les juger bons. |

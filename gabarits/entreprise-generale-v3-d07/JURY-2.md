# Jury 2 · entreprise-generale-v3-d07 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.9 < 7.2","4 F0/F1 (dont 1 des règles v3)","8 F2 design/usabilité > 2"],"note_stricte":6.9,"notes":{"design":7,"usabilite":7,"creativite":7,"contenu":6},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements, avec devis gratuit (accueil-1440x900-haut et accueil-1366x768-haut).","services":"Rénovation et transformations ; Toiture, isolation et façade ; Construction neuve et gros œuvre ; Extensions et annexes ; Aménagements intérieurs ; Aménagements extérieurs.","contact":"Téléphone 0479 25 26 16 et bouton « Demander un devis », dans l'en-tête et le héros.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7},"etalon":{"design":8,"creativite":8.5}},"signature_image_fixe":"tenue"}
```

Corrections (ordre du verdict) :

1. F1 design : fiche « bâtiment en pierre », séquence : transformation-01 et -03 (largeur_max 500 px) affichées à 667 px à 1440, 704 px à 768 et 1291 px en mouvement réduit, contre la consigne « jamais en grand ».
2. F2 usabilité : accueil 1366×768 au chargement, panneau du service de 645 à 903 px, « Voir ce service » hors écran (à 1440×900 le bas dépasse de 13 px).
3. F2 design : /services/, six dessins de maison presque identiques, aucune photo, page peu hiérarchisée (correction de la passe 1 non faite).
4. F3 contenu : fiches, « Avant un chantier semblable » générique et plus long que le récit du chantier.
5. F3 design : /contact/, la coupe à côté du champ « type de travaux » est grande au lieu de la miniature ; page sans relief.
6. F3 design : renovation-03 (floue) en carte de 420 px (réalisations, voisines) ; la fiche de la grange n'a qu'une voisine, sombre, au lieu de trois.
7. F3 technique : garage-piscine-04 646 px pour 600, terrasse-07 et sanitaire-04 721 px pour 700 à 768 ; sanitaire-04 servie 2,5 fois trop grande à l'accueil.
8. F3 technique : controle-gabarit, 11 WARN page-pauvre (index, fiches, deux pages service : 128 à 248 mots).
9. F1 design : fiches bâtiment en pierre, salle de bain, maison en brique (390) s'ouvrent sur le dessin ; bâtiment en pierre sans photo du résultat au premier écran. Ouvrir sur la photo finie en grand, dessin réduit à un repère.
10. F1 contenu : fiches réalisation, « Le projet » en une phrase et « Avant un chantier semblable » recopie la page service. Écrire situation de départ, contrainte, solution, résultat ; commune, année, durée seulement si connues.
11. F2 design : vignette seule dans « Autres vues du chantier », carte voisine seule, deux cartes sur trois colonnes, photo de héros à mi-largeur (salle de bain, bâtiment en pierre, services/renovation). Grilles qui remplissent la rangée ; fusionner les vues isolées dans « En photos ».
12. F2 usabilité : accueil 1366×768 et interaction-zone-1366, panneau coupé, « Voir ce service » invisible. Resserrer titre et liste.
13. F2 usabilité : accueil 390, un seul service nommé au premier écran, la liste des six vient après le panneau. Liste sous le dessin, détail dépliable sous le service choisi.
14. F2 design : services-normal-pleine, six fois le même dessin, partie allumée minuscule, aucune photo. Une photo par service, dessin recadré ou couleur renforcée.
15. F2 usabilité : accueil 1440 et 390, lignes de service sans signe de lien. Flèche ou soulignement, ligne entière cliquable.
16. F2 contenu : accueil, aucune personne ni preuve de métier. Bloc « Qui suit le chantier » avec les seuls faits connus.
17. F2 contenu : pages service, « Comment se passe le chantier » identique six fois, étape « Devis » en une ligne, bouton de devis dans l'étape 1. Étapes par service, retirer ce bouton.
18. F2 usabilité : interaction-envoi-1440, rien n'est envoyé. Envoi réel, ou au minimum « Copier ma demande » et le téléphone sur cet écran.
19. F2 technique : accueil-reduit-pleine (1024), « Extensions et annexes » surligné mais panneau de Rénovation. Reproduire avant de corriger.
20. F3 design : accueil-normal-epingles, rénovation et extensions partagent la terre cuite, construction neuve et extérieur le sable. Teinte distincte par service.
21. F3 usabilité : menu-390, « Services » seul. Y déplier les six services.
22. F3 contenu : accueil, « Vos travaux » puis « Une partie de la maison, ou plusieurs ? » : deux titres pour un bloc. En garder un.
23. F3 technique : sanitaire-04 servie à 576 px pour 229 px affichés (×2,5). Taille intermédiaire au srcset.
24. F1 design : R8 finition amateur, site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md).

# JURY-2 · entreprise-generale-v2-d02 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.35 < 7.2", "7 F0/F1", "7 F2 design/usabilité > 2"], "note_stricte": 6.35, "notes": {"design": 6, "usabilite": 7, "creativite": 6.5, "contenu": 5.5}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 6.5, "creativite": 7}, "etalon": {"design": 8, "creativite": 7.5}}, "signature_image_fixe": "tenue"}
```

## Corrections (recopiées du verdict, numérotées pour REVISION-2.md)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| C1 | F1 | contenu | /realisations/, carte « Garage et piscine » : la légende se réduit à « en cours de chantier », sans le sujet de la photo (consigne de construction non tenue ; realisations/index.astro met statut à la place de sujet pour ce chantier). |
| C2 | F2 | design | Accueil, étape 2/5 (1440, 1024, 768) : garage-piscine-04, limitée à 600 px, reste posée en incrustation au milieu de la photo des fouilles au lieu d'un cadre intérieur centré sur l'aplat (consigne 17). |
| C3 | F2 | usabilite | Fiches réalisation à 1440×900 et 390×844 : chapeau et récit repoussent la photo, preuve principale, sous le premier écran (planche batiment-en-pierre). |
| C4 | F3 | design | Accueil, bouton « Suivante· étape 3/5 » : séparateur collé au mot. |
| C5 | F3 | design | Accueil à 768 : grands vides au-dessus et au-dessous de la scène épinglée. |
| C6 | F3 | design | h1 d'accueil sur 4 lignes à 1440 et 390 (cahier : 2 et 3), 5 lignes à 360. |
| C7 | F3 | design | /zone/ : quatre grandes tuiles avec un seul nom chacune (surtout à 390) ; /entreprise/ à 1440 : cinquième engagement orphelin. |
| C8 | F3 | contenu | Légendes à notes de description (« étiquettes sur les vitrages », « bonbonnes de gaz ») et vocabulaire de registre (capacités BCE sur les services, « employeur ONSS », numéro d'entreprise répété trois fois sur /entreprise/). |
| C9 | F0 | contenu | planche-realisations-annexe-bois-terrasse-reduit-pleine.png : « Le résultat : Détail d'angle d'une sous-face et d'un bardage en bois clair » est la légende de la dernière photo, pas le résultat du chantier. Même mécanique sur annexe-brique-foncee, maison-brique-baie-cintree et terrasses-et-allees. Rédiger Au départ / Les travaux / Le résultat par chantier et retirer toute ligne sans matière. |
| C10 | F1 | contenu | planche-realisations-annexe-brique-foncee-normal-pleine.png et planche-realisations-batiment-en-pierre-normal-pleine.png : « Ce que montrent les photos » recopie les textes alternatifs déjà lus en légende. Supprimer la liste et la remplacer par quelques phrases sur le chantier (problème, choix, résultat). |
| C11 | F1 | design | planche-realisations-normal-pleine.png, planche-accueil-normal-pleine.png, planche-services-renovation-normal-pleine.png : la grange est montrée par la photo « Avant travaux », sombre, alors que la photo finie existe (batiment-en-pierre-reduit-pleine, 3/3). « Garage et piscine » a pour couverture la fouille. Prendre l'état fini en couverture. |
| C12 | F1 | contenu | planche-accueil-normal-pleine.png : sous le chantier, « Ce que ce travail comprend » liste les travaux d'égouttage et l'ossature bois écologique, que la page du chantier ne cite pas (planche-realisations-garage-et-piscine-normal-pleine.png). Limiter la liste à ce chantier ou la titrer comme le service en général. |
| C13 | F1 | design | planche-accueil-normal-epingles.png, 25 % et 75 % : la photo suivante apparaît en rectangle à bords durs au milieu de la précédente (rectangle sombre dans le mur à 4/5) et se lit comme un collage raté. Faire un volet ancré à un bord ou aligner les cadrages, sans mi-état au repos. |
| C14 | F1 | design | planche-accueil-normal.png 1440 : hero petit en deux colonnes, piscine sous ciel gris en vignette, l'idée du chantier ne se voit pas à l'ouverture. Passer l'image en pleine largeur ou montrer d'emblée la fouille et le résultat. |
| C15 | F2 | contenu | planche-entreprise-normal-pleine.png et planche-services-*-normal-pleine.png : légendes descriptives visibles partout (« un ouvrier de dos et des bonbonnes de gaz »). Garder ces descriptions en alt, avec une légende courte : lieu, poste, étape. |
| C16 | F2 | design | planche-accueil-normal-pleine.png 1024 et 360 : h1 sur cinq lignes (« neuve, / entreprise / de Malonne »). Raccourcir le titre et passer « entreprise de Malonne » en sous-titre. |
| C17 | F2 | creativite | planche-accueil-normal-pleine.png 390/360 et planche-realisations-garage-et-piscine-normal.png : l'emboîtement devient un carrousel ordinaire au téléphone et une visionneuse à vignettes standard sur la page chantier. Porter le même geste partout. |
| C18 | F2 | usabilite | planche-realisations-garage-et-piscine-normal-pleine.png, planche-services-*-normal-pleine.png : listes de travaux et légendes en pastilles identiques aux boutons secondaires. Passer les listes en texte à filets. |
| C19 | F2 | contenu | controle.json : 17 alertes page-pauvre. planche-services-extensions-normal-pleine.png ne « comprend » que deux mots, et « Comment se passe un projet » est répété à l'identique sur les services et le devis. Écrire un texte propre à chaque service. |
| C20 | F2 | design | planche-zone-normal-pleine.png : quatre grands pavés numérotés presque vides, d'apparence cliquable, et aucune carte. Dessiner une carte de la zone avec Malonne. |
| C21 | F2 | design | planche-realisations-maison-brique-baie-cintree-reduit-pleine.png : « Travaux réalisés sur ce chantier » n'a qu'un intertitre et une phrase, sans aucun poste, et la ligne « Les travaux » manque. Compléter ou masquer le bloc. |
| C22 | F2 | usabilite | planche-accueil-normal-epingles.png : section épinglée sur 200 vh (alerte epinglage-trop-long de controle.json). Ramener à 150 vh au plus. |
| C23 | F3 | design | planche-realisations-annexe-brique-foncee-normal-pleine.png 1024 : vignettes très petites, en carrés noirs avant chargement. Mettre un fond clair d'attente et agrandir les vignettes. |
| C24 | F3 | design | planche-realisations-batiment-en-pierre-reduit-pleine.png 1440 : photos de largeurs inégales dans la pile. Les mettre dans un cadre commun. |
| C25 | F3 | design | planche-accueil-normal.png 1440 : nom de l'entreprise minuscule dans l'en-tête. L'agrandir. |

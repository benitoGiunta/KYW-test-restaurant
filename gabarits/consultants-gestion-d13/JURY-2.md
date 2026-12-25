# Jury 2 · consultants-gestion-d13 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 5.7 < 7.2", "10 F0/F1", "4 F2 design/usabilité > 2"], "note_stricte": 5.7, "notes": {"design": 6, "usabilite": 5, "creativite": 6, "contenu": 6}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 6.5, "creativite": 6.5}, "etalon": {"design": 7.5, "creativite": 7}}, "signature_image_fixe": "partielle"}
```

- Verdict : **A_REVISER** — note stricte 5.7 < 7.2 ; 10 F0/F1 ; 4 F2 design/usabilité > 2.
- Notes : design 6, usabilité 5, créativité 6, contenu 6. Étalon : en dessous (gabarit design 6.5 / créativité 6.5 ; étalon 7.5 / 7).
- Signature en image fixe : partielle.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | technique | /etudes-de-cas : le registre des 28 opérations est invisible en mouvement normal (opacité 0, grand vide), et les liens #op-NN de l'accueil y mènent. Carnet.astro pose data-motion="cascade" mais la page n'inclut pas Mouvement13 (seule page concernée ; controle-gabarit ne le voit pas). |
| 2 | F1 | contenu | Listes « Ce que couvre la mission » cassées par le découpage aux virgules (expertises/[id].astro l.30-31). Montage financier : « Dossier de / Refinancement / De levée de fonds / De rachat d'entreprise », « (re)financement » détruit. Conseil financier stratégique : « CEO » seul, « (partenariat » non refermée. Écrire les périmètres à la main dans d13.ts. |
| 3 | F1 | design | Consigne « la bande monte et couvre l'écran » non tenue : le calque garde la hauteur de la bande et glisse sous l'en-tête sans jamais couvrir l'écran. Le faire grandir jusqu'à couvrir toute la zone sous l'en-tête (.montee, base.css). |
| 4 | F2 | usabilite | Champ e-mail et bouton d'inscription sous la ligne de flottaison sur portable : bas à 795 px à 1280x720, 772 à 1366x768, 914 à 1024x768. Tenu à 1440x900. |
| 5 | F3 | usabilite | /proposition : pas de « Demander un entretien » en en-tête. |
| 6 | F3 | contenu | h1 différent de celui du cahier (choix issu de la critique des directions). |
| 7 | F0 | technique | planche-etudes-de-cas-normal-pleine.png et planche-etudes-de-cas-normal.png : sous « Registre : 28 opérations annoncées », vide de plusieurs écrans (écran blanc à 50 % à 390 et 360) ; la liste n'apparaît qu'en mouvement réduit (planche-etudes-de-cas-reduit-pleine.png). Afficher la liste par défaut ; l'apparition ne doit jamais conditionner la visibilité (seuil d'observation inatteignable sur un bloc plus haut que la fenêtre, à vérifier). C'est la cible de « Ouvrir le registre complet » de l'accueil. |
| 8 | F0 | contenu | planche-expertises-montage-financier-normal.png : « Dossier de », « Refinancement », « De levée de fonds », « De rachat d'entreprise » en points séparés, phrase découpée aux virgules. Réécrire la liste en prestations complètes (dossier de financement ou de refinancement, de levée de fonds, de rachat). |
| 9 | F0 | contenu | planche-expertises-conseil-financier-strategique-normal-pleine.png : même découpage. « Support du Board », « CEO », « CFO pour la gestion » en trois points ; « 05 … haut de bilan » (partenariat » avec parenthèse jamais fermée. Refaire en quatre ou cinq prestations complètes. |
| 10 | F1 | contenu | planche-cabinet-normal-pleine.png : « La méthode » aligne cinq titres sans une ligne d'explication, on dirait des accordéons cassés. Ajouter par étape ce qui se passe, qui intervient et ce que le client reçoit. |
| 11 | F1 | creativite | planche-accueil-normal.png : l'idée du registre reste une liste à droite du titre et disparaît du cabinet et du contact ; aucun moment signature visible (seul un curseur après « PME ? »). En faire la signature : filtre reprendre ou céder, numéro et secteur en grand, ligne qui s'ouvre sur le récit, « votre opération : n° 29 » sur les appels à l'action. |
| 12 | F1 | design | planche-expertises-levee-de-fonds-, reporting-, evaluation-, transmission-familiale-normal-pleine.png : pages identiques, texte dans le tiers gauche à 1440, bandes empilées au même rythme. Composer sur deux colonnes (déroulé face aux opérations), représenter préparation puis action en étapes, varier l'ordre selon la matière. |
| 13 | F1 | contenu | planche-accueil-normal-pleine.png : le premier écran ne parle qu'aux repreneurs alors que la page Cession liste 15 opérations contre 5 en acquisition ; le cédant n'a qu'un lien discret en bas. Poser les deux portes dès le héros. |
| 14 | F2 | usabilite | planche-accueil-normal-pleine.png, 768 à 360 : le formulaire e-mail arrive avant toute preuve et remplit le premier écran. Sur mobile, placer les cinq reprises avant l'inscription. |
| 15 | F2 | contenu | planche-accueil-normal.png et planche-etudes-de-cas-reduit-pleine.png : registre sans aucune année, et numéros 07, 08, 16, 22, 27 sur l'accueil sans explication. Dater les lignes si la donnée existe, expliquer ou retirer les numéros. |
| 16 | F2 | contenu | planche-etudes-de-cas-normal.png : le paragraphe sur « 23 transactions » qui viennent « d'un autre décompte » ressemble à une note interne et fait douter. Le réduire à une courte mention de source. |
| 17 | F2 | contenu | planche-expertises-acquisition-, cession-, levee-de-fonds-, transmission-familiale-normal-pleine.png : la même phrase « Nous intervenons à vos côtés comme intermédiaire… » et des pages maigres (165 à 279 mots, controle.json). Donner à chacune son accroche, ses livrables, sa durée et un cas. |
| 18 | F2 | design | planche-etudes-de-cas-normal.png à 1440 et 1024 : neuf lignes identiques, moitié droite vide, « Lire le récit » au milieu. Aligner l'action à droite, sortir secteur et type en colonnes, mettre un cas en avant avec enjeu et issue. |
| 19 | F2 | usabilite | planche-accueil-normal.png et planche-expertises-acquisition-normal-pleine.png : « S'inscrire avec son e-mail » en lilas pâle se lit comme désactivé ; champ nom très étroit à 1440. Bouton plein contrasté, champs équilibrés. |
| 20 | F3 | contenu | planche-contact-normal-pleine.png : « Quand commencer à préparer ? » (cession) s'affiche aussi pour qui reprend ou finance. Adapter au choix radio ou neutraliser. |
| 21 | F3 | design | planche-404-normal-pleine.png : « →Acquisition » collé à sa flèche, soulignée avec le mot. Ajouter une espace et sortir la flèche du soulignement. |

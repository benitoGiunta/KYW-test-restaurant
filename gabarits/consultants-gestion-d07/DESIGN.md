# d07 · Où en êtes-vous

## Concept card
- Idée : le premier écran est entièrement couvert d'aplats. Une bande d'encre porte le h1 ; quatre bandes pleine largeur portent chacune une question de dirigeant. Choisir une bande la déploie (déroulé, opérations, entretien prérempli) et réduit les autres à un filet.
- Émotion : être compris tout de suite. Verbe : déployer. Moment : la bande bleue (acquisition) se déploie, trois filets de 8 px.
- Étalon : to-top.ch/en (orientation par question). Écarts voulus : ni flèches, ni poteau, ni paysage, ni fond crème.

## Système
- Palette : encre #141414 (h1, en-tête, pied) ; cession #E85D3F, acquisition #3C6FD8, transmission familiale #3FA06E, levée de fonds #F0C23B ; pages intérieures #FFFFFF. Texte en encre sur vermillon, vert, jaune ; blanc sur bleu. Les quatre expertises de conseil financier restent encre.
- Typographie : Clash Display 600 (titres et questions, -0.02em à partir de 24 px) ; General Sans 400/500 (texte). Fontshare, woff2 local, swap.
- Grille : bandes pleine largeur ; contenu sur 12 colonnes ; bande ouverte : panneau 7 colonnes, formulaire 5.
- Radius 0, aucune ombre, aucune texture. Portraits N&B d'origine (aucun filtre).
- Mouvement M1 : bandes en 500 ms (hauteurs mesurées, Web Animations), filets qui s'élargissent au survol, cascades d'entrée sur trois listes, aucun mouvement au repos ; reduced motion = état final.

## Wireframes
Accueil (1440)
```
[encre  Closing   nav                       tel  Demander un entretien]
[encre  H1 Conseil en cession, reprise et levée de fonds à Namur       ]
[       Choisissez votre situation, Closing vous montre la suite.     ]
[VERMILLON  Cession           Vous souhaitez vendre votre entreprise ?]
[BLEU       Acquisition       Vous souhaitez acheter une entreprise ? ]
[VERT       Transmission fam. Vous souhaitez transmettre ... ?        ]
[JAUNE      Levée de fonds    Vous souhaitez lever des fonds ... ?    ]
   (ouverte : question / déroulé 2 temps + opérations | formulaire V1 ; autres = filets 8 px)
[blanc  Conseil financier : 4 lignes question + nom]
[blanc  Neuf cas en trois groupes (bandeau coloré par groupe), chiffre FUSACQ]
[blanc  Associés : 3 portraits]
[encre  Entretien : invitation | formulaire V1 (il se déplace dans la bande ouverte)]
[encre  pied cabinet][pied KYW]
```
- /expertises : h1 sur encre ; Transactions = 4 bandes colorées dépliables (details) ; Conseil financier = 4 bandes encre ; approche.
- /expertises/[id] : bande de couleur ouverte (nom, question en h1) ; déroulé en colonnes Préparation / Action ; opérations du type (titre, secteur, année) ; cas ; point de méthode ; formulaire prérempli sur encre.
- /etudes-de-cas : h1 ; trois bandes-intertitres ; sous chacune, cas en details ouverts (client, secteur, contexte, intervention, résultat).
- /cabinet : h1 ; méthode en cinq titres sur bande d'encre ; équipe en grille ; atouts ; fiche ; bande « Demander un entretien ».
- /contact : h1 ; formulaire V1 dont le premier champ est le choix en bandes de couleur ; bureaux, questions.
- /proposition : idem avec V2 et avertissement de confidentialité.
- /404 : une bande unique « Retour à l'accueil ».

## Test de généricité
Les quatre questions sont celles du site de Closing ; les aplats portent la situation ; ni cartes ni icônes.

## Consignes de construction : comment elles sont tenues
1. h1 = plus grand texte (questions plafonnées sous le h1 à 1440 et 390) ; téléphone en en-tête (socle, lien tel: corrigé).
2. Portraits : `Portrait.astro` borne à `largeur_max` ; charger lit déjà `consultants`.
3. Seul « sans engagement » (donnée) ; aucun honoraire, durée, délai, lieu.
4. Labellisation rattachée à Thierry Dehout (/cabinet) ; aucun taux.
5. Chiffre FUSACQ avec libellé complet + « chiffre déclaré par le cabinet », texte fixe.
6. Transactions : titre, secteur, rôle seulement si donné ; aucun montant ni province ajoutée.
7. Aucune citation ; résultat = references[].resultat, absent pour R-Medic.
8. Atouts précédés de atouts_intro (/cabinet).
9. Méthode : cinq titres sur /cabinet ; descriptions depuis exemples.json (methode), sans durée.
10. Adresse et forme juridique des données ; aucune formule d'interdits.txt.
11. Aucune comptabilité, fiscalité, certification, crédit ; « programme CFA » tel qu'écrit.
12. V1 (/contact, accueil, fiches) et V2 (/proposition) avec avertissement et mention RGPD.
13. Logo orange non utilisé (nom en texte).
14. Aucun cliché ni pictogramme ; accroche du site jamais en titre.
15. Numéros des bureaux de Marche, Gosselies, Kain non affichés.
16. Pas de /etudes-de-cas/[id].
17. Questions = expertises[].problemes mot pour mot ; aucun compte pour la transmission familiale.
18. Formulaire prérempli, besoin modifiable.
19. Cinq titres de méthode dans l'ordre sur /cabinet.
20. Aplats pleine largeur, ni flèche ni poteau.
21. Aucun fond crème.
22. Trois groupes de cas seulement (cession, acquisition, levée de fonds).

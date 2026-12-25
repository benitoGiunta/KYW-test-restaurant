# Jury final 2 · consultants-gestion-d03 « Jusqu'au bouclage »

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.9 < 7.2","7 F0/F1","7 F2 design/usabilité > 2"],"note_stricte":6.9,"notes":{"design":7,"usabilite":7,"creativite":7,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":7.5,"creativite":6}},"signature_image_fixe":"tenue"}
```

- **Verdict** : A_REVISER
- **Motifs** : note stricte 6.9 < 7.2 ; 7 F0/F1 ; 7 F2 design/usabilité > 2
- **Notes** : design 7, usabilité 7, créativité 7, contenu 6 (note stricte 6.9)
- **Étalon** : en dessous (gabarit design 7 / créativité 7.5 ; étalon design 7.5 / créativité 6)
- **Signature en image fixe** : tenue

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | contenu | /etudes-de-cas/ : l'introduction dit « Chaque cas dit qui cède à qui, [...] et ce que devient l'entreprise ». R-Medic n'a pas d'issue (resultat null), et R-Medic comme Houppe sont des ouvertures de capital, pas des cessions. Le garde-fou 3.2 de la revue (aucune promesse d'issue pour chaque dossier) n'est donc pas appliqué en entier. |
| 2 | F2 | design | Fiches à déroulé (cession, acquisition, transmission familiale, levée de fonds) : deux anneaux du même déroulé se suivent (tête de page, puis « N étapes » dans « Le chemin, étape par étape »). N'en garder qu'un. |
| 3 | F2 | contenu | Fiches sans cas : « Un premier entretien suffit pour voir si la mission ... répond à cette situation » est une promesse absente des données. Reformuler sans « suffit ». |
| 4 | F2 | contenu | Fiches d'expertise : « Cas racontés » n'affiche que la notice de l'entreprise, sans l'opération ni le rôle (défaut commun 3.2, corrigé sur /etudes-de-cas/ mais pas sur les fiches). |
| 5 | F2 | usabilite | /etudes-de-cas/ : « L'entreprise : X » est un bloc repliable sans aucun indice (ni puce, ni flèche, ni soulignement) ; il se lit comme un intertitre en gras. |
| 6 | F3 | contenu | « Vous transmettez à vos enfants » (accueil) et « à un enfant » (fiche) : les données disent « à la génération suivante ». |
| 7 | F3 | contenu | /etudes-de-cas/ : « Opérations 2026 » est suivi de « 23 transactions M&A réalisées, classement FUSACQ 2025 » ; le lecteur peut croire que le 23 compte la liste 2026. |
| 8 | F0 | contenu | planche-etudes-de-cas-normal-pleine : sous « Opérations 2026 », le chapeau dit « 23 transactions M&A réalisées, classement FUSACQ 2025 » et la liste en compte 28. Séparer le chiffre 2025 (daté) de la liste 2026 (comptée) et dater aussi le « 23 » de l'accueil. |
| 9 | F1 | contenu | planches expertises-reporting, expertises-evaluation, expertises-transmission-familiale : « la mission reporting financier », « la mission évaluation d'entreprise » sont des phrases de gabarit visibles, et le même bloc « Un premier entretien » revient d'une fiche à l'autre. Écrire une phrase propre à chaque expertise ou retirer le bloc. |
| 10 | F1 | creativite | planche-accueil-normal (390 et 360) : l'anneau du hero arrive déjà plein, sans remplissage ni libellés, donc le moment signature n'existe pas sur téléphone. Le faire se remplir au défilement avec le nom du jalon au centre. |
| 11 | F1 | design | planche-accueil-normal-epingles : à 1440, la liste « Préparation 1 à 4 » est à gauche alors que les arcs 1 à 4 s'allument à droite, et « Action » à l'inverse. Permuter les colonnes ou tourner l'anneau et grossir les libellés. À 1024 et 768, agrandir le nom au centre, minuscule dans un grand anneau. |
| 12 | F1 | contenu | planche-expertises-cession-normal-pleine : « Cas racontés » ne raconte aucun cas, seulement la présentation des sociétés (« Fondée en 1994… »). Dire qui cède à qui, avec quel rôle de Closing et quelle issue. |
| 13 | F1 | contenu | planche-proposition-normal-pleine et planche-expertises-normal-pleine : « 3 arcs », « Trois arcs à remplir », « le premier arc de notre méthode », « chaque arc du schéma est une étape ». Le vocabulaire du dessin passe dans le texte. Dire « parties » ou « étapes » et supprimer l'anneau « 3 arcs ». |
| 14 | F2 | contenu | planche-etudes-de-cas-normal-pleine : « Le rôle de Closing » tient souvent en une phrase vide et l'enjeu de départ manque. Ajouter situation, difficulté et issue à trois cas phares, resserrer les autres en liste. |
| 15 | F2 | creativite | planche-accueil-normal-pleine (« Trois opérations »), planche-expertises-normal-pleine, planche-contact-normal-pleine : des anneaux autour d'un nom ou d'un libellé n'encodent rien. N'allumer que les jalons réellement menés, sinon les retirer. |
| 16 | F2 | design | planche-etudes-de-cas-normal-pleine : dix blocs au même gabarit alterné, avec une petite légende « Le rôle de Closing, puis l'issue » qui se lit comme une annotation. Retirer la légende et varier le rythme (cas phares en grand, filtre par type d'opération). |
| 17 | F2 | contenu | planche-accueil-normal-pleine : le H1 est une chaîne de référencement, et « De la réflexion au bouclage » répète la phrase placée sous le hero, seul paragraphe dans une demi-largeur vide. Donner une voix au titre, fusionner ou supprimer la section. |
| 18 | F2 | usabilite | planche-accueil-normal et fiches d'expertise : « Demander un entretien », « … sans engagement », « Réserver un premier échange », « Demander une proposition ». Garder un seul libellé principal et mettre la proposition en lien secondaire. |
| 19 | F2 | design | planche-expertises-reporting-normal-pleine : sur les fiches maigres (161 mots), l'aplat rouge « Nos autres services » de 7 liens pèse autant que la page. Le réduire à une bande de services voisins et étoffer la fiche (livrables, rythme, exemple). |
| 20 | F2 | design | planche-cabinet-normal-pleine : équipe en 5 + 5 + 1 à 1440, biographies de zéro à une quinzaine de lignes, grands trous à 390. Replier les biographies sous « Tout le parcours » et équilibrer la grille. |
| 21 | F2 | design | planche-expertises-normal-pleine : quatre colonnes de listes « Préparation / Action » en petit corps à 1440, pile très longue à 390. Laisser une phrase par voie et le nombre de jalons dans l'anneau. |
| 22 | F2 | contenu | planche-accueil-normal-pleine et planche-cabinet-normal-pleine : « 11 consultants et associés » inclut un stagiaire et un expert externe, et « Ce qu'on nous reconnaît » aligne des fragments sans majuscule. Écrire « 11 personnes » et rédiger les fragments. |
| 23 | F3 | contenu | planche-cabinet-normal-pleine : le cinquième temps « Bouclage » est le seul sans description. En ajouter une. |
| 24 | F3 | design | planche-accueil-normal (390) : le H1 tombe sur trois lignes inégales. Raccourcir le titre ou réduire le corps. |

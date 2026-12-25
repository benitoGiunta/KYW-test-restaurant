# JURY-2 · consultants-gestion-d04 (verdict calculé par le workflow, recopié tel quel)

- Verdict : **A_REVISER**
- Motifs : note stricte 6.95 < 7.2 ; 6 F0/F1 ; 4 F2 design/usabilité > 2
- Note stricte : 6.95 — design 7, usabilité 7, créativité 7, contenu 6.5
- Étalon : lecture « en_dessous » (gabarit design 7, créativité 7.5 ; étalon design 7.5, créativité 6.5)
- Signature image fixe : tenue
- Preuves et carte : jury/p2/PREUVES.md, jury/p2/CRITIQUE.md

## Corrections
1. F1 contenu — /expertises/transmission-familiale : le bloc « Un cas réel » montre Fidusud « cédée à » Thomas Decamps (venu de la Banque Van Breda), soit une cession par la famille à un tiers, sous la page « transmettre à votre génération suivante », qui renvoie elle-même à la cession « quand la relève n'est pas dans la famille ». Retirer 'transmission-familiale': ['fidusud'] dans src/data/contenu.ts ; aucune référence ne documente une transmission à un enfant.
2. F3 contenu — /expertises/cession : la liste « Des opérations de même nature » inclut Solidfog Technologies, qui est un rapprochement stratégique avec Devea et non une cession.
3. F3 contenu — /expertises : « Vous n'avez rien à préparer pour ce premier contact » est une promesse sur le format du premier échange, absente des données.
4. F3 contenu — Accueil : trois passations au lieu des cinq prévues au cahier (Synaco et Fidusud passent en liste, les cinq sont sur /etudes-de-cas) ; écart issu de la révision p1.
5. F1 créativité — planche-accueil-normal-epingles.png : en 145 vh d'épingle, seuls un trait et une étiquette bougent, les noms sont remplacés sur place et la moitié basse des deux panneaux reste vide. Faire vraiment passer la main : l'entreprise et le nom traversent la frontière avec le trait, le panneau change de côté ou de couleur ; remplir le bas (métier, année, rôle après).
6. F1 design — planche-accueil-normal-pleine.png : aucune image sur l'accueil, l'équipe y est une liste de noms alors que les portraits existent (planche-cabinet-normal-pleine.png). Mettre les visages sur l'accueil, dans la bande « Ceux qui tiennent le relais ».
7. F1 contenu — planche-expertises-evaluation-normal-pleine.png, -reporting-, -montage-financier- : « Avec Closing » reprend des phrases génériques (« Le plus souvent en support des transactions... jusqu'à son bouclage ») ; 237 à 287 mots (controle.json). Écrire pour chaque expertise les livrables, le déroulé, un cas ou une question fréquente.
8. F1 contenu — planche-expertises-evaluation-normal-pleine.png : sous « Avant » figure la description du service (« Nous mettons en œuvre les méthodes de valorisation... »), en gris. Ce n'est pas la situation d'avant : la déplacer sous « Avec Closing ».
9. F1 usabilité — planche-etudes-de-cas-normal-pleine.png : dix cas au même gabarit, page très longue à 390, sans index ni filtre. Ajouter un sommaire ancré (nom, type d'opération, secteur), un filtre cession / reprise / capital et replier le texte long.
10. F2 contenu — planche-etudes-de-cas-normal-pleine.png : récits au ton de communiqué (« Closing a eu le plaisir d'accompagner... »), sans enjeu ni résultat. Structurer chaque cas : enjeu, rôle de Closing, issue.
11. F2 design — planche-expertises-cession-normal.png (et les autres pages d'expertise) : le surtitre minuscule (« Cession ») est collé aux capitales du H1. Ajouter 12 à 16 px d'écart et le porter à 14 px au moins.
12. F2 design — planche-404-normal.png et planche-404-normal-pleine.png : à 1440 et 1024, l'étiquette « par ici » tombe sous le panneau des liens, sur le filet du pied de page, et désigne le pied. La placer en tête du panneau, comme à 390.
13. F2 design — planche-expertises-transmission-familiale-normal-pleine.png, -reporting-, -conseil-financier-strategique-, planche-expertises-normal-pleine.png : « Dans la même conversation » n'occupe que la moitié gauche à 1440 et 1024 ; sous « Transactions », grand vide face à la colonne sombre. Passer en pleine largeur sur deux colonnes, ou placer un article ou un cas dans le vide.
14. F2 contenu — Pages d'expertise (ex. planche-expertises-montage-financier-normal-pleine.png) et planche-cabinet-normal-pleine.png : les cinq étapes « Du premier contact à la signature » sont recopiées à l'identique partout. Adapter les étapes à chaque opération ou renvoyer vers une seule version.
15. F2 usabilité — planche-expertises-cession-normal-pleine.png : huit opérations en petit texte non cliquable puis « Voir les 3 autres », à la suite de cinq cas liés d'allure proche. Fusionner en un registre compact (nom, secteur, année) nettement distinct des cas cliquables.
16. F3 design — planche-expertises-cession-normal.png : à 1440 le filet vertical carmin s'arrête à mi-panneau, à 1024 il va au bout. Choisir une seule règle.
17. F3 contenu — planche-accueil-normal-epingles.png : « Yves Dauginet, Yvelec, reprise par, Benoît Fabry » casse la syntaxe des deux autres passations. Écrire « confie Yvelec à ».
18. F3 design — planche-expertises-conseil-financier-strategique-normal-pleine.png : « Support du Board, CEO, CFO : » sort en serif, comme un titre orphelin. Le traiter en texte d'introduction de liste.
19. F3 usabilité — planche-contact-normal-pleine.png : à 390, le formulaire arrive après le titre, les coordonnées et deux questions. Ajouter un bouton d'ancre « Écrire » en tête ou remonter le formulaire.

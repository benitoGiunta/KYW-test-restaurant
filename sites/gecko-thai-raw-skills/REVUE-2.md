# Revue raw-skills · Gecko Thai Kitchen · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 4 · F3 : 9)

Les conditions de publication sont remplies ; les quatre F2 (trois touchent le prix ou la carte au téléphone) sont à traiter si une retouche est possible avant publication.

Lecture en une ligne de l'idée du site : le comptoir à emporter de deux adresses, où l'on choisit son plat par son numéro, en carrés orange à blason.

## Scores /10
- Design : 7,5. Titre du héros bien coupé de 1024 à 1440 px, blason hors du texte ; « Grez- / Doiceau » se coupe encore à 360 px.
- Usabilité : 7. Carte de Namur accessible dès l'ouverture et barre « Appeler Namur » juste ; l'index et la recherche par numéro restent ceux de Grez.
- Créativité : 7. Le numéro comme geste central reste propre à ce restaurant.
- Contenu : 8. 42 numéros de Grez et 38 de Namur confrontés à `donnees.json` (nom, piment, prix) : 0 écart ; fériés et traiteur présents.
- Technique : 9. 5 pages x 7 largeurs (360 à 1440) : 0 erreur console, 0 requête en échec, 0 lien interne ou ancre morts, 0 débordement de page ; axe 0 violation à 390 et 1440 ; lien d'évitement au premier Tab ; QA : LCP mobile 940 ms au plus, CLS 0,014 au plus.

## Vérification des corrections de REVISION-1

| # | résultat | preuve |
|---|---|---|
| 1 blason | tenu | captures accueil 360/390, adresses 390 : aucun texte recouvert (2 à 4 px de boîte de ligne seulement sur le h1, invisibles) |
| 2 barre de commande | tenu | volet Namur à 360/390/412 : « Appeler Namur » seule ; en-tête « Commander à Grez » |
| 3 carte de Namur | tenu, reliquats F2 n° 2 et 3 | choix à l'ouverture, clic et `#carte-namur` ouvrent le volet, aussi sans JavaScript |
| 4 index | tenu | deux rangs, 89 px, 0 lien hors écran |
| 5 jours fériés | tenu | tableaux (ouvert / fermé), cartes d'adresse, pied |
| 6 traiteur | tenu, reliquat F2 n° 4 | section sur Adresses avec photo, contacts du site actuel, sans prix |
| 7 logo et OG | tenu | 4 images OG vues : signature sans ville, non recouverte |
| 8 héros bureau | tenu | 1024/1280/1440 : « Cuisine thaïe / à emporter » |
| 9 faute | tenu | « propres à la rue de la Halle » |
| 10 remplissage | tenu | formules signalées absentes du `dist/` |
| 11 affirmations | tenu | « par son numéro » et « tout est cuisiné » absents ; « 42 numéros » rattaché à Grez |
| 12 prix Namur | tenu | tableau Garniture / Cornet / Boîte conforme aux données |
| 13 horaires | tenu | « fermé » sur deux colonnes, créneaux sur une ligne à 390 |
| 14 faux plan | tenu | supprimé, un itinéraire par adresse |
| 15 chrome fixe | tenu | 89 + 69 = 158 px |

## Findings

### F2 (mineur)
1. **Tableau de prix de Grez coupé au téléphone.** 620 px de large dans 358 px à 390 px : canard 17,50 €, calamar 18,00 € et gambas / poisson 18,50 € sont hors écran, sans indice de défilement (le tableau semble finir à « scampis »). `pages/carte.astro`, `.grille-defile`. Attendu : tableau vertical Garniture / Prix sous 600 px, comme pour Namur.
2. **La recherche par numéro répond avec le prix de Grez à un client de Namur.** Volet Namur ouvert, « 79 » donne « N° 79 : Kai Jiow, 10,00 €. » alors que Namur affiche 9 € ; la réponse de succès ne nomme pas la ville (`scripts/mouvement.js`). Attendu : écrire « à Grez-Doiceau » dans la réponse, ou chercher dans la carte choisie.
3. **L'index des familles ramène à Grez depuis la carte de Namur.** Depuis `#carte-namur`, toucher « Desserts » saute aux desserts de Grez et la barre redevient « En ligne · Grez » ; une fois le titre passé, rien dans la page ne rappelle qu'on lit Namur, hormis la barre mobile (`pages/carte.astro:48-49`, capture Namur à 390 px après 2 500 px). Attendu : ancres propres à Namur quand son volet est à l'écran, ou ville rappelée dans l'index.
4. **Texte du traiteur collé tel quel depuis la fiche de données** : « Repas festifs sur mesure, Brabant wallon (Wavre / Grez-Doiceau) et Namur, sur contact. » (`pages/infos.astro`). Attendu : une phrase rédigée, par exemple « Repas festifs sur mesure à Namur et en Brabant wallon (Wavre, Grez-Doiceau). »

### F3 (finition)
5. À 360 px, le `h1` de l'accueil coupe « Grez- / Doiceau » (capture accueil 360). Attendu : nom insécable et corps légèrement réduit sous 380 px.
6. Carte « Gecko's Mix » de L'esprit : double deux-points, et le second passe en début de ligne à 390 px (« : Popia Tod »). Les espaces avant « : » sont sécables dans les textes (`pages/maison.astro`, `data.js`). Attendu : U+00A0 et un seul deux-points.
7. Accueil : « sans rien acheter de précuit » va un peu plus loin que « pas de précuit, pas de réchauffé » (`pages/index.astro`). Attendu : reprendre la formule du dossier.
8. Carte de Namur, « 224 Yam Kung » : fidèle au site actuel, mais probablement « 24 ». À confirmer avec le client, sans corriger d'office.
9. Passe 1, n° 16 : la troisième carte « En bref » n'a toujours pas de titre.
10. Passe 1, n° 17 : surtitres en capitales toujours présents au-dessus des titres.
11. Passe 1, n° 18 : au téléphone, « Home made by Geckos » reste collé sous « Service traiteur » dans le pied.
12. Passe 1, n° 20 : avis en anglais sans traduction.
13. Passe 1, n° 21 : ni allergènes (« demander sur place ») ni délai d'environ 30 minutes.

## Ce qui est bien (à ne pas casser)
1. La barre mobile qui suit la carte lue (deux actions, puis « Appeler Namur »).
2. La fidélité de la carte et des horaires des deux adresses, fériés compris.
3. Le socle : axe à 0, aucun lien mort, page utilisable sans JavaScript, mention, logo KYW et `noindex` sur les 5 pages.

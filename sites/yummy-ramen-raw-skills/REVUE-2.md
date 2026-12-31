# Revue raw-skills · Yummy Ramen · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 2 F2, 5 F3)

Lecture en une ligne de l'idée du site : la carte numérotée du comptoir (numéros, lettres des menus, bandes verticales, anneau rouge) sert de structure au site.

## Scores /10
- Design : 7. Identité tenue et titre revenu sur fond brun aux largeurs courantes, mais la carte s'écrase sur tablette.
- Usabilité : 6. Le filtre agit et amène la liste à l'écran ; de 761 à 900 px les noms de plats sont coupés lettre par lettre.
- Créativité : 6,5. Numéros cochés au filtre et 404 « pas à la carte » propres au restaurant.
- Contenu : 8. 89 lignes et prix conformes à `donnees.json`, avis sourcé, remplissage retiré.
- Technique : 7,5. 0 erreur console, 0 lien interne mort (21 liens), 0 débordement de page à 7 largeurs, axe sans violation grave, contenu visible en mouvement réduit, lien d'évitement au premier Tab.

Mesures : 5 pages (dont `404.html` réel) à 320, 360, 390, 768, 1024, 1440 et 1920 px ; journaux `.logs/yr-raw-p2-{mesure,cible,carte,kb}.log` ; planches `.shots-yummy-ramen-raw-skills-revue2/`.

## Corrections de REVISION-1 vérifiées
| id | état |
|---|---|
| F1.1 filtre | confirmé (6 et 4 lignes, compte annoncé, liste à l'écran, collant à 768 et 1440, « Tout » rétablit 89) ; voir F1 ci-dessous pour 761-900 |
| F1.2 titre sur la photo | partiel : 0 à 2 % sauf de 1361 à environ 1400 px (voir F2.1) |
| F1.3 à F1.6 | confirmés (avis « Takeaway, mai 2026 », un seul sous-titre, photo sur Le bol, menus en liste sans défilement à 320, 390, 759) |
| F2.7, F2.8, F2.9 | confirmés (aucun débordement ; plus de doublon contentinfo ; bol de y=215 à 625 à 1024×768) |
| F2.10 | confirmé à la lecture de `mouvement.css` et des captures (pas de recomptage des traits) |
| F2.11 à F2.14 | confirmés (paiement, jours fériés, plan retiré, bol en pierre, glacé, d'algues, 2 pcs) |

## Findings

### F1
1. **Carte illisible de 761 à 900 px (tablette en portrait).** `src/styles/global.css:167` (`.planche` : 220px + 1fr) et `:183` (`.lignes--carte` : 2 colonnes, repli seulement sous 760 px, ligne 294). La colonne du nom tombe à environ 60 px : « Rame / n / froid / miyas / hi », étiquette « vég / étar / ien ». Mots coupés (familles ouvertes) : 114 à 761, 102 à 768, 20 à 820, 8 à 834, 0 à 912 ; page haute de 11 007 px à 768 contre 6 686 à 1024. Capture : `/carte/` à 768×900. Défaut présent avant la révision (règles non modifiées), non vu en passe 1. Attendu : une seule colonne de plats jusqu'à 1000 px environ (`@media (max-width: 1000px) { .lignes--carte { grid-template-columns: minmax(0, 1fr) } }`) ; vérifier à 761, 768, 820, 900.

### F2
1. **Titre encore sous le disque entre 1361 et environ 1400 px (dont 1366×768).** `global.css:238` : la règle d'écran moyen s'arrête à 1360 px, le disque saute de 544 à 620 px à 1361. 10 % de « Ramen » sur le disque à 1361, « y » et « n » passent sur la photo et l'anneau à 1366×768. REVISION-1 annonçait 0 à 1 % de 1101 à 1920. Attendu : porter la borne à 1500 px (ou borner la taille du disque) et vérifier à 1366 et 1400.
2. **Index de la carte recouvert par la colonne des plats de 761 à 1100 px.** La liste des familles dépasse de sa colonne de 220 px : le compte « 19 » de Ramen est coupé par la barre de filtre à 768 (débord de 11 px, 2 px à 1024). `global.css:167-172`. Attendu : `min-width: 0` et bande réduite, ou index horizontal jusqu'à 1000 px (à traiter avec F1).

### F3
1. Filtre « Végétarien » : 6 lignes, alors que « Gyoza légumes », « Tempura légumes », « Nems aux légumes », « Age tofu » ne sont pas marqués par la source. Ne pas les marquer sans preuve ; préciser « lignes marquées végétariennes sur la carte ».
2. JSON-LD : `aggregateRating` (note Google) toujours présent ; ni `image` ni `menu` (F3 de la passe 1).
3. axe `region` (modéré) sur `.cta-mobile`, 5 pages à 390 px.
4. La photo de ramen de l'accueil est reprise sur Le bol, qui s'ouvre toujours sur une photo de tempura d'illustration ; Infos répète l'adresse (titre, « Nous trouver », pied) et « Nous trouver » reste presque vide à 1440.
5. À vérifier sur la carte imprimée : « Saké Junmai Ginko », « Bière Fugushima ».

Hors site : la violation de contraste relevée par `QA-revue2.md` sur la « 404 » (4,36:1) porte sur la 404 racine `dist/404.html` servie par `serve.mjs`, pas sur la 404 du site.

## Ce qui est bien (à ne pas casser)
- La carte en HTML : 89 lignes, prix et numéros conformes, filtre avec numéros cochés et compte annoncé.
- Menus A à E en liste au téléphone, téléphone en grand sur Infos, avis sourcé et séparé de la note Google.
- Base technique : aucun débordement, aucune erreur, mention, pied KYW et `noindex` sur les 5 pages, photos d'illustration signalées.

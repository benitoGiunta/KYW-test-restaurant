# Revue awwwards · Pierre Lothe, avocat · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le « rôle » d'audience lu à l'envers ; le titre appelle les juridictions devant lesquelles le visiteur peut devoir se présenter, et la liste renvoie à la matière.

Scores /10 :
- design 7,5 : hiérarchie typographique tenue sur 7 pages ; le portrait en petit remplace bien la photo de prétoire.
- usabilité 8 : pause au clavier et au toucher, menu et Échap bons, 24 liens sans mort ; aucun téléphone (conflit de données).
- créativité 7 : le rôle est propre au métier ; hors accueil, les pages restent des tableaux sobres.
- contenu 8 : faits traçables, pièces du BAJ fidèles, voix unifiée ; une faute visible sur l'accueil.
- technique 9 : 0 erreur console, 0 violation axe et 0 débordement (7 pages à 320, 390, 768, 1024, 1440), CLS 0, LCP mobile 0,84 à 1,8 s (QA-revue2).

Preuves : `QA-revue2.md` et ses 3 planches (dist postérieur à `src/`), puis scripts ciblés du relecteur sur les 7 pages (dont le vrai `404.html`), mouvement réduit et sans JS. La « 404 » de QA-revue2 est la page racine `dist/404.html` : sa violation de contraste et sa cible de 20 px ne concernent pas ce site. Grep du § 9 : seuls « expertises » (liste des prestations), « 21 % » (TVA publiée) et des valeurs CSS. Mention KYW, logo, noindex et `lang="fr"` présents.

## Vérification des corrections de REVISION-1

| Finding | État | Preuve |
|---|---|---|
| F0-1 photo avec un tiers | corrigé | 0 `lothe-audience` dans dist et `src/assets` ; portrait 03 à 160 px sur l'accueil |
| F0-2 crédit inventé | corrigé | 0 « Photos : Pierre » ; « Photos reprises du site du cabinet » |
| F0-3 « sur rendez-vous » | corrigé | 0 occurrence ; meta description de l'accueil réécrite |
| F1-1 rotation sans pause | corrigé | bouton 178 x 44 ; Entrée et toucher : titre fixe 7 s, reprise ensuite ; tient après 2 allers-retours ClientRouter ; absent sans JS et en mouvement réduit |
| F1-2 pièces du BAJ | corrigé | 4 pièces conformes à `aide.txt` (« toutes les personnes majeures », « CPAS et de l'ONEM ») |
| F2-1 SAJ / SPJ | corrigé | deux entrées, chapeau « juridictions et services » |
| F2-2 « lieux » | corrigé | « Six matières, avec leurs lieux et leurs étapes. » |
| F2-3 voix de la page Cabinet | corrigé | première personne partout (mais voir F2-1 ci-dessous pour « à Rue ») |
| F2-4 faux boutons | corrigé | listes à puces sans cadre |

## Findings

### F2

1. **F2-1 · français · « Le cabinet est à Rue Fernand Danhaive 6 »** · `src/pages/index.astro:78` (légende de la vue de Namur, accueil ; planche accueil `m-05`). Faute visible, majuscule à « Rue » en milieu de phrase et « à » répété. Correction : « Le cabinet est au 6 de la rue Fernand Danhaive, à Saint-Servais (ouvrir le plan). » avec le lien sur l'adresse.

### F3

1. **F3-1** · Portrait de la page Cabinet affiché à 256 px pour 255 px naturels (`src/pages/cabinet.astro:46`), flou sur écran DPR 2 ; inchangé depuis la passe 1. Correction : 10 à 11 rem, comme sur l'accueil.
2. **F3-2** · `og.png` date d'avant la révision (héros sans le bouton de pause). Correction : la régénérer.
3. **F3-3** · « Mettre en pause » ne change pas au survol (`src/pages/index.astro:96` ; couleur, fond et soulignement identiques mesurés).
4. **F3-4** · Matières : « Famille et jeunesse » figure parmi « Vos situations » alors que c'est une matière (`src/data/site.ts:55`) ; les listes à un seul élément (étrangers, roulage, autres ; `site.ts:76,87,96`) répètent le texte.

Pour le cabinet, sans action du réviseur : téléphone en conflit (0472/43.63.43 sur le site, 0472 43 16 06 à la BCE) et tarif de 110 € non daté.

## Ce qui est bien (à ne pas casser)

1. Le rôle et son bouton de pause : titre lisible sans JS et en mouvement réduit, aucun saut de mise en page.
2. La déontologie : mise en garde au-dessus du bouton, `mailto` sans envoi, mentions complètes selon le dossier, aucun avis, promesse ni « spécialiste ».
3. La solidité : 0 violation axe, 0 lien ou ancre morts, champs de 48 px en 17 px, menu mobile fonctionnel après navigation.

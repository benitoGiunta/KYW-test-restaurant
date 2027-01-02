# Revue raw-skills · L'Eau Vive (Profondeville) · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 10 F3). Le F2 tient en une règle CSS : à appliquer si une retouche a lieu.

Lecture en une ligne de l'idée du site : le seuil en gradins de la rivière sous le moulin devient la découpe des sections et l'escalier des trois menus.

## Scores /10
- **Design 8** : hero sur la vraie cascade, h1 d'une seule encre, menus resserrés ; carte à 1440 avec rubriques encore désalignées.
- **Usabilité 7** : « Réserver » mène au numéro en un geste et le menu mobile est entier ; au clavier, la page remonte quand on tabule dans l'en-tête.
- **Créativité 7** : l'idée du seuil vient du lieu ; la frise des trois dates reste une métaphore un peu appuyée.
- **Contenu 9** : 18 plats sans écart de nom, prix ou description ; maison d'hôtes et gares ajoutées et conformes à `donnees.json` et au dossier.
- **Technique 9** : build OK, 0 erreur console, 0 violation axe sur 5 pages × 1440 et 390, 0 débordement de 320 à 1440, CLS 0, LCP mobile 2,09 s (accueil).

## Corrections annoncées par REVISION-1

| id | constat en passe 2 | preuve |
|---|---|---|
| F1-1 menu mobile | **corrigé** | 320, 360, 390, 768 : débordement nav 0, dernier lien à 20 px du bord (31 px à 768), 4 libellés entiers |
| F1-2 photo en double et sur-titre | **corrigé** | bloc absent de la carte (planche carte, texte de `dist/`) |
| F1-3 saison périmée | **corrigé** | « À la carte en ce moment » |
| F1-4 « Réserver » | **corrigé** | tous vers `/infos/#reserver` ; à 320 et 390 le numéro `tel:+3281411151` est dans le premier écran (248 à 306 px) ; lien externe libellé « Réserver sur eau-vive.be » |
| F2-1 cartes de menus | **corrigé** | 173 / 211 / 250 px à 1440, déplacement au survol 0 px, plus de bande en pied |
| F2-2 « Échelle de crue » | **corrigé** | « La maison en trois dates » |
| F2-3 maison d'hôtes et accès | **corrigé** | Medissey, Le Cube, gares de Lustin, Namur, Dinant |
| F2-4 logo | **refus fondé** | `00-logo-blanc.webp` ouvert : il affiche « MY GROOM SERVICE ». Le nom en texte est correct ; logo réel à demander au client |
| F2-5 réflexes génériques | **corrigé** | seul reste le sur-titre du hero d’accueil (planches et captures des 4 pages), h1 d’une encre |
| F2-6 en-tête mobile | **corrigé** | 84 px ; en descente la barre des rubriques finit à 104 px, l'en-tête revient à la remontée et au focus |
| F2-7 Black Angus | **vérifié** | `pdftotext` de `carte.pdf` : mêmes éléments que le site |
| F2-8 appel de fin | **corrigé** | « Réservez votre table au moulin » |

Aussi vérifié : mouvement réduit et sans JavaScript, aucun texte caché sur les 4 pages ; JSON-LD d'horaires juste (samedi soir seul, mardi et mercredi absents). La violation de contraste du QA sur la « 404 » vient de la sonde à la racine du serveur, pas de `404.html` du site (axe : 0).

## Findings

### F2 mineur

**F2-9 · Au clavier, la page remonte à chaque tabulation dans l'en-tête** · `src/styles/site.css:15`
Preuve : carte défilée à 2000 px, focus sur la marque puis Tab : `scrollY` 2000 → 1542 → 1083 → 625 → 167 → 0 à 1440, et 2000 → 1592 → 1183 → 775 → 367 → 0 à 390. La position de lecture est perdue. Cause : `scroll-padding-top` sur `html` avec un en-tête collant. Antérieur à la révision, non vu en passe 1.
Attendu : `html:has(.entete:focus-within){scroll-padding-top:0}`. Testé par injection à 390 : `scrollY` reste à 2000 sur 5 tabulations.

### F3 finition
- **F3-9** (nouveau) Ancres de la carte : `scroll-padding-top` (ligne 15) et `scroll-margin-top` (ligne 157) s'additionnent. Après « Plats », le titre arrive à 240 px pour une barre qui finit à 104 px : le dernier plat des entrées reste au-dessus. Garder un seul des deux décalages.
- **F3-10** (nouveau) Maison : « XVIIe siècle » sans exposant, alors que l'accueil l'a.
- **F3-11** (nouveau) Variantes 1620w de 332 à 523 Ko (`02-facade-route`, `07-terrasse-voile`, `05-batisse-riviere`, `04-aerienne-vallee`, `06-cascade`) : baisser la qualité WebP.
- **F3-1** (ouvert) Apostrophes mélangées : 23 droites, 12 courbes sur les 4 pages.
- **F3-2** (ouvert) 13 « : ; » précédés d'une espace sécable.
- **F3-4** (ouvert) Carte à 1440 : rubriques à x=104, contenu à x=56.
- **F3-5** (ouvert) `ul.espaces` défile à 768 (1207 px) et 1024 (1227 px) sans commande.
- **F3-6** (ouvert) Plan des infos : libellés de 10 à 11 px de haut à 390, sans mention « Plan schématique ».
- **F3-7** (ouvert) Liens de 20 px de haut : L'Avenir, Guide Michelin, bons cadeaux (maison), Instagram et Facebook (infos).
- **F3-8** (ouvert) Hero à 1440 × 900 : le bouton finit sur l'arête du gradin (y=759).

F3-3 de la passe 1 est clos (`colspan="2"` présent sur les jours fermés).

## Ce qui est bien (à ne pas casser)
1. La cascade réelle en hero et la découpe en gradins reprise partout.
2. Les faits : carte, menus, horaires, services et hébergements conformes aux données.
3. La réservation : numéro en premier, lien externe nommé pour ce qu'il est.

## Hypothèses et limites
- Captures du QA (accueil, carte) réutilisées, postérieures au build ; maison et infos capturées par script ciblé.
- Liens externes non suivis ; pas d'artefact de suivi publié (hors du périmètre de cette étape).

# Revue raw-skills · Le Panorama · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 12)

Lecture en une ligne de l'idée du site : la brasserie sous la treille de platanes de la Citadelle, avec héros plein écran sur la terrasse, guirlandes, treillage et carte complète avec les prix.

Contrôles passés (5 pages dont le vrai `404.html`, 1920, 1440, 1366, 1280, 1024, 768, 390, 360) : build OK ; 0 erreur console, 0 réponse >= 400 ; 33 liens relevés, 0 interne mort, 0 ancre morte ; 0 débordement, 0 titre coupé ; un h1 par page ; mention, logo KYW et noindex partout ; axe (1440, 768, 390) : seul `landmark-no-duplicate-contentinfo` (modéré) ; 14 ancres de la carte non masquées à 1440, 1024 et 390 ; `verifier-livraison.mjs` OK ; 53 noms et prix de `donnees.json` retrouvés dans la carte ; CLS 0.

Scores /10
- Design : 7. Héros plein écran net à 1280, 1366 et 1920 ; grand vide sous la photo de « Le lieu » à 1440.
- Usabilité : 7. CTA visible sur ordinateur et téléphone en portrait ; plus de bouton à l'écran pendant la lecture de la carte mobile.
- Créativité : 6. Treille, guirlandes et feston propres au lieu ; sections suivantes sages.
- Contenu : 7. Chiffres corrigés, carte fidèle ; deux phrases de remplissage et une disposition du bar non sourcée.
- Technique : 7. Liens et axe propres ; héros de 586 Ko sur ordinateur.

## Vérification des corrections de REVISION-1

| Id | État | Preuve |
|---|---|---|
| F1-1 héros et CTA | tenu | bas du CTA : 855/900, 730/768, 684/720, 1026/1080, 802/844, 703/740 (paysage court : voir F3-12) |
| F1-2 pleine largeur | tenu | photo = fenêtre à toutes les largeurs ; effet de bord sur le poids (F2-1) |
| F1-3 photo de salle | tenu | photo recouverte de 2 à 5 % par le panneau (vide à droite : F3-8) |
| F1-4 héros mobile | tenu | fichier portrait 750 x 1363 à 390 et 360 ; agrandissement x1,09 à DPR 2 (x1,6 à DPR 3, limite de l'original) |
| F1-5 « 120 places » | tenu | « places ajoutées en salle » |
| F1-6 « 44 plats » | tenu | texte de l'accueil |
| F1-7 horaires | tenu | « jusqu'à 23 h … (horaires à confirmer) », plus de « par téléphone » (JSON-LD : F3-10) |
| F2-1 trame | tenu | captures du héros sans quadrillage |
| F2-2 « 400 places en terrasse » | tenu | texte de l'accueil |
| F2-3 menu des fêtes | tenu | h2 et entrée d'index ; visible le 28/12 et le 31/12 à 23 h 30, masqué le 01/01 à 0 h 30 et le 02/01 (heure de Bruxelles) |
| F2-4 « Suivre le Panorama » | tenu | capture Infos |
| F2-5 plan et cellules | tenu | légende « Plan schématique » visible, libellés 13 à 14 px à 360 et 390, une photo par cellule |
| F2-6 index | tenu | sur deux lignes à 1024 et 1440 (86 px) ; 49 px à 390, défilement horizontal conservé |
| F2-7 JSON-LD | tenu | `openingHours`, `image`, `menu`, `acceptsReservations` présents |
| F2-8 repères | tenu | « Quelques repères », trois faits, photo aérienne chargée à 390, 1024 et 1440 |

## Findings

Chemins relatifs à `sites/panorama-citadelle-raw-skills/src/`.

### F2

- **F2-1 · Héros trop lourd** (`components/Photo.astro:12` ; introduit par la correction F1-2). Dès 1366 px de large, le navigateur prend la variante 2048 (AVIF, 586 Ko ; la précédente fait 1365, un pixel sous 1366). Sous 1,6 Mbit/s, 150 ms et CPU x4 : fichier reçu à 4,8 s à 1440, et à 2,8 s à 390 (254 Ko). Le LCP relevé (888 à 920 ms) ne compte pas cette photo et ne la reflète pas. Correction : ajouter une largeur 1600 ou 1680, baisser la qualité AVIF (environ 45 à 50) pour passer sous 300 Ko.

### F3 (les 7 premiers : passe 1, hors périmètre de la révision, toujours présents)

- **F3-1** `landmark-no-duplicate-contentinfo` sur les 5 pages (`.pied` + pied KYW).
- **F3-2** Cibles de 17 px de haut : téléphone du pied (toutes les pages), e-mail groupes (Infos).
- **F3-3** Remplissage : « Trois raisons de monter jusqu'ici à l'heure du repas » (`pages/index.astro:22`), « Le choix est fait ? La table vous attend. » (`pages/carte.astro:85`).
- **F3-4** « Le bar en marbre ouvre sur la salle et sur la cuisine ouverte, où brûle le four à bois » (`pages/lieu.astro:10`) : bar, cuisine ouverte et four sont au dossier, pas leur disposition. À réduire aux faits.
- **F3-5** `og.png` : 1 422 Ko ; viser moins de 300 Ko.
- **F3-6** `dist/` : 22 Mo, dont 14 images non référencées (6,2 Mo).
- **F3-7** Guirlandes répétées (accueil).
- **F3-8** « Le lieu » à 1440 : à droite du panneau de titre, aplat vide d'environ 780 x 470 px sous la photo. Placer le texte sur deux colonnes (titre à gauche, paragraphe à droite).
- **F3-9** Espaces sécables avant « : » et « ; » : « niveaux : 400 » (Lieu), « 7 personnes : réservation » (Infos), « Au verre ; », « Coupe ; bouteille » (Carte). Mettre U+00A0 comme sur l'accueil.
- **F3-10** JSON-LD `openingHours: 'Mo-Su 08:00-23:00'` (`layouts/Base.astro:31`) affirme ce que la page donne « à confirmer » (contact : 11 h). À retirer tant que le client n'a pas confirmé.
- **F3-11** Carte à 390 px : page de 7 926 px sans « Réserver » ni téléphone entre l'en-tête (8 px) et le bas (6 980 px), effet de l'en-tête non collant. Ajouter un lien « Réserver » dans la barre d'index collante.
- **F3-12** `styles/site.css:92` (`min-height: 32rem`) : en paysage (844x390, 667x375, 720x450) le CTA est sous le pli (bas à 610 px) ; à 320x568 il est coupé (586 px).

## Ce qui est bien
1. Héros : terrasse pleine largeur, titre et CTA posés sur un dégradé lisible, portrait dédié sur téléphone.
2. La carte : complète, prix alignés, index à l'ancre exacte, menu des fêtes qui se retire seul.
3. Données sobres : horaires annoncés à confirmer, plan annoncé schématique, pas d'avis inventés.

## Preuves et limites
- Captures de `QA-revue2.md` (accueil, carte ; sa « 404 » est la réponse brute du serveur), postérieures au build. Lieu, Infos, 404 réelle et mesures : scripts de cette revue (dossier temporaire de session, non versionné).
- Reduced motion et clavier non remesurés au-delà du QA.
- Hypothèses : PUBLIABLE car les conditions du § D sont réunies ; F3-4 compté comme formulation à resserrer et non comme donnée inventée. Revue sans commit.

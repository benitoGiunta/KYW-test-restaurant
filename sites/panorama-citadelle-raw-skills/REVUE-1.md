# Revue raw-skills · Le Panorama · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 7 · F2 : 8 · F3 : 7)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : la brasserie sous la treille de platanes de la Citadelle, avec ses guirlandes, sa grille de treillage et sa carte complète avec les prix.

Contrôles passés : build OK ; 0 erreur console et 0 requête en échec (5 pages x 390, 768, 1440) ; 0 lien interne mort ; aucun débordement horizontal ; 0 violation axe grave ou critique ; mention, logo KYW et noindex sur les 5 pages ; ancres de la carte non masquées ; rien de caché en reduced motion ; lien d'évitement en premier à la tabulation (le « non » du QA est un faux positif).

Scores /10
- Design : 6. Palette, titres et carte tenus ; héros encadré de bandes beiges à 1920 px et photo de salle masquée sur « Le lieu ».
- Usabilité : 6. Carte lisible avec prix ; CTA du héros sous le pli sur les portables courants, aucune heure de fermeture.
- Créativité : 6. Treille, guirlandes et feston propres au lieu ; la trame sur la photo se lit comme une grille de maquette.
- Contenu : 6. Carte et personnes sourcées ; deux chiffres faux (120 places, 48 plats).
- Technique : 7. axe et liens propres ; héros mobile flou, JSON-LD incomplet.

## Findings

Chemins relatifs à `sites/panorama-citadelle-raw-skills/src/`.

### F1 majeurs

- **F1-1 · Héros plus haut que l'écran, CTA invisible** (`styles/site.css:92-93`). Héros mesuré à 908 px pour des fenêtres de 900, 768 et 720. Bas du bouton « Réserver une table » : 922 px à 1440x900, 930 à 1366x768, 876 à 1280x720. À 1366x768, chapeau et CTA sont absents et le h1 touche le bord bas. Cause probable : la hauteur suit le ratio de l'image (1365 x 2/3) au lieu de `100svh - en-tête`. Correction : hauteur de `.scene` fixée par la fenêtre, image en `position:absolute` + `object-fit:cover` ; vérifier le CTA à 1280x720 et 1366x768.
- **F1-2 · Héros qui ne remplit pas la largeur** (`styles/site.css:93-95`). Photo, texte et treille plafonnés à 1365 px : 277 px de beige de chaque côté à 1920, 37 px à 1440 (liseré qui ressemble à une erreur). La source `03-terrasse-platanes` fait 2048 px. Correction : pleine largeur (`width:100%`, `sizes="100vw"`), texte aligné sur la gouttière.
- **F1-3 · « Le lieu » : le panneau de titre cache la photo de salle** (`styles/site.css:166, 305-306`). À 1440, le panneau couvre environ les trois quarts de la photo (il reste une bande en haut et à droite) ; à 1920, il dépasse la photo à gauche et dessine un second aplat en escalier. Correction : panneau sous la photo ou limité à 36-40 rem, photo visible sur au moins la moitié.
- **F1-4 · Héros flou sur téléphone** (`pages/index.astro:11`). Boîte 390x742 en `cover` sur une image 3:2 avec `sizes="100vw"` : fichier 1024x682 agrandi x2,17 à DPR 2, 1365x908 agrandi x2,45 à DPR 3. Correction : source portrait recadrée pour mobile (`<source media>`), ou `sizes` qui tient compte de la hauteur (environ `290vw` sous 700 px) ; surveiller le LCP.
- **F1-5 · « 120 places à l'intérieur » est faux** (`pages/lieu.astro:15`, `data/site.ts:74`). Le dossier dit « 120 places intérieures **supplémentaires** ». Correction : « 120 places ajoutées en salle » ou retirer le chiffre.
- **F1-6 · « Toute la carte, 48 plats » est faux** (`data/site.ts:47`, `pages/index.astro:34`). La carte compte 44 plats ; les 4 autres lignes sont des vins et bulles. Correction : exclure « Boissons » du total, ou « Toute la carte ».
- **F1-7 · Horaires inutilisables, avec une procédure inventée** (`data/site.ts:27-28`, pied et Infos). Seule heure affichée : le petit-déjeuner. Aucune heure de service ni de fermeture, alors que le héros parle de dîner et l'accueil demande « Une table au sommet ce soir ? ». « Horaires du service du jour par téléphone. » n'est dans aucune source. Les sources du client donnent toutes une fermeture à 23 h (8 h-23 h et 11 h-23 h). Correction : « Ouvert tous les jours jusqu'à 23 h » avec la mention « à confirmer », et supprimer la phrase sur le téléphone.

### F2 mineurs

- **F2-1 · Trame blanche sur la photo du héros** (`styles/site.css:38, 94`). Le quadrillage est net sur le ciel et les arbres (capture mobile DPR 2, et à 1366) : on lit une grille de mise en page restée active. Correction : la retirer de la photo, ou ne garder que quelques fils irréguliers dans le tiers haut.
- **F2-2 · « 400 places sous la treille »** (`pages/index.astro`, section cellules). Le dossier dit 400 places annoncées sur une terrasse à plusieurs niveaux, pas toutes sous les platanes. Correction : « 400 places en terrasse ».
- **F2-3 · Menu des fêtes rangé sous « Le matin, de 8 h à 10 h 30 »** (`pages/carte.astro`, bloc `.fetes`, h3 de la section petits-déjeuners). Un menu à 110 € se lit comme une formule du matin. Il est aussi figé au build (`data/site.ts:64`) et restera affiché après le 31/12/2026. Correction : section propre avec h2 et entrée dans l'index, masquage côté client après la date ou retrait.
- **F2-4 · « La terrasse en images » sans aucune image** (`pages/infos.astro:61`), seulement deux boutons. Correction : deux ou trois photos, ou titre « Suivre le Panorama ».
- **F2-5 · Infos : plan inventé et cellules vides** (`pages/infos.astro`). La courbe de la « Route Merveilleuse » est un dessin fictif ; « schématique » n'apparaît que dans le titre SVG, pas à l'écran (libellés à 10,6 px à 390). Les cellules Horaires et Terrasse sont vides aux deux tiers à côté de la cellule photo. Correction : légende « Plan schématique » visible ou retrait du dessin ; cellules à hauteur de leur texte.
- **F2-6 · Index des rubriques coupé** (`styles/site.css:132-134`). 1659 px de liens pour 1440 : « Boissons » et « Petits-déjeuners » hors écran sur ordinateur. À 390, 11 rubriques sur 13 sont hors écran, et en-tête (102 px) + index occupent environ 150 px de l'écran en permanence. Correction : retour à la ligne au-dessus de 900 px ; en-tête mobile compact sur une ligne au défilement.
- **F2-7 · JSON-LD `Restaurant` incomplet** (`layouts/Base.astro`, objet `jsonLd`) : ni `openingHours`, ni `image`, ni `menu`, ni `acceptsReservations`. Correction : les ajouter (horaires après F1-7).
- **F2-8 · « Le Panorama en quatre chiffres »** (`pages/lieu.astro:15, 41`) : bande de statistiques générique qui répète « 400 places » déjà écrit juste au-dessus. Correction : fondre les faits dans le texte, ou garder des faits non répétés.

### F3 finitions

- **F3-1** `landmark-no-duplicate-contentinfo` (axe, modéré) sur les 5 pages : `footer.pied` + pied KYW. Faire de `.pied` une `div` ou le placer dans `main`.
- **F3-2** Cibles de 17 px : numéro de téléphone (toutes les pages) et e-mail groupes (Infos). Porter à 24 px minimum.
- **F3-3** Phrases de remplissage : « Trois raisons de monter jusqu'ici à l'heure du repas », « Le choix est fait ? La table vous attend. ».
- **F3-4** « Le bar en marbre ouvre sur la salle et sur la cuisine ouverte » (`pages/lieu.astro`) : la disposition n'est pas dans le dossier.
- **F3-5** `og.png` pèse 1,46 Mo ; viser moins de 300 Ko (JPEG).
- **F3-6** `dist/` : 21 Mo, dont 13 images non référencées (6 Mo), à chaque déploiement conservé.
- **F3-7** Guirlandes répétées (trois sur l'accueil, deux autour de l'appel à réserver) : en garder une de moins.

## Ce qui est bien
1. La carte : complète, prix alignés, rubriques claires en une colonne sur mobile, four à bois illustré.
2. L'identité vient des photos du lieu (platanes, guirlandes, marbre, sauge) et la 404 reste dans le ton.
3. Sobriété des données : pas d'avis ni de note inventés, réservation, réseaux et presse pointent vers les vraies adresses, terrasse non réservable dite clairement.

## Preuves et limites
- QA : `.shots-panorama-citadelle-raw-skills-revue1/` (planches accueil et carte). Lieu, Infos et 404 : captures et mesures ciblées de cette revue (dossier temporaire de session, non versionné).
- LCP et CLS repris de `QA-revue1.md` (mobile 864 et 912 ms, CLS 0), non remesurés.
- Prix confrontés par sondage seulement (vins, chateaubriand) : la carte est générée depuis `donnees.json`.
- Hypothèses : revue sans commit ; artefact de suivi laissé à l'orchestrateur.

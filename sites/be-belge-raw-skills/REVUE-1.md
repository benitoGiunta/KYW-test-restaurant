# Revue raw-skills · Be Belge… et d’ailleurs · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 6 · F2 : 8 · F3 : 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : l'enseigne d'acier vissée sur une tôle perforée devient le système graphique (plaques à vis, fond troué, points laiton) autour d'un menu du chef, d'une salle de pierre et d'un jardin à Wépion.

## Scores /10

- **Design : 7.** Identité tirée de la photo d'enseigne et tenue sur les 5 pages ; la plaque de l'accueil cache une grande part de la photo de salle et aucune image de plat n'existe.
- **Usabilité : 6.** Réserver, téléphone et horaires sont faciles à trouver ; débordement à 320 px sur Infos, en-tête collant de 107 à 132 px sur mobile.
- **Créativité : 7.** Plaques, vis et grille d'horaires « trou par trou » sortent du gabarit ; les titres qui commentent le design (« vissé sur la tôle ») tournent au procédé.
- **Contenu : 5.** Carte, prix et horaires exacts ; mais procédures, « signatures » et une capacité de privatisation qui ne viennent pas du dossier.
- **Technique : 7.** 0 erreur console, 0 violation axe (5 pages × 4 largeurs), LCP mobile ≤ 1,0 s, CLS 0 ; JSON-LD sans horaires, débordement à 320 px.

## Vérifié sans écart

Nom, adresse, téléphone, e-mail, Facebook, horaires (tableau et pied), prix (57, 72, 28, 35, +7, +4 €), 11 plats de la carte, capacités 15-34 et 20-40 sur l'accueil. `noindex`, mention et logo KYW sur les 5 pages, `lang="fr-BE"`, un `h1` par page, lien d'évitement en premier, focus visible, liens internes vers des pages existantes. Les WARN « pas de robots.txt / sitemap » de `QA-revue1.md` sont faux (les deux sont dans `dist/`) ; les tirets relevés sur Infos sont ceux des plages horaires.

## Findings

### F1 majeur

- **F1-1 · Capacité de privatisation fausse** (`src/pages/maison.astro:65`). « Repas assis ou walking dinner, de 15 à 40 convives » annonce un repas assis à 40 ; le dossier dit assis 15 à 34, walking dinner 20 à 40. Correction : « Repas assis de 15 à 34 personnes, walking dinner de 20 à 40, jours et heures adaptables. »
- **F1-2 · Procédures inventées** (`src/data.ts:45`, affiché sur l'accueil et la carte ; `src/pages/carte.astro:67`). « Le menu du moment et ses prix sont affichés sur place. » et « Réservez, le choix des plats se fait sur place. » : rien de tel dans `dossier.md` ni `donnees.json`. Correction : supprimer, ou « Menu et prix du moment à confirmer par téléphone au 081 47 00 95 » marqué illustratif.
- **F1-3 · « Les signatures de la maison » non prouvé et redondant** (`src/pages/carte.astro:38`, capture `be-belge-item/planche.png`, m-02). Les quatre noms sortent d'un menu daté (13/08 au 06/09/2026), aucune source ne les dit signatures ; ils sont répétés juste en dessous et les pastilles ressemblent à des boutons sans action. Correction : retirer le bloc.
- **F1-4 · Titre qui ne veut rien dire et suggère un menu quotidien** (`src/pages/index.astro:35`) : « Trois ou quatre services, au choix du jour ». Correction : « Menu du Chef en trois ou quatre services ».
- **F1-5 · Débordement horizontal à 320 px sur Infos** : `scrollWidth` 360 pour 320, `table.grille-heures` jusqu'à x = 360 ; les heures de fin du soir sont coupées (« 19 h – 20 h 3 »). `src/styles/site.css:265`. Correction : sous 360 px, autoriser le passage à la ligne dans `.creneau` (retirer `white-space: nowrap`) ou réduire corps et colonne du jour ; revérifier à 320, 360 et 390.
- **F1-6 · JSON-LD `Restaurant` sans horaires** (`src/layouts/Base.astro:22-35`). Ajouter `openingHoursSpecification` depuis `donnees.json` (mercredi à dimanche, deux plages jeudi et vendredi).

### F2 mineur

- **F2-1 · Plan : nom de rue coupé** (`src/pages/infos.astro:53-58`). Le cartouche « be Belge · n° 203 » recouvre la fin de « Avenue de Marlagne » (lu « Avenue de Marlagn ») à 320, 390 et 1440 px ; « ↑ Namur » fait 9 à 12 px de haut sur mobile. Correction : déplacer le libellé hors du cartouche (ou le cartouche au-dessus du point) et agrandir les textes du SVG.
- **F2-2 · H2 « Réserver ou poser une question » en style de surtitre géant** (`src/pages/infos.astro:73`) : classe `surtitre` rendue à 52 px (32 px mobile), majuscules espacées de 0,14em, seul titre de ce type sur le site. Correction : `titre-section`.
- **F2-3 · Attribution et localisation non prouvées.** `maison.astro:38` « Ainsi la maison présente-t-elle le lieu à ses gourmets : une salle de pierre, une cheminée, une table de saison. » prête au client une description qu'il n'a pas écrite (sa phrase : « Nous avons le plaisir de vous accueillir dans notre nouveau petit nid ! »). `infos.astro:18` « Au bout du jardin, à Wépion » (H1) et `maison.astro:12` « jusqu'aux fenêtres sur le jardin » ne sont dans aucune source. Correction : citer la phrase exacte ; H1 « Venir à Wépion ».
- **F2-4 · Titres qui commentent le design au lieu d'informer** : « Un nom vissé sur la tôle » + « l'enseigne dit tout du lieu » (`maison.astro:28-29`), « Les heures, trou par trou » (`infos.astro:26`). Correction : « La maison, à Wépion », « Heures d'ouverture » ; la métaphore reste dans le visuel (le clin d'œil de la 404 peut rester).
- **F2-5 · Aucune image ni évocation visuelle de plat** sur un site de menu du chef (planches bureau et mobile des 5 pages), alors que `dossier.md` demande des photos libres marquées pour les plats. Correction : 2 ou 3 photos libres `placeholder`, légendées « illustration », sur l'accueil et la carte.
- **F2-6 · En-tête collant trop haut sur mobile** : 107 px à 390 (13 % de l'écran), 132 px à 320 × 640 (21 %), deux ou trois rangées fixes pendant tout le défilement. Correction : rangée de navigation non collante (ou repliée au défilement), ou tout sur une rangée de 64 px.
- **F2-7 · La plaque de l'accueil bureau masque la photo** (1440 × 900, `home/planche.png` d-01) : elle couvre environ la moitié gauche basse de la salle, et le miroir soleil est coupé par le haut. Correction : plaque plus compacte (titre sur 2 lignes, plus bas) et `object-position` de `.scene__fenetre img` (`site.css:137`) ajusté.
- **F2-8 · Menu périmé depuis près de 4 mois** : la description de la carte annonce « 57 € / 72 € » sans date ; à l'écran, la date est dite mais les prix restent au premier plan. Correction : ajouter « dernier menu publié, prix à confirmer » près des prix et dans la meta description.

### F3 finition

- **F3-1** « Réservation en ligne, en quelques clics. » (`index.astro:92`) : remplissage. Dire les jours et services, ou supprimer.
- **F3-2** Numéros décoratifs 1/2/3 sur La maison et 1/2 sur Infos (l'étape 2 est un simple lien). Les retirer.
- **F3-3** Accueil 390 px : le bouton « Réserver une table » s'intercale entre le H1 et la phrase de présentation. Mettre le bouton après la phrase.
- **F3-4** Logo de l'en-tête : cible de 160 × 20 px sur mobile et tablette (moins de 24 px). Ajouter un remplissage vertical.
- **F3-5** Résumé d'horaires du pied difficile à lire (« Du mercredi au dimanche · midi du mercredi au vendredi et le dimanche · soir du jeudi au samedi »). Passer en lignes « Midi : … » / « Soir : … ».
- **F3-6** Poids : 5 variantes webp/avif de plus de 300 Ko dans `dist/` (jusqu'à 536 Ko, `06-terrasse`) et `og.png` à 848 Ko. Baisser la qualité et passer `og` en JPEG.

## Ce qui est bien (à ne pas casser)

1. Le système « enseigne » (plaques vissées, tôle perforée, script du logo) est propre au lieu et cohérent jusqu'à la 404.
2. La grille d'horaires jour × midi/soir et le numéro en très grand sur Infos : lecture immédiate, données exactes.
3. Socle sain : 0 violation axe, 0 erreur console, LCP mobile ≤ 1,0 s, CLS 0, un seul bouton plein à l'écran (celui de l'en-tête s'efface).

## Méthode et hypothèses

`QA-revue1.md` et planches accueil/carte réutilisés ; pages Maison, Infos et `404.html`, absentes du QA, mesurées par un script ciblé (axe-core local, 320/390/768/1440, pleines pages). Pas de nouveau build. Liens externes (réservation, Facebook, itinéraire) confrontés au dossier, non appelés. Serveur arrêté par son PID.

# Revue raw-skills · Bienvenue chez vous · passe 1

Verdict : BLOQUANT (F0 : 1 · F1 : 4 · F2 : 5 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la maison est une enseigne en fer forgé, et tout (logo, photo, formules, dates) pend au bout de chaînettes à une potence.

Scores /10 :
- Design 6,5 : palette rouge et crème et plaques suspendues cohérentes sur les 5 pages ; logo abîmé partout et vide à 768 px.
- Usabilité 6 : téléphone toujours à portée ; au téléphone les ancres de la carte masquent les titres.
- Créativité 7 : l'objet enseigne tient la composition jusqu'à la 404, au-delà du gabarit habituel.
- Contenu 5,5 : vrais plats et vrais prix, mais "Six escales" et "Trois enseignes" sont faux.
- Technique 7 : 0 erreur console, 0 violation axe et 0 débordement de page (5 pages x 5 largeurs), 0 animation en reduced motion ; bug CSS visible sur Infos.

Mesures : QA-revue1.md, plus scripts ciblés (5 pages à 360, 390, 768, 1024, 1440 px, dont Maison, Infos et `404.html`, non capturées par le QA).

Écarts avec le QA : la violation axe de sa "404" et les WARN robots/sitemap sont des faux positifs (réponse brute du serveur ; fichiers présents dans dist). Les 10 tirets signalés sur Infos sont les plages horaires "12 h – 13 h 30", pas un défaut.

## Findings

### F0 bloquant

**R1. "Six escales, midi et soir" est faux** (`src/pages/index.astro:33`, texte de l'accueil).
- Les six lignes comptées sont : grignotages, Saint-Jacques, œuf, veau, dessert, douceurs. La maison compte ces repas comme "Grignotages, N escales, douceurs" (`site-actuel/textes/resto-soir-1.txt:22` : 4 escales).
- Les formules affichées juste dessous plafonnent à 5 escales, et celle du midi en a 3. Le titre promet donc un repas qui n'existe pas.
- Correction : "Le voyage de ce mois-ci, midi et soir", ou "Quatre escales" avec grignotages et douceurs présentés hors numérotation (accueil et `carte.astro:51`, où les volutes numérotent aussi 1 à 6).

### F1 majeur

**R2. Le logo du client est abîmé sur toutes les pages** (`public/logo-bienvenue.webp`, repris dans `public/og.png`).
- Preuve : sur le fichier posé sur fond rouge, un coin blanc et une traînée en diagonale en haut à droite (reflet de la photo de l'enseigne), une tache en bas à gauche, et une baseline crénelée. Visible dans l'en-tête, le héros, les cartes d'invitation et le pied.
- Correction : nettoyer le masque (supprimer le reflet et la tache, lisser), idéalement en retraçant le logo d'après `09-carte-visite-serviette` ; contrôler à 200 %.

**R3. "Trois enseignes dans une vie de cuisinier" est inventé** (`src/pages/maison.astro:31`).
- Le dossier donne 2002 (Bruxelles) et 2020 (départ de Salzinnes vers la rue Pépin). La troisième plaque, 2016, est une distinction et non une enseigne. Rien n'établit un compte de trois.
- Correction : "De Bruxelles à la rue Pépin".

**R4. "Ouvrir la carte" est cassé** (`src/styles/site.css:281`, `src/pages/infos.astro:50`).
- Preuve : la flèche tombe sous le lien dans un pavé sombre pleine largeur, à 390 et 1440 px (`scrollWidth` 134 > `clientWidth` 129). Cause : `.acces__plan svg { width:100%; background:#a52a1f }` atteint aussi l'icône `.ext`.
- Correction : cibler `.acces__plan > svg`.

**R5. Au téléphone, les ancres de la carte masquent le titre visé** (`src/styles/site.css:16`, `:201`, `:208`).
- Preuve à 390 px, après un clic dans la sous-navigation : haut des h2 `#formules`, `#accords`, `#emporter` à 160 px (et `#mercredi` à 166 px) pour un bas de sous-navigation à 178 px. Capture : "Les accords, en trois lettres" et "Mercredis à prix réduit" sont coupés.
- Cause : `scroll-padding-top: 6rem` (96 px) sous un en-tête de 122 px sur deux rangées, plus la sous-navigation.
- Correction : `scroll-margin-top` d'environ 12 rem sur les sections sous 48 rem, et idéalement un en-tête sur une rangée au téléphone.

### F2 mineur

**R6. Le héros de l'accueil n'est pas composé pour les écrans intermédiaires ou peu hauts** (`site.css:116-135`).
- À 768x1024 : grand vide entre la plaque et le h1, moitié droite vide sous la photo, bouton à 920-975 px.
- À 1280x650 : bouton "Réserver au téléphone" à y=757, sous le pli. À 1024x700, il est coupé.
- Correction : lier la hauteur de la photo et du h1 à `svh` ; à 768 px, placer le texte directement sous la plaque.

**R7. Les numéros des escales sont illisibles** (`site.css:82-84`) : le chiffre de 1,3 rem se confond avec le trait de la spirale (accueil et carte, surtout à 390 px). Correction : chiffre hors de la spirale, ou spirale ouverte autour d'un vide suffisant.

**R8. Le plan d'accès est inventé et non signalé** (`src/pages/infos.astro:44-49`) : une rue Pépin et deux rues transversales sans nom, dessinées à la main, qui ne correspondent à aucune donnée. Le libellé "Rue Pépin" chevauche le trait. Le texte "Ouvrir la carte" se lit aussi comme "le menu" (la navigation dit "La carte"). Correction : retirer les rues fictives ou noter "plan illustratif" ; lien "Voir l'itinéraire".

**R9. "Le menu n'est pas dévoilé" contredit la page** (`src/pages/index.astro:70`) : l'accueil vient d'énumérer le menu d'octobre, et la phrase répète la citation affichée juste au-dessus. Correction : "Réservez votre table".

**R10. `public/og.png` a deux bandes noires** au-dessus et au-dessous de la photo (environ 22 px chacune), en plus des défauts du logo (R2). Il pèse 609 Ko. Correction : recadrer la photo en `cover` et exporter en JPEG ou PNG compressé sous 300 Ko.

### F3 finition

- **R11.** Horaires (marqués "à confirmer" et tirés de sources tierces) et Box Bienvenue chez vous à 109 € (prix à confirmer) affichés comme certains ; ajouter "à confirmer par téléphone".
- **R12.** Données brutes dans la copie de la carte : "Bœuf Angus séché ; ou saumon écossais…" ; apostrophes droites ("L'œuf", "n'est", "L'Accord") à côté d'apostrophes typographiques.
- **R13.** Répétitions : "cuisine, salle et cave" sur l'accueil puis deux fois sur Maison ; l'adresse deux fois de suite dans l'ouverture d'Infos (h1 et pastille).
- **R14.** Pastilles Instagram, Facebook, TikTok d'Infos : deux filets verticaux détachés de part et d'autre, comme un cadre cassé (`site.css:298`).
- **R15.** 404 : la chaînette droite pend dans le vide, loin du bout de la potence (potence jusqu'à x=712, plaque jusqu'à x=1201 à 1440 px).
- **R16.** Au téléphone, l'en-tête translucide (94 %) laisse lire le texte qui passe dessous ; il prend 122 px, et 178 px sur la carte avec la sous-navigation.
- **R17.** Sur l'accueil, "Formule midi 49 €" ne dit pas qu'elle compte 3 escales (`index.astro`, plaques sans `f.detail`).

## Ce qui est bien
1. L'enseigne en potence comme système : héros, formules, frise, accès et 404, avec un contenu jamais masqué et aucune animation en reduced motion.
2. Les photos de plats du client en grand et bien décrites (alt conformes aux sujets), et la page carte complète : formules, accords et tous les prix conformes à `donnees.json`.
3. La base est saine : noindex, mention KYW et pied sur chaque page, JSON-LD, focus visible de 3 px, lien d'évitement, 0 erreur et 0 violation axe.

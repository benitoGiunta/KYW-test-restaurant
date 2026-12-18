# Revue legacy · L'Eau Vive (Profondeville) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site sombre et sobre de table deux étoiles, héros photo aérienne du moulin, menus et carte à prix en liste typographique, horaires et appel en bas ; sérieux et lisible, peu de parti pris visuel au-delà de la photo.

Méthode : build OK (QA-revue1, exit 0, 6 pages) ; captures de l'agent captures réutilisées (home, carte, 404 ; postérieures au dist, `find -newer` vide sur src/public) ; pages galerie, contact, le-comptoir non couvertes par le QA : script maison (axe-core complet de node_modules, débordement, console, requêtes, images, cibles, contraste canvas) sur 6 pages x 1440 et 390 px, planches PIL, puis mesures ciblées (320/360/768/1920, Tab, formulaire, JSON-LD, texte du dist confronté à donnees.json et dossier.md). Serveur propre sur le port 4761, arrêté.

Scores /10
- Design 6,5 : cohérent, tokens, bon héros, mais calme au point d'être générique ; la carte « panneau » du héros recouvre la façade du moulin (`d-01-hero.png`).
- Usabilité 6 : appel, e-mail, carte, horaires accessibles partout ; mais libellé « (aujourd'hui) » qui chevauche les heures à 390 px, formulaire non relié, « Réserver » du Comptoir renvoie vers l'autre restaurant.
- Créativité 5 : aucune signature propre (pas de motif eau, moulin, géométrie « confort et géométrie contemporaine » du client) ; variante legacy, acceptable.
- Contenu 8 : 100 % des faits conformes (voir ci-dessous), peu de filler, vouvoiement, typographie française soignée ; deux placeholders visibles et une promesse inventée mineure.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement (320 à 1920 px), 0 axe critique/sérieux, LCP mobile 728 ms, CLS 0,015 ; manquent JSON-LD, OG, favicon.

Vérifications positives (pour mémoire) : 14 plats + 3 menus + prix des vins identiques à donnees.json (aucun écart) ; horaires (jeudi à lundi, samedi soir seulement, mardi et mercredi fermés) et fermeture annuelle identiques ; téléphone, e-mail, adresse, GPS, Facebook, Instagram, bonkdo conformes ; mention « Maquette KYW, certaines données sont illustratives » + logo `kyw-footer` + `noindex` + `lang="fr"` + 1 h1 présents sur les 6 pages (404.html réelle incluse) ; skip link premier arrêt Tab ; avis, note Google, citations : aucun repris (conforme à la règle `null`).

## Findings

### F1 majeur
- **F1-1 · « (aujourd'hui) » chevauche les heures en mobile** (accueil et contact, composant `src/components/Horaires.astro`, classe `sched__today`). À 390 px, le `span.sched__today` occupe x 104-180 et le `dd` commence à x 156 : « Vendredi (aujourd'hui)12 h 00 » est illisible sur la ligne du jour courant, donc chaque jour de la semaine. Preuve : capture `390-contact_.png` (recadrage `crop-ven.png`) et mesure `getBoundingClientRect` ; invisible à 1440 px et au shoot du QA (`d-07-scroll.png` propre). Correction : passer le libellé sous le nom du jour (bloc, `display: block`) ou le placer dans le `dd` en fin de ligne, vérifier à 320, 360 et 390 px.

### F2 mineur
- **F2-1 · Le Comptoir : « Réserver » mène à l'autre restaurant** (`src/pages/le-comptoir.astro:36`) : le bouton pointe vers `contact/#reserver` (téléphone et e-mail de L'Eau Vive), et l'en-tête propose aussi « Appeler le +32 81 41 11 51 », alors que Le Comptoir est un autre établissement à Erpent, sans numéro connu. Preuve : `390-le-comptoir_.png`. Correction : retirer le bouton tant que le numéro du Comptoir est inconnu, ou renvoyer vers le site du client (`eau-vive.be`) avec un libellé clair « Réserver sur le site du Comptoir » seulement si l'URL est prouvée ; sinon texte « Réservation : nous contacter ».
- **F2-2 · Note interne visible** (`le-comptoir.astro:38`) : « Numéro du Comptoir à confirmer avec le client. » s'affiche dans une pastille sur la page publique. Correction : retirer le texte visible (garder `data-placeholder` en commentaire HTML) ; une maquette pour le client ne doit pas afficher une consigne de production.
- **F2-3 · Formulaire non relié** (`contact.astro:34`, `data-endpoint=""`) : l'envoi répond honnêtement « Rien n'a été envoyé : ce formulaire n'est pas encore relié. » (testé), donc pas de faux « merci », mais un formulaire qui n'envoie rien en pleine page contact, et le chapeau « par téléphone, e-mail ou formulaire » le promet. Correction : soit relier à un `mailto:` pré-rempli, soit retirer le formulaire et adapter le chapeau et la `description`.
- **F2-4 · Pas de JSON-LD `Restaurant`** sur aucune des 6 pages (`grep -c ld+json` = 0 partout) alors que le § C du prompt l'exige (adresse, téléphone, horaires, `servesCuisine`, `sameAs`). Correction : un bloc JSON-LD dans `Base.astro` alimenté par `resto` et les horaires de `site.ts`.
- **F2-5 · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 6 pages x 2 largeurs** : le pied du site et `kyw-footer` sont deux `<footer>` de premier niveau. Absent du QA (axe du shoot ne le remonte pas). Correction : passer le pied du site en `<div class="site-foot">` ou `<section aria-label="Coordonnées">` en gardant `kyw-footer` comme unique `contentinfo` (ne pas repeindre le composant).
- **F2-6 · « la maison vous répond »** (`Reservation.astro`, accueil, carte) : promesse de réponse absente du dossier (procédure déduite). Correction : « Par téléphone ou par e-mail. » (phrase déjà utilisée sur l'accueil).

### F3 finition
- **F3-1 · Hero : le panneau sombre recouvre la façade** (`d-01-hero.png`, 1440 x 900) : le sujet de la photo (le moulin) est caché sous le texte ; recadrer (`object-position`) ou ancrer le texte en bas à droite sur le gravier.
- **F3-2 · Black Angus** : la description recopie une lecture de PDF marquée « à confirmer : colonnes mélangées » dans donnees.json (« Tartare… ; grillé, frites, béarnaise ; la joue confite ») sans réserve visible. Correction : garder, mais signaler « à confirmer » dans le commentaire du fichier ou ramener à « Tartare, pomme soufflée, caviar Osciètre impérial » si le client ne confirme pas.
- **F3-3 · Ordre des titres** sur la carte : h1 suivi de h3 (« Lunch ») ; axe `heading-order` moderate, sloplint F21. Passer les trois cartes de menus en h2 (ou ajouter un h2 sr-only « Les menus »).
- **F3-4 · Légende = alt mot pour mot** sur la galerie (18 vignettes) : lecteur d'écran lit deux fois ; mettre `alt=""` quand la légende visible décrit la photo, ou compléter la légende par un détail utile.
- **F3-5 · « Le mur de bouteilles, au fond de la salle »** (accueil) : « au fond de la salle » n'est pas prouvé (sujet : « Salle sombre avec mur de bouteilles et tables longues ») ; et la photo (`salle-cave-murale`) est floue et agrandie sur 1440 px (`d-05-scroll.png`). Remplacer par « Le mur de bouteilles » ou par une photo plus nette (15-salle-cave-vitree).
- **F3-6 · Méta** : pas d'image OG (`og:` absent), favicon vide (`rel="icon" href="data:,"`, au lieu d'un fichier du logo). Sans effet de bloc en maquette noindex ; à régler avec F2-4.
- **F3-7 · Poids** : page galerie ~2,5 Mo (images 2,1 Mo, `cascade-1600.webp` 361 Ko, `terrasse-voile-1600` 334 Ko > 300 Ko) et polices en ttf/otf sur galerie et contact (WARN audit, 389 Ko) ; passer en woff2 ou réduire à 1200 px.
- **F3-8 · Filler léger** : « Nous sommes à votre écoute » (contact), « brasserie moderne et dynamique » (texte du client, laissé tel quel) ; reformuler sobrement (« Écrivez-nous ou appelez-nous »).
- **F3-9 · Créativité** : rien de propre au lieu (eau, moulin, grille « géométrie contemporaine ») ; un filet ou un motif tiré du logo (deux fleurs rouges) suffirait à donner une signature à la variante.

### Écartés (faux positifs, ne pas corriger)
- QA « 404 : color-contrast serious 2 nœuds, cible petite » : réponse brute de `serve.mjs` ; la vraie `404.html` mesurée (1440 et 390) : 0 violation hors F2-5, 0 cible < 24 px, h1/title/lang présents.
- `skipLinkFirst: false` du shoot : Tab 1 = « Aller au contenu » (testé).
- `sloplint --render` sur dist en fichier : « scrollWidth 728 à 320 px », « images non chargées », « no :focus-visible », « pas d'overflow-x: clip », « feuille contact.css en repli » sont des artefacts du rendu hors serveur (320/360/768/1920 px mesurés : aucun débordement ; 6 occurrences de `:focus-visible` dans le CSS) ; les FAIL 48 sur `.kyw-footer` concernent le composant imposé. Note `self` : lecture non fiable.
- Contrastes « à vérifier » d'axe (5 accueil, 4 mobile) : textes sur photo ; canvas sur tous les nœuds hors fond-image : 0 sous le seuil ; panneau sombre du héros lisible (`d-01-hero.png`).
- Survol « sans changement » du logo d'en-tête : lien de marque, sans enjeu.

## Ce qui est bien (à ne pas casser)
1. Exactitude : carte, menus, prix, horaires, coordonnées, réseaux identiques au dossier ; aucune note, aucun avis, aucune citation inventés ; ton vouvoyant sans filler dans l'ensemble.
2. Technique propre : 0 erreur console, 0 débordement de 320 à 1920 px, LCP mobile 728 ms, CLS 0,015, lien d'évitement, un seul h1, `lang="fr"`, 404 designée.
3. Sobriété lisible : palette sombre cohérente avec le client (anthracite, rouge brique), prix en chiffres Young Serif lisibles, liste de carte nette à 390 px, pied KYW clair conforme.

Décompte : F0 0 · F1 1 · F2 6 · F3 9.

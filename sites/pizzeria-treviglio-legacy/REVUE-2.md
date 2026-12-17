# Revue legacy · Pizzeria Treviglio · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : une carte-affiche lie-de-vin et or où l'accueil sert d'index de la carte (6 chapitres, prix de départ) et la réservation reste collée en bas d'écran ; inchangée depuis la passe 1.

Méthode : dist (20:41) postérieur à `src/`, QA-revue2.md (20:50) et ses planches réutilisés. Serveur propre sur le port 4912 (PID 15615, arrêté par `kill`). Script maison (axe-core complet de `node_modules`, défilement par 300 px, console, requêtes, débordement, cibles, balises) sur 5 pages x 1440/390 px, puis script de cadres photo (image, cadre, légende) sur 4 pages x 2 largeurs, JSON-LD confronté à `donnees.json`, 48 liens internes contrôlés sur les fichiers de `dist/`, texte de `/about/` et de l'accueil extrait du HTML. Captures vues : planche menu du QA, `about`, `home`, `contact` à 1440 et `about` à 390 (planches PIL maison).

## Vérification des corrections annoncées (REVISION-1.md)
- **F1-1 JSON-LD : confirmé.** 1 bloc `application/ld+json` sur chacune des 5 pages (404 comprise). `Restaurant`, adresse (Rue Georges Emmanuel 3, 5020, Flawinne (Namur), BE), 2 téléphones, e-mail, `servesCuisine`, `sameAs` (Facebook, Instagram) et horaires identiques à `donnees.json` : mardi, mercredi, jeudi et dimanche 12:00-15:00 et 17:30-22:00 ; vendredi et samedi 12:00-15:00 et 17:30-23:00 ; lundi absent ; pas d'`aggregateRating`. Réserve mineure : `addressLocality` = « Flawinne (Namur) » avec parenthèses (valeur du dossier), acceptable.
- **F2-1 landmark dupliqué : confirmé.** 1 seul `<footer>` par page (10 cas sur 10) ; axe complet : 0 violation sur les 10 cas (5 pages x 2 largeurs). Le contraste 4,36:1 de la 404 vu par le QA n'est pas reproduit à axe complet sur `/404.html` réelle. Une entrée « incomplete » à 390 px sur `/menu/` (lien « Entrées chaudes » de la barre de chapitres collante, « partiellement masqué ») est un faux positif de la barre fixe.
- **F2-2 phrase d'accueil : confirmé.** « Quelques plats de la carte, de la pizza Treviglio à l’ossobuco. » ; l'ancienne phrase est absente du `dist/`.
- **F2-3 photos plafonnées : confirmé pour la taille, avec un effet de bord (F2-5).** Toutes les `img` mesurent 298 x 298 px à 1440 et à 390 (sources de 300 px, plus d'agrandissement x1,4 à x1,75) ; 0 débordement de page, 0 requête en échec. Les photos restent petites dans de grands vides (F3-8).
- **F2-4 page À propos : confirmé.** Titres « Qui nous sommes », « L’équipe » ; plus de « passionnée », « légendaire », « inimitable », « authentique », « amour inconditionnel » ; un seul « passion » (« notre passion de la cuisine italienne »). Faits tous présents au dossier (four à bois, sur place / emporter / livraison, produits frais locaux ou d'Italie, pâte longuement reposée façonnée à la main, famille, amis, verres suspendus). Aucune invention détectée.
- Non traités annoncés (F3-1 à F3-6) : constatés inchangés, voir plus bas.

Mesures : 0 erreur console, 0 requête en échec, 0 lien interne mort (48), 0 débordement de page (scrollWidth = fenêtre), 1 h1 par page, `noindex`, mention « Maquette KYW, certaines données sont illustratives. » et `.kyw-footer__logo` x1 sur les 10 cas, 0 tiret cadratin. Aujourd'hui = jeudi, repère « Aujourd'hui » juste. Perf : valeurs du QA (CLS bureau 0,002 / mobile 0,007 ; LCP 364 ms / 692 ms sur l'accueil ; 1532 ms sur `/menu/` mobile).

Scores /10
- Design 6,5 : cohérent et sobre, les photos ne sont plus floues, mais trois cadres de 300 px flottent dans de grands vides (`about` à 1440, `ptr2-about1440`) et une légende est séparée de sa photo.
- Usabilité 8 : navigation, barre de chapitres, formulaire honnête et cibles tactiles à 390 px inchangés ; 11 liens de 21 px de haut à 1440.
- Créativité 5,5 : idée « accueil = index » intacte ; reste du gabarit éditorial standard.
- Contenu 7 : filler supprimé de `/about/`, faits exacts, JSON-LD juste ; la page « À propos » reste mince et répète « four à bois » 6 fois.
- Technique 8,5 : build OK, JSON-LD présent, axe 0 sur 10 cas, 1 `<footer>`, 0 lien mort ; og et canonical toujours absents.

## Findings

### F2 mineur
- **F2-5 · Légende décollée de sa photo (effet de bord de la correction F2-3).** Bloc « Venez nous voir » à 1440 px, accueil et `/about/` : l'image fait 298 x 298 px dans un cadre `figure` de 528 x 574 px, la `figcaption` « Table dressée : verres, serviettes rouges, huile et vinaigre. » est collée au bas du cadre, soit 120 px sous la photo (mesure `figcaption.top - img.bottom` = 120 ; 9 px ailleurs et à 390 px). Preuve : `p2-home1440.png`, `p2-about1440.png` (colonne de droite), le texte de la légende flotte sous un vide. Correction : aligner la légende sur l'image (cadre à la hauteur de l'image, ou `align-self: start` sur la `figure` et hauteur automatique) dans la règle `.print [data-slot]` du bloc « Venez nous voir ».

### F3 finition
- **F3-1 à F3-6 (inchangés, hors périmètre de la révision)** : légende d'avis répétée x3 (« Avis affiché sur le site actuel… », accueil) ; 22 apostrophes droites sur `/menu/` et 2 sur l'accueil (`&#39;`), un seul U+00A0 par page (donc « ! », « : », « ? » sécables) ; 11 cibles de 21 px à 1440 (15 sur contact) ; CTA « Réserver une table » en triple (3 occurrences sur l'accueil et `/about/`, plus la barre collante) ; pas de `og:*` ni canonical ; lien « Itinéraire » sur une coordonnée (50.45969 / 4.84142) différente du géocodage du dossier.
- **F3-7 · Libellé « Notre histoire » trompeur** : le bouton de l'accueil (`index.astro:42`, « Notre histoire ») mène à `/about/` dont la section s'appelle désormais « Qui nous sommes » et ne raconte aucune histoire (le dossier n'en donne pas). Correction : « Qui nous sommes » ou « Découvrir la maison ».
- **F3-8 · Photos de 300 px dans de grands vides à 1440 px** : sur `/about/`, 130 px de vide au-dessus des deux photos de « Une ambiance conviviale », deux vignettes collées à gauche d'une rangée de 1370 px, et le hero de `/about/` comme celui de l'accueil n'ont aucune image. Pas un défaut bloquant (le pied de page avoue la taille), à traiter par une composition plus serrée (photos côte à côte à droite du texte) plutôt que par agrandissement.
- **F3-9 · Répétition sur `/about/`** : « four à bois » 6 fois en 3 paragraphes consécutifs (h1, chapeau, « Qui nous sommes » x2, « Une cuisine de produits frais »), et la section « L'équipe » ne dit rien d'une équipe (le dossier n'en nomme aucune) : fusionner avec « Qui nous sommes » ou la renommer « Midi et soir ».

## Ce qui est bien (à ne pas casser)
1. JSON-LD `Restaurant` complet et conforme aux données client, un `<footer>` unique, axe à 0 sur 10 cas.
2. `/about/` sobre et fidèle au dossier : plus de superlatifs, aucun fait inventé.
3. Accueil-index et barre de chapitres de la carte, formulaire honnête, perf excellente (LCP < 0,8 s, CLS < 0,01).

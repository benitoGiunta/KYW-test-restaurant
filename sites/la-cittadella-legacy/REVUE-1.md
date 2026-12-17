# Revue legacy · La Cittadella Pizzeria · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une carte de pizzeria imprimée mise en ligne, crème, brun et rouge, titres Yeseva à gros corps, listes de prix à filets, une seule photo de plat, avec les actions Commander et Réserver partout.

Base de la revue : build OK (8 pages, dist 16:14, `src/` et `public/` non plus récents), captures et audit de `QA-revue1.md` (16:21, postérieures au dist) réutilisés. Mesures propres de cette passe : serveur 127.0.0.1:4871 (PID 30757, tué), axe-core de `node_modules` sur 8 pages x 1440 et 390 px après défilement, console et requêtes, débordement, cibles, titres, `<footer>`, CLS et LCP sous CPU x4 + 4G (CDP, 2 passes), reduced-motion, test d'envoi du formulaire, 87 plats confrontés à `donnees.json` par script.

Scores /10
- Design 6 : hiérarchie typographique propre, rythme régulier et aucun débordement (scrollWidth = fenêtre sur 16 cas) ; mais photo du héros posée avec son fond blanc sur le crème (`home/d-01-hero.png`) et pages intérieures très nues.
- Usabilité 6 : navigation claire, menu mobile et ancres de la carte fonctionnels, 0 lien interne mort ; mais formulaire de contact qui n'envoie rien (`FORM note : Rien n'a été envoyé`) et zones de livraison sans correspondance avec une adresse.
- Créativité 4 : structure standard (héros, 5 lignes de carte, histoire, tableau de zones, bandeau promo, horaires), une seule vraie photo ; la bande brune du code ECO-10 est le seul moment fort.
- Contenu 6 : faits (nom, adresse, téléphone, horaires, zones, 87 plats et prix) exacts, 0 écart de prix ; deux inventions de procédure et plusieurs fautes de français (F1, F2).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe (8 pages x 2 largeurs, `incomplete` vide), 1 seul `<footer>`, 1 seul h1 par page, LCP mobile 0,6 à 0,8 s ; CLS de la carte à 0,066 et JSON-LD sans horaires.

## Findings

### F1 (majeurs)
- **F1-1 · Formulaire de contact qui n'envoie rien** · `src/pages/contact.astro:35-42`, `src/scripts/page.ts:93`. Preuve : après saisie valide et clic sur « Envoyer le message », la note affiche « Rien n'a été envoyé : ce formulaire n'est pas encore relié. » ; `data-endpoint=""`. Le chapeau de la page promet « appelez ou écrivez » alors que le dossier n'a aucun e-mail (`email: null`) et que le site d'origine n'a aucun formulaire (grep « formulaire » : 0). C'est un cul-de-sac sur une page de contact et un champ d'invention (canal d'écriture inexistant). Correction : supprimer la section « Nous écrire » et le verbe « écrivez » (chapeau : « Une question, une commande à préparer : appelez-nous ou passez par Facebook »), ou la remplacer par le lien Facebook déjà présent.
- **F1-2 · T-invente : procédure de livraison** · `src/pages/livraison.astro:23`. Texte : « Sélectionnez « Livraison » à la fin de votre commande en ligne. » Le seul « Sélectionnez » du site d'origine est dans la page de réservation (« Sélectionnez simplement la taille de votre groupe et la date »). Rien ne dit que le module de commande propose ce choix. Le titre « Frais de livraison » qui l'introduit ne contient d'ailleurs aucun frais (ils sont dans le tableau plus bas). Correction : remplacer le chapeau par un fait du dossier (« Première zone gratuite dès 14 € de commande ; deuxième zone 3 € dès 22 € ; troisième zone 5 € dès 40 €. ») ou le supprimer.

### F2 (mineurs)
- **F2-1 · Faute de grammaire** · `src/pages/livraison.astro` (chapeau h1) : « Venez les chercher au Avenue des Combattants 2 ». Correction : « à l'avenue des Combattants 2 » ou « au 2, avenue des Combattants ».
- **F2-2 · « savoir les premiers »** · `src/pages/offres-speciales.astro:39`. Correction : « Suivez-nous sur Facebook pour être les premiers à savoir quand une nouvelle promotion arrive. » (la source parle de « médias sociaux » en général, Facebook est le seul compte du dossier : acceptable).
- **F2-3 · Horaires affichés comme certains** · `src/data/site.ts:30` reconnaît que « trois sources divergent (à confirmer) », le dossier donne 10:30-14:15 / 17:00-22:45 (site) contre 11:30-14:15 / 17:30-22:45 et 11:30-14:30 / 17:30-23:00. Les trois tableaux d'horaires (accueil, contact, réserver) n'ont aucune mention. Les valeurs affichées sont bien celles de `donnees.json` : pas de `T-faux`. Correction : une ligne sous le tableau « Horaires relevés sur le site d'origine, à confirmer avec la pizzeria » (comme sur `livraison`).
- **F2-4 · CLS mobile de la carte = 0,066 (> 0,05)** · reproduit en 2 passes CPU x4 + 4G sur `la-carte/` ; `layout-shift` avec `sources` : 0,065 sur `DIV.container, A.btn--ghost, DIV.nav__actions, SPAN.menu__price` (bascule de police Google Fonts `display=swap`, Yeseva/Archivo Narrow). Accueil 0,038 (héros `hero__media`, OK mais à surveiller), contact 0. Correction : `size-adjust` / métriques de repli pour les trois familles ou précharger les deux fichiers critiques, puis remesurer sous throttle.
- **F2-5 · JSON-LD `Restaurant` incomplet** · `dist/.../index.html` : nom, téléphone, adresse, `servesCuisine` seulement. Le prompt § C exige adresse et horaires structurés : ajouter `openingHoursSpecification` (7 jours, mercredi absent, samedi soir seul), `geo` (50.468138, 4.85688), `sameAs` (Facebook), `url`.
- **F2-6 · Héros : photo à fond blanc posée sur le crème** · `home/d-01-hero.png`, `m-01-hero.png`. Le rectangle blanc de la photo (assiette sur fond de studio) se détache du fond `#f3ebdc` : l'image est la seule vraie photo de plat (qualité 4 dans `photos/index.json`), elle fait pourtant l'effet d'un autocollant. Correction : cadre ou fond blanc assumé (marge, filet), ou `mix-blend-mode: multiply` sur le conteneur pour fondre le blanc dans le papier.
- **F2-7 · Tableau des zones sans repère** · accueil et `livraison/` : « Première zone / Deuxième zone / Troisième zone » sans rien qui permette de savoir dans laquelle on se trouve ; la page `livraison` précise « zones exactes à confirmer » mais pas l'accueil. Correction : reprendre la mention « zones exactes à confirmer avec la pizzeria » sous le tableau de l'accueil, ne pas inventer de correspondance quartier/zone.

### F3 (finition)
- **F3-1 · Orthographe et typographie de la carte** (copiées du client, à normaliser dans `src/data/carte.json`) : « fraiche » x11 (« fraîche »), apostrophes droites x5 (« Huile d'olive », « Pain à l'ail » : U+2019), casse « Sauce Tomate » x16 contre « Sauce tomate » ailleurs, « Mozza » (Caprese des salades). Prix et noms : 87 sur 87 conformes à `donnees.json`, `Client` du dossier renommé « Ta pizza » (juste, l'entrée du dossier est un artefact).
- **F3-2 · Note de travail visible** · `index.astro:~66` : « Texte du site d'origine, le pizzaïolo n'y est pas nommé. » s'adresse au client, pas au visiteur. À garder seulement si la mention « Maquette » ne suffit pas ; sinon la retirer (la légende « Photo d'illustration : à remplacer… » suffit et est marquée).
- **F3-3 · Filler repris du client** : « Un goût unique grâce à un savoir-faire unique » (deux « unique »). Source fidèle, mais à faire corriger au lecteur final ; alternative : ne garder que « produits frais d'origine italienne ».
- **F3-4 · Chapeau de la carte** : « de 5 € le dessert à 12 € la lasagne » ignore les boissons à 2 € et les pizzas à 8 € ; reformuler « de 2 € (boissons) à 12 € ».
- **F3-5 · Photo d'histoire** : des mains de femme pétrissant une pâte à pain (Wikimedia, CC BY 2.0, créditée en pied) illustrent la citation à la première personne du pizzaïolo. Marquée « photo d'illustration », donc admis ; préférer une pâte à pizza ou un plan sans visage si une autre libre existe.
- **F3-6 · Cibles tactiles < 24 px** : puces de rubrique de l'accueil à 390 px (Pizzas 64x23, Pâtes 56x23, Salades 77x23, Desserts 88x23, Classiques 223x23), logo-lien d'en-tête 141x22 sur toutes les pages à 390 px, lien de crédit « Shixart1985 » 59x17 (toutes largeurs). Correction : `min-height: 24px` (padding vertical) sur ces liens.
- **F3-7 · Méta** : `og:image` en `.webp` (non lu par plusieurs réseaux) ; sitemap listant 7 pages d'un site `noindex` (faux positif connu du QA, sans effet).
- **F3-8 · Contraste du pied KYW sur 404** : le QA relève `kyw-footer__note` `#6b787d` sur `#fbfaf8` à 4,36 : 1 ; mon axe complet sur `404.html` (1440 et 390 px, après repos) ne le reproduit pas. Composant du paquet `packages/kyw-footer` : ne pas repeindre ici, le signaler au paquet si confirmé.

### Faux positifs du QA, à ne pas corriger
- « Focus non visible » sur les puces Pizzas et Pâtes : l'anneau est porté par le `li` (`page.css:85-86`, `:has(a:focus-visible)`), visible au clavier.
- « Survol sans changement » (1 à 2 par page) et « couleur seule » : non retenus (ni axe ni inspection ne les confirment). `skipLinkFirst: false` : le lien « Aller au contenu » est bien le premier arrêt (`keyboard.stops[0]`).
- « 404 » de la planche : réponse brute de `serve.mjs` ; la vraie `404.html` est correcte (lang, title, h1, noindex, pied, liens).
- Audit : polices ttf/otf (4 fichiers) et « fonts 376 KB » = CSS Google Fonts, autorisé pour la variante legacy.

## Vérifié sans écart
Nom, adresse, téléphone (+32 81 51 27 04), horaires = `donnees.json` ; zones 14/22/40 € et frais 0/3/5 € ; code ECO-10 ; 51 recettes de pizza (14 + 10 + 27) ; liens externes = URL du dossier (`/menu`, `/reservations-de-tables`, `/commandez-en-avance`, Facebook) ; 8 liens internes et 5 ancres de carte : 200 ; mention « Maquette KYW, certaines données sont illustratives », logo KYW (un seul) et `noindex` sur les 8 pages ; `lang="fr"` ; vouvoiement ; 0 tiret cadratin ; reduced-motion : 0 texte à opacité 0 ; 0 débordement de 390 à 1440 px sur les 8 pages ; `<title>` et description uniques par page.

## Ce qui est bien (à ne pas casser à la révision)
1. Données de la carte intégrales et exactes (87 lignes, `des` correctement posé) et honnêteté des marquages (« illustrative », « à confirmer » pour les quartiers, crédits des photos).
2. Accessibilité : axe à 0 sur 16 cas, un h1 par page, `Aller au contenu` en premier arrêt, focus visible, menu mobile fonctionnel, tableaux d'horaires à en-têtes, jour courant signalé.
3. Légèreté : 631 Ko pour la page la plus lourde, LCP mobile 0,6 à 0,8 s sous CPU x4 + 4G, aucune animation parasite.

Décompte : F0 0 · F1 2 · F2 7 · F3 8.

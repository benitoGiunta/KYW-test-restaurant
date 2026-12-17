# Revue legacy · Le Méchoui · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une carte typographique noir sur blanc (Epilogue, un seul accent vert d'eau), dont le héros est un « comptoir » de prix « dès X € » par catégorie, avec onglets de carte, avis Takeaway et coordonnées, sans aucune image de plat.

Preuves : build OK (journal QA exit 0) ; QA-revue1 (dist 20:58, captures 21:00, réutilisées, accueil + avis + 404 brute) complété par un script maison (axe-core de node_modules, 5 pages dont `404.html` réelle × 1440 et 390 px, après défilement, journal `.logs/mechoui-r1-mesure.log`) et 3 captures ciblées (contact desktop/mobile, mentions, 404.html). Serveur propre sur 4821, tué (PID 25902).

Scores /10
- Design 6 : typographie nette et hiérarchie claire (d-01-hero), mais composition très sobre et interchangeable (modern-minimal), héros sans image, une seule photo de remplacement.
- Usabilité 7,5 : onglets fonctionnels (7 onglets : 14/6/7/8/5/11/8 lignes), ancre `#cat-boissons` ouvre le bon panneau, lien d'évitement premier au Tab, focus visible (2 px), menu mobile à 3 liens de 52 px.
- Créativité 4 : le « comptoir » de prix du héros est la seule idée propre au site ; le reste est un gabarit.
- Contenu 6,5 : 59 plats et prix conformes au dossier (0 écart de prix, 0 plat manquant), avis recopiés fidèlement ; mais répétitions (voir F2-4, F3) et rien sur le restaurant lui-même (inconnu au dossier, correctement marqué).
- Technique 8 : 0 erreur console, 0 requête en échec, 15 liens internes 0 mort, 0 débordement (scrollWidth = fenêtre sur 10 cas), LCP mobile 696 ms, photo 258 Ko ; reste un doublon de landmark et l'absence de données structurées.

## Findings

F0 : aucun. F1 : aucun.

**F2-1 · `landmark-no-duplicate-contentinfo` (axe, moderate) sur les 5 pages, 1440 et 390 px**
`src/components/Pied.astro:4` pose un `<footer class="pied">` de premier niveau, et `@kyw/footer` en ajoute un second (`footer` = 2 sur chaque page, mesuré). Absent du QA (axe lancé sans cette règle remontée). Correction : remplacer le `<footer>` du site par un `<div class="pied">` (garder `nav` et `address`) ; ne pas toucher à `packages/kyw-footer`. Revérifier qu'aucun `region` n'apparaît.

**F2-2 · Aucune donnée structurée JSON-LD** (0 `ld+json` sur les 5 pages ; prompt § C : `Restaurant` avec adresse)
`src/layouts/Base.astro` : ajouter sur l'accueil un `Restaurant` (name, url, telephone `+32494488389`, address Avenue des Combattants 17-18, 5000 Namur, geo 50.4684191 / 4.8557664, servesCuisine « Marocaine »). Pas d'`openingHours` (inconnu au dossier : ne rien inventer).

**F2-3 · Pas de balises Open Graph ni `twitter:card`** (audit : `missing og:title / og:description / og:image / twitter:card` sur chaque page)
`Base.astro` : ajouter `og:title`, `og:description`, `og:type`, `og:locale` (fr_BE), `og:url` (= canonical), `twitter:card`. `og:image` seulement s'il existe une image propre (la photo de remplacement n'est pas le restaurant : ne pas la publier comme visuel de partage).

**F2-4 · Section « Marocain, 100 % halal, grillades. » redondante, et seule photo hors sujet** (`src/pages/index.astro:46-59`, capture d-05-scroll)
Le titre répète le `lead` du héros (« Cuisine marocaine, 100 % halal… ») et sa phrase « Commande et livraison passent par Takeaway.com. » répète `index.astro:40` et `mentions-legales.astro:13`. La photo (`tajines.webp`) montre des poteries empilées sur un étal (fichier « Sidi Bousaid », tunisien) : ni un plat, ni le restaurant, pour un restaurant marocain ; elle est bien marquée (`placeholder`, légende « à remplacer », crédit CC BY-SA), donc pas une invention, mais elle occupe toute la section. Correction : supprimer la redondance (une seule mention de Takeaway.com, hors carte), et soit chercher une photo libre de couscous ou de tajine servi, soit réduire la photo en bandeau légendé sans second titre répétant le héros.

**F2-5 · Cibles de clic < 24 px de haut** (WCAG 2.5.8, mesure `getBoundingClientRect`)
Crédit photo « Emna Mizouni » 92×14 px dans le pied, sur toutes les pages et aux deux largeurs (QA : identique) ; au bureau aussi : téléphone du pied 127×17, « Itinéraire » 93×21, « Lire les avis sur le site d'origine » 251×17, « le-mechoui.be » 117×17 (mentions). Correction : `min-height: 24px; display: inline-block; padding-block` sur `.pied a`, `.lien`, `.faits a` (le lien `tel:` de la page contact fait déjà 21 px : aussi).

**F3-1 · Contact : lead redondant** (`src/pages/contact.astro:11`) : « Avenue des Combattants, à Namur. » est répété juste au-dessus de la ligne Adresse. Remplacer par une phrase utile et vraie (ex. commande en ligne ou téléphone) ou supprimer.

**F3-2 · Bloc de note d'avis alourdi** (`src/data/site.ts`, `notes.source`) : « 752 avis, Takeaway.com, avis de clients ayant commandé. » enchaîne trois fois la source (accueil et avis, capture d-05-scroll). Écrire « 752 avis de clients Takeaway.com ayant commandé ».

**F3-3 · Typographie des citations** (`site.ts`, 2e avis) : « l'entrecôte , bravo chef . » garde les espaces fautives du client. Choix « mot pour mot » assumé par le lead de la page Avis ; acceptable, à signaler au client plutôt qu'à corriger sans accord.

**F3-4 · Vigilance contenu** : tous les boutons « Commander en ligne » pointent vers `https://www.le-mechoui.be` (vraie URL du dossier), dont le dossier dit qu'il affiche « Fermé » 7 jours sur 7 avec un bouton inactif sans plat ; l'information vient du client, aucun correctif possible côté maquette, à garder dans la liste « à confirmer ». CLS mobile de l'accueil à 0,048 (seuil 0,05) : marge faible, à ne pas dégrader.

Non retenu (vérifié) : `color-contrast` 4,36:1 sur `.kyw-footer__note` de la 404 du QA (composant partagé du paquet, non reproduit par axe après défilement sur les 10 cas : 0 violation de contraste) ; « 404 sans h1 / sitemap / robots » (faux positifs connus ; `404.html` réelle : lang, title, h1, noindex, mention OK).

## Vérifications faites sans écart
- Faits : nom, adresse 17-18, téléphone +32 494 48 83 89, coordonnées GPS, BCE 0437515431 / RESTORIENT, 5 avis (auteur, date, texte), 752 avis / 5 sur 5 : conformes à `donnees.json`. Horaires et responsable de publication marqués « à confirmer » (`.fill`), e-mail absent, aucun avis Google ni réseau inventé.
- Carte : 59 plats sur 59, catégories et prix identiques ; seuls écarts de forme (« Fanta citron 33 cl » pour « FANTA LEMON Lemonade SLEEKCAN 330ML », « mechoui » → « méchoui »), descriptions de boissons retirées : acceptable.
- Chaque page : `lang="fr"`, 1 seul `h1`, `<title>` et description uniques, `noindex`, mention « Maquette KYW, certaines données sont illustratives. », logo KYW (720×144), canonical cohérent, 0 tiret cadratin, reduced-motion : 0 texte à l'opacité 0.

## Ce qui est bien (à ne pas casser à la révision)
1. Le « comptoir » de prix du héros (d-01-hero) : prix « dès » justes par catégorie, lien vers l'onglet correspondant, lisible et propre au restaurant.
2. Onglets de carte accessibles (rôles tab/tabpanel, flèches, Home/End, ancre) et mobile pensé (puces sur 3 lignes, lignes de carte lisibles à 390 px, menu popover à 52 px).
3. Honnêteté des données : champs inconnus visiblement marqués « à confirmer », photo de remplacement légendée et créditée, aucune invention.

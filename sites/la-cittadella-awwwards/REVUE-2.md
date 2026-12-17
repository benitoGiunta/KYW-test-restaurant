# Revue awwwards · La Cittadella Pizzeria · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : inchangée depuis la passe 1, la livraison par zones devient un système d'anneaux orange et crème autour d'un « four » central (hero, section des zones, 404 « Hors zone. »), sur fond vert forêt, avec une carte en grandes lignes typographiques sur fond crème.

Scores /10
- Design : 8. L'en-tête est maintenant opaque (`rgb(12, 34, 23)` mesuré sur 5 pages x 2 largeurs, plus de titre lisible dessous), la boîte de la page Histoire n'est plus agrandie jusqu'au flou (`histoire-1440.png`) ; reste la photo de pizza du hero molle (F2-1) et deux photos seulement.
- Usabilité : 8,5. 0 cible tactile < 24 px sur accueil, carte, histoire, réservation x 1440 et 390 (script ciblé) ; « Ouvrir le plan » mesuré 106 x 45 et 101 x 44 ; appel et « Réserver ou commander » à chaque écran ; scrollWidth = fenêtre partout.
- Créativité : 8. Le motif des anneaux relie toujours hero, zones, tarifs et 404 (`real404-1440.png`) ; le logo d'en-tête ne réagit toujours pas au survol (F3-7, refusé en révision).
- Contenu : 8,5. Plus de numéro hors dossier, plus de phrase qui parle de la recherche, horaires annoncés « à confirmer », hero exact sur le samedi ; faits confrontés à `donnees.json` et au dossier sans écart.
- Technique : 8,5. Build `dist` (16:32) postérieur à tout `src/` ; 0 erreur console, 0 requête en échec, axe 0 violation sur 8 cas (accueil, carte, histoire, réservation x 1440 et 390, après 3,2 s de repos), CLS 0, LCP mobile 1 100 ms (QA-revue2), 31 liens dont 26 internes, 0 mort.

Méthode : `QA-revue2.md` et ses 2 planches (accueil, carte) réutilisés ; dist postérieur au dernier fichier de `src/`. La QA n'a capturé ni histoire ni réservation, et sa « 404 » est la réponse brute de `serve.mjs` (déjà écartée en passe 1) : j'ai servi `dist/` depuis un script ciblé (serveur dans le script même, fermé en fin de script, aucun PID résiduel) et mesuré 5 pages x 2 largeurs (axe-core, console, requêtes, débordement, cibles, en-tête, images, liens), capturé histoire et réservation par défilement (planches `pl-d` et `pl-m`) et la vraie `404.html`. Mouvement réduit : 0 texte à opacité < 0,9 sur accueil, histoire, réservation ; après défilement normal aussi.

## Vérification des corrections annoncées (REVISION-1.md)

| id | annoncé | constat passe 2 | preuve |
|---|---|---|---|
| F1-1 | corrigé | OK | `0487` / `487 38` : 0 fichier dans `dist` ; seul `tel:+3281512704` ; bouton « 081 51 27 04 » (`reservation-1440.png`) |
| F1-2 | corrigé | OK | grep des 5 formules « dit le site », « écrit lui-même », « cité par le site », « Le site de la maison cite », « d'avoir ouvert » : 0 ; remplacées par « Nous livrons à Jambes, Saint-Marc… » et « Les produits frais sont d'origine italienne » ; histoire cohérente avec le dossier (10 ans, 03/09/2020, quartiers des pages SEO) |
| F2-1 | corrigé | OK | hero : « midi et soir, soir seulement le samedi, fermé le mercredi » (`d-01-hero.png`, `m-01-hero.png`) |
| F2-2 | corrigé | OK | JSON-LD `description` : « autour de l'avenue des Combattants » ; « Citadelle » absent des descriptions |
| F2-3 | corrigé | OK | « Horaires (à confirmer) » en pied (accueil, carte, histoire) et « Horaires à confirmer auprès de la maison. » sur réservation ; version /contact conservée |
| F2-4 | partiel | confirmé partiel, voir F2-1 et F2-2 ci-dessous | boîte limitée à 416 px (desktop), 518 px natifs ; hero pizza toujours molle |
| F2-5 | corrigé | OK | en-tête opaque mesuré ; `m-02-scroll.png` : plus aucun titre sous la barre |
| F2-6 | corrigé | OK | U+00A0 : accueil 59, carte 130, histoire 44, réservation 48, 404 5 ; 404 : « anneau : » sans coupure (`real404-1440.png`), « 10 % », « 12 € » insécables ; 0 tiret cadratin ni demi-cadratin |
| F2-7 | corrigé | OK | « À table » : 1 sur accueil, carte, histoire ; 0 sur réservation et 404 ; ECO-10 : 1 sur accueil, 1 sur réservation. Les 5 « phrases répétées » de l'audit sont les 5 lignes de jours à mêmes horaires du tableau, pas une répétition de bloc |
| F3-1, F3-2 | corrigés | OK | « jusque-là » (404), « avant d'ouvrir à Namur » (histoire) |
| F3-3 | corrigé | OK | 106 x 45 (1440), 101 x 44 (390) |
| F3-5 | corrigé | OK | « Visuel du site de la maison » sous la photo (histoire, accueil) et en pied |
| F3-4, F3-6, F3-7 | refusés | refus acceptés pour F3-4 (libellés client) et F3-6 (sans effet) ; F3-7 maintenu, voir F3-1 | — |

Critères de publication : build OK, 0 erreur console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention « Maquette KYW, certaines données sont illustratives », logo KYW (`kyw-footer__logo`) et `noindex, nofollow` sur les 5 pages, `lang="fr"`, un seul `h1` par page. Aucun F0, aucun F1.

## Findings

### F2 mineur

**F2-1 · Photo de pizza du hero molle (reste de F2-4)** — `src/pages/index.astro:25` : `sizes="(min-width: 64rem) 30vw, 70vw"` décrit une image large de 30 % de l'écran, alors que la photo (source 1600 x 700) est rognée en cercle (`object-fit: cover`, `site.css:47`) et s'affiche donc à 1043 x 457 px. Le navigateur choisit le candidat 480 w (432 x 189) et l'étire d'un facteur 2,4 dans le disque de 457 px (mesuré : `nw` 432, `nh` 189, affichée 457 x 457). Preuve : `hero-crop.png` (blocs JPEG visibles sur les garnitures), `d-01-hero.png`. Correction : `sizes="(min-width: 64rem) 75vw, 160vw"` (ou widths jusqu'à 1600 et `sizes` calé sur la largeur réelle d'`img`), puis contrôle `nh` ≥ 457 à 1440 px.

**F2-2 · Deux photos seulement, toujours** — accueil et histoire montrent la même boîte de pizza (`02-boite-recadree`) et la pizza du hero ; la page Histoire a deux grands vides (~200 px sous « Voir la carte », ~400 px au-dessus de l'adresse, `histoire-1440.png`, `pl-d.png`). `data/restaurants/la-cittadella/photos/` contient d'autres visuels de la maison (`03-boite-promo-10pct.jpg`, `05-visuel-livraison-gratuite.jpg`, 1160 x 880) non utilisés. Correction : en placer un, marqué « Visuel du site de la maison », dans le bloc vide de l'histoire, ou réduire les marges verticales de la page à 96 px.

### F3 finition

- **F3-1** Le survol du logo d'en-tête ne change toujours rien (refus de la révision 1) ; un soulignement ou une rotation de l'anneau suffit.
- **F3-2** Tutoiement résiduel : « Crée ta pizza » (carte et accueil, libellé repris du client) contre « Composez la vôtre » (accueil) ; harmoniser en « Créez votre pizza » ou valider avec la maison.
- **F3-3** La liste des quartiers livrés vient des titres de pages SEO de l'ancien site (dossier, ligne 4), pas d'une liste officielle de zones ; hypothèse acceptable pour une maquette, à valider avec la maison.
- **F3-4** Libellés client « Arabiata », « Talédgéo », « Tomate J-C », « Fruit de Mer » (passe 1, refus accepté) : à signaler au client avec la livraison.

### Faux positifs écartés
QA `skipLinkFirst: false` (déjà écarté passe 1) ; « 404 » de la planche (réponse brute de `serve.mjs`, vraie `404.html` : `lang="fr"`, `noindex, nofollow`, `h1` « Hors zone. », 0 débordement) et son `color-contrast` (absent de la vraie page, mesuré 0 sur les 5 pages réelles) ; WARN audit « pas de `robots.txt` / `sitemap` » (`sitemap-index.xml` présent, `noindex` conforme) ; vides des captures pleine page (sections en reveal, tout est visible après défilement : 0 élément < 0,9 d'opacité).

## Ce qui est bien (à ne pas casser)
1. Le système d'anneaux (hero, zones, 404) et la palette vert forêt / orange / crème, tenus sur toutes les pages, avec un en-tête opaque lisible.
2. Carte lisible et exacte (87 lignes de la passe 1 non modifiées), rail de rubriques mobile, appel et réservation toujours à portée.
3. Texte désormais tourné vers le client, vouvoiement, espaces insécables, mention d'horaires à confirmer ; 0 débordement, 0 violation axe, 0 lien mort.

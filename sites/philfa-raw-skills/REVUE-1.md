# Revue raw-skills · PhilFa · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la façade devient le site, avec des plaques olive posées de biais et le sceau de couverts du logo qui marque les classiques.

## Scores /10
- Design : 7. Palette et plaques cohérentes, liste d'affiche lisible sans photo de plat (`home-1440-full`) ; le plan d'accès est nettement plus faible que le reste.
- Usabilité : 6. Carte claire avec index, mais « Réserver » sort de l'écran à 320 et 360 px et le bon cadeau a disparu.
- Créativité : 7. Sceau, frise de plaques et plaque de titre partagée entre les pages viennent bien du lieu.
- Contenu : 6. 24 plats et prix exacts ; la même phrase de positionnement ouvre trois pages et plusieurs textes se répètent.
- Technique : 8. 0 erreur console, 0 violation axe sur les 5 pages du site à 1440, 768, 390 et 320 px, 0 débordement de page, CLS 0 et LCP mobile 1,3 s (QA).

## Vérifié sans écart
- Build OK et 0 FAIL à l'audit (`QA-revue1.md`).
- 24 noms et prix de `/carte/` confrontés à `donnees.json` par script : 0 écart. Menu du moment, adresse, téléphone, horaires et équipe conformes.
- Mention, logo KYW et `noindex` sur les 5 pages ; `404.html` du site avec h1, titre et `lang` ; JSON-LD avec adresse et horaires ; lien d'évitement premier au Tab.
- La violation `color-contrast` du QA vient de la 404 racine servie par `serve.mjs`, pas de la 404 du site : ce n'est pas un finding.

## Findings

### F1 (majeurs)

**F1-1 · « Réserver » masqué dans l'en-tête mobile.** `src/styles/site.css:254` (et `:328`).
Preuve : lien « Réserver » mesuré de 298 à 376 px pour des fenêtres de 320, 360 et 375 px ; la barre fait 279 px pour 210 px visibles à 320. `fold-360` montre « Réserv » coupé et fondu, `fold-320` ne montre qu'un « R » effacé.
Correction : les quatre liens entiers à 320, 360 et 375 px (écarts et logo réduits, ou « Réserver » fixé hors de la zone défilante). Contrôler `right <= innerWidth` sur chaque lien.

**F1-2 · Bon cadeau disparu.** Pied (`src/layouts/Base.astro`), `src/pages/infos.astro`.
Preuve : le site actuel a un bouton « Bon cadeau » (`site-actuel/infos.json`, `https://philfa.reservation.barestho.com/shopping/` ; dossier : « Bon cadeau via Barestho ») ; aucun lien `/shopping/` parmi les liens des 5 pages.
Correction : lien « Offrir un bon cadeau » vers cette URL, sur la page infos et dans le pied.

**F1-3 · Plan d'accès avec des rues inventées et deux repères.** `src/pages/infos.astro:37-46`.
Preuve : `plan.png` et `infos-390-full` montrent deux rues transversales sans nom qui ne viennent d'aucune donnée (`:41-42`), un sceau flottant hors de la rue et un point jaune sur la rue (on ne sait pas lequel est PhilFa) ; « schématique » n'apparaît que dans le `<title>` du SVG ; la vignette de façade masque une des rues.
Correction : retirer les transversales (ou tracer la vraie géométrie autour de 50.4626, 4.8669), un seul repère (le sceau posé sur la rue), mention visible « Plan schématique ».

**F1-4 · La même phrase de positionnement ouvre trois pages.** `src/pages/index.astro:29`, `carte.astro:14`, `maison.astro:18`.
Preuve : « Brasserie de centre-ville, cadre feutré et terrasse, plats classiques revisités et épices du monde. » mot pour mot sur les trois pages (`mf.png`, `home-1440-full`) ; elle se lit comme une note de fiche (`site.ts:55`).
Correction : un chapeau propre à chaque page, tiré du dossier (accueil : les classiques et le gibier de saison ; carte : menu du moment et légende du sceau ; maison : Fabian Rammeloo et Philippe Legrand, rénovation de 2020).

**F1-5 · Liens de presse : un non vérifié, les deux mal placés.** `src/pages/maison.astro:60`.
Preuve : `donnees.json` note pour L'Avenir « PhilFa cité avec 12/20 selon la recherche, à confirmer » ; la réserve est retirée et le lien est présenté comme une parution sur PhilFa. Les deux liens sont placés sous « Une cave vitrée le long du comptoir » (`maison-1440-full`), sans rapport avec le bar.
Correction : retirer L'Avenir tant que l'article n'est pas vérifié ; placer le lien Gault&Millau sous la frise (plaque 2025).

### F2 (mineurs)

**F2-1 · Transition de page : bloc olive vide.** `src/styles/site.css:265-267`.
Preuve : `tr1-1` à `tr1-3` (environ 240 à 430 ms après le clic, accueil vers carte) montrent un grand rectangle olive sans texte, qui couvre à `tr1-3` le chapeau de la carte ; même effet vers infos (`tr2-1` à `tr2-3`), où il cache le surtitre « Horaires ».
Correction : faire entrer le nouveau texte plus tôt (délai d'environ 120 ms au lieu de 300) et raccourcir le groupe (environ 380 ms).

**F2-2 · Textes de remplissage et redites.** `src/data/site.ts:72-73`, `index.astro:69`, `maison.astro:24` et `:59`.
Preuve (`maison-1440-full`, `home-1440-full`) : surtitre « 2013 · 2020 · 2025 » juste au-dessus des mêmes années ; corps des plaques qui répète leur titre (« Gault&Millau 12/20 » puis « Le guide Gault&Millau note la maison 12 sur 20 ») ; « Le comptoir, les spiritueux et la cave vitrée. » sous « Une cave vitrée le long du comptoir » ; « Plats selon les saisons · Épices du monde · Originalité », liste de mots-clés.
Correction : surtitre de frise en mots (« Repères ») ; corps des plaques supprimés ou porteurs d'un fait nouveau ; paragraphe du bar réécrit (rhums et gins visibles sur les photos 10 et 11) ; retirer la ligne de mots-clés.

**F2-3 · Le sceau « classique » ne suit pas sa définition.** Liste des signatures (`src/data/site.ts`), `index.astro:28`.
Preuve : « Filet de biche », gibier de saison, est donné parmi « les classiques de la maison » ; « Croquettes au fromage », citées dans `specialites` avec les crevettes, n'ont pas le sceau (`carte` m-03).
Correction : sceau sur les croquettes au fromage ; légende « les spécialités de la maison, gibier en saison ».

### F3 (finitions)

**F3-1 · Survol sur des lignes non cliquables.** Liste d'affiche de l'accueil : aucun lien dans les `li` (0 lien, `cursor: default`), mais le sceau tamponne et le nom glisse. Faire de chaque ligne un lien vers son plat sur `/carte/`, ou retirer le glissement.

**F3-2 · Horaires du pied coupés au milieu d'une plage.** « 18 h 15 – / 21 h » à la ligne (`home-390-full`, `d.png`). Rendre chaque plage insécable.

**F3-3 · Fin de l'accueil sans réservation.** Le dernier bandeau dit « Avant de réserver, lisez la carte. » avec « Voir la carte » (`index.astro:75`). Ajouter « Réserver une table » à côté.

**F3-4 · Photo d'ouverture de la maison coupée au bord droit à 390 px.** `maison-390-fold` : marge de 20 px à gauche, aucune à droite, contrairement aux autres pages. Aligner sur les marges au mobile.

## Ce qui est bien
1. La liste d'affiche à sceaux : une carte d'appel forte sans inventer de photo de plat.
2. Le premier écran mobile à 390 px : photo de la salle, nom, adresse, « Réserver une table » et 12/20 visibles.
3. La page infos : horaires en une phrase, téléphone en grand, lien d'itinéraire.

## Limites de cette revue
Liens externes non testés ; transition jugée sur 7 instantanés par trajet en Chromium headless ; LCP, CLS et FPS repris du QA sans nouvelle mesure. Captures ciblées dans le scratchpad de session (`philfa-r1/`), non commitées.

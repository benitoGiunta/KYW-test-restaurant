# Revue raw-skills · Bord’O · passe 1

Verdict : BLOQUANT (une affirmation non prouvée et non marquée ; corrections courtes, puis 5 F1)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : l'assiette à double filet bordeaux de la maison devient le cadre de tout le site (disques, lettrage circulaire, vagues « berge »).

## Scores /10
- Design : 7. Palette, typographie et marli cohérents (planches home et maison) ; lettrage en anneau cassé sur mobile et logo illisible.
- Usabilité : 5. Filtres de la carte qui affichent une famille vide ; défilement latéral sur Venir et la 404.
- Créativité : 7. Le motif vient d'un objet réel du restaurant (photo 13).
- Contenu : 7. 228 lignes de carte et de boissons conformes (noms présents, seuls des écarts de format) ; quelques ajouts non prouvés.
- Technique : 7. Build OK, 0 erreur console, 0 violation axe (5 pages x 3 largeurs), 0 lien interne mort, LCP mobile 856 à 1024 ms, CLS 0.

## Findings

### F0
- **F0-1 · T-invente** · `src/pages/index.astro:27-28`, `maison.astro:20` et `:47`. Affirmations absentes du dossier, de `site-actuel/` et non marquées :
  - « Le service du moment / Ce qui passe le plus souvent sur le double filet » : popularité inventée (la liste reprend `specialites`, aucune donnée de vente).
  - « de chaque table la rivière, les berges boisées et le château de Dave » : le site client dit « une vue magnifique sur la Meuse et sur le château de Dave », sans « de chaque table ».
  - « amarrer au pied de la terrasse » : le dossier dit seulement « ponton privé ».
  - Attendu : « Les spécialités de la maison » ; retirer « de chaque table » et « au pied de la terrasse ».

### F1
- **F1-1 · débordement horizontal** sur `/infos/` et `404.html`. Émulation mobile avec défilement : infos `scrollWidth` 406 à 360 px et 443 à 390 px (y = 2250) ; 404 405, 442 et 812 px à 360, 390 et 768 px (dès le haut). Fautif : `svg.lettrage` / `textPath` des marli (`.acces__plan` et disque 404, `components/Lettrage.astro`, `global.css:65`, `overflow: visible`). Le QA ne le voit pas (infos non capturée). Attendu : contenir le svg (`overflow: clip` ou `contain: paint` sur `.marli`, avec marge), puis remesurer en `isMobile`.
- **F1-2 · filtres de la carte cassés** · `src/pages/carte.astro:45-65, 128-130`. Un clic sur « Poisson » laisse « Pour l'apéro · 7 plats » ouvert et **vide** (0 plat visible), la famille Mer reste fermée (capture à 390 px). « Végétarien » montre 1 plat ; les familles à 0 résultat restent et les compteurs ne changent pas. Attendu : au filtrage, ouvrir les familles qui ont des résultats, masquer les autres, recalculer ou masquer les compteurs.
- **F1-3 · filtre « Poisson » trompeur**. Il ne retient que 3 plats (Bouillabaisse, Duo de Solettes, Le Bord’O) : Saumon rôti, Thon mi-cuit, Saint-Jacques grenobloise, tataki de thon sont exclus. C'est fidèle aux étiquettes partielles du site client, mais le visiteur croit qu'il n'y a ni saumon ni thon. Attendu : supprimer ce filtre (la famille « Mer » suffit). Ne pas inventer de nouvelles étiquettes.
- **F1-4 · anneau de lettrage illisible sur mobile et tablette** (premier écran) · `.scene__marli`, `index.astro:73-107`. Les lettres blanches débordent de la photo sur le fond crème : la moitié basse de « BRASSERIE · BORD’O · WÉPION » disparaît (`home/m-01-hero.png`, capture 768 x 1024). Attendu : encre bordeaux quand le disque est sorti de la photo, ou disque entièrement posé sur la photo.
- **F1-5 · offre datée figée au build** · `src/data.js` (offres), `carte.astro:75-80`. « En ce moment / Le Comptoir de l’Écailler, du 5 décembre au 1er janvier » est calculé à la date du build : la page statique l'affichera encore après le 1er janvier (date du jour : 01/01/2027). Attendu : masquer côté client hors période, ou retirer « En ce moment » et le bloc.

### F2
- **F2-1** · `carte.astro:40, 54`. Les liens de catégorie (rail et pastilles, `#desserts`, `#fraicheurs`) mènent à un `<details>` fermé (`open: false` après clic, 1440 et 390). Attendu : ouvrir la famille visée.
- **F2-2** · 404 à 390 px : le bouton « Retour à l’accueil » est rogné des deux côtés par le disque et touche l'anneau. Attendu : disque plus grand ou bouton plus étroit.
- **F2-3** · Logo d'en-tête minuscule : « BRASSERIE » illisible à 1440 et 390 px (`home/d-01-hero.png`, `m-01-hero.png` ; `global.css:31-41`). Le PNG a de larges marges. Attendu : recadrer le fichier et l'agrandir.
- **F2-4** · En-tête collant mobile de 105 px sur deux rangées ; sur la carte, avec les pastilles, 174 px sur 844 (21 % de l'écran). Attendu : une rangée compacte, ou en-tête qui se replie au défilement.
- **F2-5** · `index.astro:51-52`, section « Midi, soir, et le dimanche » : aucune heure (12 h à 14 h 30, 18 h 30 à 22 h 30, 12 h à 22 h 30 sont connues). « Deuxième service » se lit comme un second tour de table ; « La cuisine sert […] face aux baies vitrées » n'a pas de sens. Attendu : les heures à la place du remplissage.
- **F2-6** · `/maison/`, au-dessus de la citation : anneau « Semih · Bord’O » autour d'un disque vide, lettres d'environ 5 px, illisibles. Ressemble à un portrait manquant. Attendu : le retirer.

### F3
- **F3-1** · Héros à 1440 x 900 : le bas du disque et de l'anneau est coupé par la vague (`home/d-01-hero.png`).
- **F3-2** · `/maison/` : le double filet ovale est décalé de la photo et la croise. Légende « La maison, à propos de son fondateur » lourde : « La maison, à propos de Semih ».
- **F3-3** · « double filet » (`index.astro:28`, `carte.astro:23`) est un terme de vaisselle que le visiteur ne comprend pas : « nos assiettes » suffit.

## Ce qui est bien (à ne pas casser)
1. Carte complète et exacte (64 plats, 8 familles, boissons, prix au format français), accordéons lisibles sur mobile.
2. Page Venir : tableau des horaires clair, jours fériés compris, JSON-LD `Restaurant` avec les trois plages, téléphone en grand.
3. Identité tirée de la vaisselle et des vraies photos ; mention, logo KYW, `noindex`, titres, descriptions et images OG propres à chaque page ; contenu entier en reduced motion.

## Méthode et limites
Planches home et carte du QA ; maison, infos et 404 capturées en plus ; script axe, liens, débordement sur 5 pages à 1440, 768, 390 ; mesures ciblées à 360 et 320. Non revus : survols image par image, LCP sous réseau ralenti, liens externes.

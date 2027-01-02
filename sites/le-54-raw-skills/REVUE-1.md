# Revue raw-skills · Le 54 · passe 1

Verdict : A_CORRIGER

Idée du site, lue sans DESIGN.md : une table de village au bord de la Meuse, habillée avec les formes de son logo (losange, coup de pinceau bleu, doré, bords en pointe), où le menu du moment se lit comme un parcours de services.

## Scores /10

- Design : 7. Palette et losange cohérents sur 5 pages (`c-desk`), mais les jonctions en pointe laissent des bandes parasites et l'accueil à 1440 px a une moitié de section vide.
- Usabilité : 7. Téléphone visible partout et parcours clavier propre (19 arrêts avec contour), mais les horaires d'arrivée manquent et la fermeture du pied de page est ambiguë.
- Créativité : 7. Le losange tiré du logo donne une signature reconnaissable (héros, carte, OG), répétée presque à l'identique d'une page à l'autre.
- Contenu : 6. Faits de base exacts (adresse, téléphones, e-mail, prix, plats, histoire), mais trois affirmations ou dessins ne sont pas dans le dossier.
- Technique : 8. Build OK, 0 erreur console, 0 lien mort, 0 violation axe (5 pages à 1440 et 390), CLS 0, LCP mobile 996 ms, pas de défilement horizontal ; des photos sont agrandies.

## Findings (par gravité)

Aucun F0.

### F1 majeur

- **F1-1 · Plan inventé et faux** · `src/pages/infos/index.astro:57-66`. Le SVG fait passer la « rue de Longeau » à travers la Meuse (le trait 110,250 → 300,140 coupe la courbe du fleuve vers x≈147). Son tracé ne vient d'aucune donnée (le dossier ne donne que le GPS) et rien ne le marque comme illustratif. Preuve : `infos-1440`, `infos-390`. Attendu : supprimer le dessin, ou un schéma sans géographie affirmée ; sinon un plan tiré d'OpenStreetMap avec attribution. Le lien « Ouvrir le plan » reste.
- **F1-2 · Fermeture ambiguë sur toutes les pages** · `src/data.ts:59` (`horairesLigne`). « Fermé mardi, mercredi et samedi midi » se lit « fermé les midis de mardi, mercredi et samedi ». La source dit « Fermé mardi, mercredi toute la journée et samedi midi ». Attendu : « Fermé le mardi et le mercredi toute la journée, et le samedi midi ».
- **F1-3 · « Dans l'assiette, ces derniers mois » est faux** · `src/pages/carte/index.astro:61`. Les photos montrées datent de 2019 et 2022 (noms et horodatages des URL sources dans `photos/index.json`). Attendu : un titre sans date, par exemple « Quelques assiettes du 54 ».
- **F1-4 · Habitude de publication inventée** · `src/pages/infos/index.astro:79-80`. « La saison, au jour le jour » et « Les assiettes du moment passent sur les réseaux du 54. » : le dossier donne les liens, mais dates et contenu des posts sont « inconnus ». Attendu : « Suivre Le 54 » avec les deux liens, sans promesse de fréquence ni de contenu.

### F2 mineur

- **F2-1 · Titre coupé au trait d'union** · `src/pages/carte/index.astro:73`. « Une allergie ? Dites- / le en réservant », à 1440 comme à 390 px (`carte-1440`, `carte-390`). Attendu : trait d'union insécable (U+2011) ou `white-space: nowrap` sur « Dites-le ».
- **F2-2 · Photos agrandies au-delà de leur fichier** (mesure fichier servi contre boîte) :
  - salle de l'accueil à 390 px DPR 3 : ×2,06 (boîte 390×523, fichier 1200×762) ;
  - héros (élément LCP) à 1440 DPR 1 : ×1,17 (702×702 pour 900×600) ;
  - tartare de la carte : ×1,23 à DPR 1 et ×1,31 à DPR 2 ;
  - Saint-Jacques à 1440 DPR 2 : ×1,41.
  Cause : `sizes` suit la largeur de la boîte, alors qu'une photo paysage recadrée en carré ou en portrait demande une largeur d'au moins hauteur × ratio (`Losange.astro`, `index.astro:58`). Attendu : `sizes` multiplié par le ratio, ou des dérivés recadrés (`<source media>` portrait pour la salle).
- **F2-3 · Jonctions en pointe avec la mauvaise couleur** (`.pointe-bas`, `styles/global.css:66`) :
  - page maison : coin beige entre les deux sections sombres « bols » et « Gault&Millau » ;
  - accueil : bande beige d'environ 27 px entre le creux de la pointe et la section crème claire ;
  - hauts de la carte, de la maison et des infos : deux tons clairs superposés à la jonction.
  Preuve : `c-desk`. Attendu : le fond visible sous la pointe est celui de la section suivante ; pas de pointe entre deux sections de même couleur.
- **F2-4 · En-tête mobile lourd et logo illisible.** En-tête collant de 93 px sur deux rangées (11 % d'un écran de 844 px). Logo à 64×41 px (86×55 au bureau) : « Dave » est illisible et « LE 54 » se perd dans la tache bleue (`logo-390`). Attendu : une rangée ou une navigation non collante sous ~70 px, et un logo plus grand ou un mot-symbole clair.
- **F2-5 · Accueil, section « Ce que la saison met sur la table ».** À 1440 px, un losange de 300 px et un lien occupent la gauche, la moitié droite reste vide sur environ 300 px de haut (`home-1440`, `d-03-scroll`). Attendu : photo plus grande en vis-à-vis de la liste, ou section resserrée.
- **F2-6 · Numérotation 1 à 4 non prouvée** (accueil et carte). Elle range les plats en quatre services et place le wagyu en deuxième. Le dossier dit que les intitulés et l'ordre des services sont inconnus, et le menu 3 services ne dit pas lequel saute. Attendu : liste sans numéros, comme sur la carte du restaurant.
- **F2-7 · Aucune heure d'arrivée.** Le tableau dit « servi / fermé » et ne donne que les dernières commandes. Le JSON-LD n'a pas d'`openingHoursSpecification` (`Base.astro:29`). Attendu : 12:00-14:00 et 18:30-21:00 (Trouve Ton Resto, recoupé Gault&Millau) présentés comme horaires illustratifs, et le JSON-LD pour jeudi à dimanche ; le lundi reste « Appelez-nous ».
- **F2-8 · Titres de remplissage ou impropres.**
  - « Le bleu du logo est aussi celui des bols » (`maison/index.astro:44`) ne dit rien d'utile et ne correspond pas à la liste qui suit (artisans, saison, allergies).
  - « On en parle en salle » (`index.astro:65`) coiffe un avis publié en ligne, pas en salle.
  - « Trois repères pour comprendre la maison » (`maison/index.astro:25`) est un titre passe-partout.
  Attendu : « Produits et saison », « Un avis de client », « Le parcours du chef ».

### F3 finition

- **F3-1** · Espaces sécables avant « € », « : » et après « ½ » (3 sur l'accueil, 10 sur la carte, 3 sur les infos). Attendu : U+00A0 ou U+202F.
- **F3-2** · Les 4 images OG sont composées dans une police de repli (type DejaVu), pas en Jost (`og/*.jpg`).
- **F3-3** · Rail « Dans l'assiette » à 390 px : le sommet du cadre doré décalé est rogné par `overflow-x: auto` (`global.css:198`). Ajouter un `padding-top`.
- **F3-4** · Répétitions : « jours fériés » deux fois sur les infos ; adresse répétée juste au-dessus du pied sur l'accueil ; message allergies sur la carte et la maison.
- **F3-5** · « garniture estivale » affiché en janvier : texte exact de la source, à faire confirmer par le client.
- **F3-6** · Tableau des jours : losanges pleins et vides sans légende visible. Ajouter « servi » et « fermé » en légende.

## Faux positifs du QA (ne rien corriger)

- Violation `color-contrast` et petite cible de la « 404 » : il s'agit de `dist/404.html` racine renvoyée par `serve.mjs`. Le `404.html` du site a 0 violation axe.
- `skipLinkFirst: false` : le premier arrêt clavier est bien « Aller au contenu ».
- WARN « pas de sitemap » : `sitemap-index.xml` est présent (200). `robots.txt` est absent, les pages sont en `noindex`.
- Débordement des `svg.touche` : décoratif, `scrollWidth` égal à la fenêtre à 1440, 1024, 768, 390 et 320 (accueil, carte, maison, infos ; 404 à 390 et 320).

## Ce qui est bien (à ne pas casser)

1. La signature losange, pinceau et doré vient du logo du restaurant et tient du héros aux images OG, avec un mobile recomposé (photo, titre, bouton d'appel).
2. La carte est claire et fidèle : plats, suppléments et zarzuela Royale et Impériale conformes à la source, lisibles à 390 px.
3. Socle propre : 0 violation axe, 0 erreur console, liens internes en 200, un seul `h1` par page, CLS 0, contenu visible en reduced motion, mention, logo KYW et `noindex` sur les 5 pages.

## Notes de méthode

- Captures du QA réutilisées (postérieures au `dist/`, aucun fichier de `src/` plus récent).
- `maison/`, `infos/` et le vrai `404.html`, absents ou partiels dans le QA, couverts par deux scripts ciblés.
- Les noms `c-desk`, `carte-390`, `infos-1440`, `logo-390` désignent des captures du scratchpad de session (`/tmp/claude-0/s/717316253770/scratchpad/r54rs/`), non durables.
- Hypothèse : les dates des photos sont déduites des noms de fichiers sources (horodatages et préfixes « 2019-07 », « 2022-02 »).

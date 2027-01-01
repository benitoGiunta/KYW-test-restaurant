# Revue raw-skills · La Toque Noire Ristorante · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la toque du logo en silhouette géante et le liséré tricolore portent une carte imprimée noir et crème, où l'on « pose la toque » sur un ingrédient pour filtrer les plats.

Preuves : QA-revue1.md et ses planches (.shots-la-toque-noire-raw-skills-revue1/), plus 2 scripts ciblés (5 pages x 320/390/768/1024/1440, axe, liens, filtre, ancres ; captures dans /tmp/claude-0/s/082375159131/scratchpad/ltn*.png). Build OK (QA-revue1, exit 0). Audit 0 FAIL.

## Scores /10

- design : 7. Identité tenue (toque, Bodoni, tricolore, bandes plissées), hero net à 1440 (ltn-home-hero-1440.png) ; le liséré répété au-dessus de chaque titre l'use.
- usabilité : 6,5. Téléphone, horaires et carte sont à un clic, ancres et index fonctionnent ; débordements à 1024 et 320, compteurs faux sous filtre.
- créativité : 6,5. La toque posée sur le bouton de filtre est une vraie idée ; le reste est une mise en page éditoriale connue (liste numérotée, trois colonnes, mur d'avis).
- contenu : 5,5. Carte complète et prix fidèles, mais une réservation en ligne inexistante, des titres de remplissage et des mentions de recherche visibles.
- technique : 7. 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 0,9 s, 692 Ko ; débordement horizontal à 1024 sur les 5 pages.

## Findings

### F0 bloquant

- **R1 (T-faux) · « Réserver en ligne » n'existe pas.** `src/pages/infos.astro:73` et `src/data.js:30` (`reservationEnLigne = d.reservation.url`, soit https://latoquenoire.eatbu.com/?lang=fr). Le dossier dit « Réservation : par téléphone (eatbu.com) ; commande en ligne Takeaway.com » et `donnees.json` dit « aucune réservation de table » (`site_actuel_analyse.reservation`). Preuve : ltn-infos-1440.png, premier lien sous le numéro. Correction : supprimer l'entrée (le numéro est le seul canal de réservation). Si le lien eatbu est gardé, le libellé ne doit parler ni de réservation ni de « en ligne ».

### F1 majeur

- **R2 · Débordement horizontal à 1024 px sur les 5 pages.** `src/styles/global.css:224` (`.pied__grille` en `1.2fr 1fr 1fr 1fr`). La colonne « Pages » va de 832 à 1037 px (scrollWidth 1037 pour 1024), son liséré rouge est coupé au bord (ltn2-pied1024.png). Correction : `repeat(4, minmax(0, 1fr))` ou 2 colonnes sous 1180 px, et lisérés du pied rétrécissables ; mesurer à 900, 1024 et 1100.

### F2 mineur

- **R3 · Numéro de téléphone coupé à 320 px.** `global.css:214` (`clamp(3.25rem, …)` et `white-space: nowrap`). Lien de 307 px dans 280 px, page à 327 px, le « 5 » touche le bord (ltn2-tel320.png). Correction : plancher en `min(3.25rem, 13vw)`.
- **R4 · Compteurs faux quand le filtre est actif.** `src/scripts/site.js:57-68` ne met à jour ni `.famille__nb` ni les `small` de l'index. Après « Truffe » : « Nos entrées · 11 lignes » avec 3 plats affichés, index « Entrées 11, Pâtes 11, Viandes 5 » (ltn-filtre-1440.png, mesure 3/2/2/1). Correction : écrire le nombre filtré, restaurer au retour sur « Toute la carte ».
- **R5 · Affirmation inventée « L'assiette de la maison ».** `src/pages/carte.astro:36` désigne les noix de Saint-Jacques comme le plat de la maison ; le dossier ne les donne que comme une spécialité parmi sept. Même famille : « Ce que l'on vient chercher à Temploux » (`index.astro:35`). Correction : « À la crème de truffe » ou « Spécialités de la carte ».
- **R6 · Notes de recherche visibles.** « Google via Wanderlog » et « Google via Restaurant Guru » sous deux avis (ltn-maison-1440.png). Correction : « Google ».
- **R7 · Titres de remplissage.** « Trois façons de tenir la toque » (`maison.astro:22`), « Réservez, la cuisine s'occupe du reste » et « Une envie précise » (`carte.astro`, section `.fin--carte`). Ils iraient sur n'importe quel restaurant. Correction : nommer le contenu (« À la minute, fait maison, du sud »).
- **R8 · « Lignes » à la place de « plats ».** « La carte · 66 lignes », « Les 66 lignes de la carte », « 11 lignes » sur chaque famille, « 8 lignes avec truffe ». C'est un mot d'atelier, et vins et cafés n'appellent pas « plats » : écrire « 66 plats et boissons », « 11 plats », « 7 vins ».
- **R9 · Page La maison répétée.** Le h1 « Née de l'amour pour la cuisine italienne » (`maison.astro:15`) est redit mot pour mot dans la citation juste dessous (`:17`), avec un accord différent (« Née » / « est né »). Correction : h1 distinct (« Du sud de l'Italie à Temploux ») ou citation retirée.
- **R10 · Fautes du site client recopiées dans la carte.** « Grecco di tufo » (Greco di Tufo), « typique de tufo » (Tufo), « (sicile) », « cacao. vin corpulent », « fruits rouges. finale », « Affogato al café » (al caffè), « Sambucca » (Sambuca, aussi sur La maison), « Gambas poêlés » (poêlées), « gambas entiers » (entières). Correction : dans `propre()` / `nomPropre()` de `src/data.js`.
- **R11 · Tics de gabarit.** Liséré en capitales espacées au-dessus de presque chaque titre et colonne (y compris « Erreur 404 » et les 3 colonnes du pied), numéros 01 à 07 sur les assiettes et « N° 001 » à « N° 006 » sur les avis, qui ne numérotent rien. Correction : retirer les « N° », réserver le liséré aux ouvertures de page.

### F3 finition

- **R12** · Plan de La venue : la rue transversale est inventée (`infos.astro:56`) et le repère « toque n° 338 » flotte à environ 70 px du point rouge (ltn2-plan.png). Retirer le croisement, coller le repère au point.
- **R13** · « ristorante » en contour fin (`global.css:87`, 2 px dont la moitié masquée) : mot pâle à 1440 comme à 390 (ltn-home-hero-1440.png). Passer à 3 px ou en aplat.
- **R14** · Accueil : « ristorante » et « Temploux » apparaissent dans le liséré puis dans le h1, « Chaussée de Nivelles » dans le chapeau. Alléger le liséré (« Namur » seul).
- **R15** · Typographie : espace simple devant « : » et « ; » (chapeau d'accueil, La maison) : le grep de dist/ ne trouve pas d'U+00A0 à ces endroits. Mettre une espace insécable.
- **R16** · À 320 px, « La carte » et « La maison » passent sur deux lignes dans l'en-tête (ltn2-tel320.png).
- **R17** · En-tête à 96 % d'opacité : le grand texte blanc des bandes noires transparaît sous le logo et le menu (ltn-filtre-1440.png). Fond opaque.
- **R18** · axe, modéré : `landmark-no-duplicate-contentinfo` sur les 5 pages (`.pied` en `<footer>` et pied KYW) et `region` sur `.barre` à 320 et 390. Passer `.pied` en `div` et la barre en `nav` étiquetée.

## Vérifié sans défaut

- Adresse, téléphone, horaires (11 créneaux JSON-LD conformes), notes 4,3 (297) et 4,1 (54), prix des 7 assiettes tirés de la carte, 66 entrées de carte. La fermeture à 22 h 30 reste « à confirmer » dans le dossier (22 h chez les agrégateurs).
- Mention, logo KYW, `noindex`, un seul h1, title propre et `404.html` désignée sur les 5 pages ; liens internes et ancres chargés sans 404 ; 0 violation axe sérieuse sur les pages du site (le contraste 4,36:1 de QA-revue1 vient de la 404 brute racine, pas de ce site).
- Les lisérés absents des captures pleine page sont un artefact (animation au défilement) : tracés à 1 en vue réelle.

## Ce qui est bien

1. La toque et le paraphe tirés du logo donnent une identité propre sans aucune photo inventée.
2. La carte : index collant, ancres qui ouvrent la bonne famille, filtre par ingrédient avec annonce du résultat.
3. Les horaires en grille midi / soir et le numéro en très grand : l'information pratique se lit en une seconde.

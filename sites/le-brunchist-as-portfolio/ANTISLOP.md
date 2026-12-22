# ANTISLOP : Le Brunchist, portfolio (copie `le-brunchist-as-portfolio`)

antislop actif : during (consigne de la session mère, R&D lot 2). Skills : antislop 4.1.4 (+ ui, copywriting, human, layoutmobile), frontend-design (anthropics/skills, main du 22/12/2026), avoid-ai-writing-fr 1.0.0.

Design Read : site vitrine d'un café-brunch pour des habitués et visiteurs de Namur, langage « la matinée qui avance » (ciel qui tourne, disque solaire), dial ENERGY 3 / RHYTHM 3 / MOTION 3 (voir DESIGN.md).

## Mesure Impeccable 4.13.20 (6 pages)
| | total | slop | quality |
|---|---|---|---|
| avant (`dist/le-brunchist/portfolio/`) | 14 | 2 | 12 |
| après (`dist/le-brunchist-as/portfolio/`) | 0 | 0 | 0 |
Avant : all-caps-body 6 (colophon des crédits en capitales), cramped-padding 5 (pied de page sans marge interne), cream-palette 2, tight-leading 1.

## Changements
1. Palette : fond d'aube crème #fbf6ec remplacé par un ciel d'aube bleu pâle #ecf1f4 (tokens.css et driver journee.ts), horizon pêche conservé. Le ciel garde son sens (l'aube), le cliché « crème » disparaît.
2. Pied de page : marge interne latérale (`padding-inline: var(--gutter)`), colophon des crédits en casse normale.
3. Statement de fermeture : taille t-l, interlignage 1,3 (était 0,95 sur une phrase de deux lignes).
4. Sur-titres « chapeau » retirés (Ambiance, Les assiettes, À la carte, Avant de venir) : ils répétaient le titre qui suit.
5. Textes : 23 textes réécrits (voir plus bas), dont deux mentions non sourcées retirées (« un gâteau », « Merci d'être passé, à bientôt »), légendes des médaillons rendues honnêtes (« Photo d'illustration » au lieu de « Assiette » sous des photos libres), CTA « Découvrir la carte » devenu « Lire la carte ».
6. Mouvement : apparition en fondu retirée sur les deux accroches de l'accueil (le titre découpé et la photo révélée suffisent).

## Avoid AI Writing (FR), mode réécriture
Problèmes trouvés : « au cœur de Namur » (Tier 1, P1) ; « La promesse tient en deux mots » (annonce/teaser, P1) ; « Une table ? » (ouverture par question, P1) ; « Merci d'être passé, à bientôt » (clôture générique, P0) ; « Le reste de la maison / Tout ce que la maison sert est dans les heures ci-dessus » (phrase vide) ; « à découvrir » (CTA générique) ; « tartines, gâteau » (gâteau sans source) ; séparateur « · » entre réseaux.
Version réécrite (extraits) : « Café-brunch et cafés de spécialité, Place d'Armes à Namur. Local, fait maison. » ; « Sa devise : « local, fait maison ». Le café est de spécialité, les jus sont frais, et on y vient sans façons. » ; « Pour une table, appelez. Un guide local conseille de réserver, le site de la maison dirait le contraire : le téléphone tranche. » ; « Fermeture à 15h30. Lundi et mardi, la maison reste fermée. » ; « Végétal, sans gluten » + « Des options végétales et sans gluten seraient proposées (information à confirmer) : demandez à l'équipe. »
Second passage : aucune formule de transition en tête, aucun Tier 1 restant, pas de tiret cadratin (contrôle DOM sur 6 pages × 2 largeurs).

## frontend-design (liste de clichés)
- Crème + display + accent chaud : crème retiré (ciel bleu pâle) ; l'accent reste l'ocre du soleil, le corail ne sert qu'au ciel de 14h30.
- Sur-titres en capitales et étiquettes au-dessus des titres : retirés. Majuscules espacées gardées seulement sur la légende circulaire des médaillons (motif d'identité).
- 01/02/03 décoratifs : aucun ; les heures (9h30, 11h…) sont une vraie séquence.
- Cartes identiques : les sections changent de composition ; la flèche n'apparaît que sur un lien (« Le brunch en détail »).
- Méta à points médians : retiré sur la page réservation ; reste dans le texte circulaire des médaillons (séparateur de répétition sur cercle).

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS : aucun « — » dans le texte rendu (contrôle DOM, 12 vues).
- R-03 PASS : débordement horizontal 0 px à 375 et 1440 px sur les 6 pages ; cibles < 24 px : 0. Réserve : le badge d'ouverture de l'en-tête mobile est tronqué par ellipse (texte complet au survol/focus), hérité de l'original.
- R-17 PASS avec réserve : les prix sont illustratifs, signalés par la mention globale « Maquette KYW, certaines données sont illustratives » (choix de la correction de production LB-01, non modifié ici).
- R-18 PASS : deux avis Google réels, cités avec auteur et source.
- R-23 PASS : aucun logo, avatar ou chiffre créé ; photos libres légendées « photo d'illustration ».
- R-24 PASS : 5 liens de navigation, tous vers des pages existantes ; 0 lien ou ancre cassé (contrôle automatique de chaque `a[href]`).
- R-25 PASS : Impeccable 0 contraste faible ; encre #1b1b1b sur #ecf1f4 > 15:1.
- R-26 PASS : puces horaires = ancres réelles (clic 11h → section #m-11h en haut de l'écran), boutons tel:, itinéraire OSM.
- R-27 N/A : aucune vue de données chargées (site statique) ; badge d'horaires calculé avec repli rendu au build.
- R-28 N/A : pas de FAQ.
- R-32 PASS : focus visible (outline solide) ; liens et boutons natifs.
- R-33 PASS : modifications faites dans les sources.
- R-34 N/A : pas de sélecteur de thème (le ciel suit l'heure, contrastes définis par thème).
- R-35 PASS : build OK ; parcours : 6 pages × 2 largeurs sans erreur console ; puce 11h → défile vers la section ; Tab → focus visible.
- R-36 PASS : aucune affirmation chiffrée ou de conformité inventée.
- R-37 PASS : direction = DESIGN.md (reprise de l'original).
- R-38 PASS : « gâteau » (sans source) retiré, médaillons non présentés comme plats.
- R-39 PASS : `lang="fr"`, un h1 par page, landmarks, `cursor: pointer` sur tous les contrôles visibles (0 exception), `prefers-reduced-motion` géré par le moteur.
- R-40 PASS : images avec width/height, image du hero en `fetchpriority="high"` non lazy ; aucune mesure Web Vitals rapportée (non mesuré).
### Bloc 2, Purpose-Gate
- R-01 PASS : seul dégradé = ciel à deux arrêts, il dit l'heure. R-04 PASS : icônes tasse, assiette, couverts, verre, lune, liées aux moments. R-06 PASS : grotesque d'ardoise, raison écrite. R-07 PASS : pas de grille de fond. R-08 PASS : une flèche, sur un lien « en détail ». R-09 PASS : badge d'ouverture = état réel calculé. R-10 PASS : pas de verre. R-12 PASS : pas d'ombre portée. R-13 PASS : pas de lueur. R-14 PASS : pas de grille de cartes identiques. R-19 PASS : mouvement = ciel et disque pilotés par le défilement (MOTION 3), fondus réduits. R-22 PASS : pas d'illustration.
### Bloc 3, Liveliness
- Cadrans déclarés (3/3/3) et tenus ; point focal par écran (heure + titre) ; blanc structurel ; un accent (ocre soleil) ; motif d'identité (disque) ; Design Read déclarée. PASS.
### Bloc 4, Craftsmanship & Quality Locks
- C-1 à C-5 PASS ; R-05 PASS (pas de gabarit hero + 3 cartes) ; R-11 PASS (pilules justifiées par le motif rond, cartes 24 px, photos 16 px) ; R-15 PASS ; R-16 PASS ; R-20 PASS ; R-21 PASS ; R-29 PASS (ocre, bleu nuit, pêche/corail de ciel) ; R-30 PASS ; R-31 PASS (DESIGN.md).

**Verdict : PASS** (réserves R-03 badge mobile tronqué et R-17 prix illustratifs sous mention globale, toutes deux héritées et documentées).

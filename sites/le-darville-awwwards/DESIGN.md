# DESIGN : Le D'Arville, variante awwwards « La Balade »

Phase 1 (construction-1) écrite le 18/12/2026. Sans tiret cadratin. Sources : `data/restaurants/le-darville/`.

## Brief

- **Sujet** : restaurant gastronomique (Michelin €€€, cuisine moderne) dans une ferme en brique du 19e siècle, Rue d'Arville 94, Wierde (Namur). Chef Olivier Bourguignon, Estelle à l'accueil. Terrasse, jardin, point d'eau, parking privé. Villa Barabas (chambres, piscine, séminaires) à 200 m.
- **Publics** : couples et familles du week-end (midi vendredi, samedi, dimanche), soirées jeudi à samedi, repas de fêtes et groupes (plus de 6 : téléphone ou e-mail), clients de la Villa.
- **Métier** : réserver (Zenchef sur le site du client, téléphone, e-mail), consulter la carte et les menus, venir (accès, parking).
- **Ressources** : 23 photos du client sans filigrane, monogramme 298 px (inutilisable net), carte de décembre 2026 complète en `donnees.json`.
- **Contraintes** : statique Astro, `base` `/le-darville/awwwards/`, pas de backend, aucune donnée inventée (avis, distinctions, heures de service : absents).
- **Hypothèses** : heures de service inconnues, donc aucune heure affichée ni `openingHoursSpecification` ; prix des desserts absents du dossier, donc non affichés ; Julien Bouillé « à confirmer ». Aucun `placeholder: true` nécessaire.

## Trois concepts

| | Territoire | Phrase | Originalité | Adéquation | Faisabilité | Portabilité (bas = mieux) |
|---|---|---|---|---|---|---|
| A. **La Balade** | lieu et culture + nom du menu | Le site est un sentier : de la porte de la ferme à la Villa Barabas, 200 m à travers cinq hectares de prairie. | 4 | 5 | 4 | 1 |
| B. **Le Vivier** | matière du métier | Le homard arrive vivant du vivier de la maison : la page est un bassin, la carte remonte à la surface. | 3 | 3 | 3 | 3 |
| C. **La Vigne** | saison | La vigne vierge de la façade vire à l'écarlate : la carte suit la couleur de la saison. | 3 | 4 | 4 | 3 |

- **A** : règle de mise en page = un trait vertical continu à gauche, des bornes (cercle + nom de station) ; verbe cheminer ; voix : serif aigu + grotesque sobre ; palette : vert de la vigne, chaux, écarlate ; signature : le sentier qui se trace au défilement (recette motion.md, tracé SVG scrubé) ; frame : « 0 m La porte » face à « 200 m La Villa » ; **ancre** : la Villa Barabas à 200 m et la prairie de plus de 5 ha acquise entre les deux (dossier.md, Identité). **Test de l'échange** : avec un autre restaurant la phrase ne tient pas (200 m, prairie, Villa : faits propres au D'Arville).
- **B** : un seul plat (le homard) porte le concept ; ne tient ni à la 404 ni à la réservation. Écarté ; ne fournit rien.
- **C** : fonctionne comme un style de saison (portable à toute ferme ou tout jardin). Écarté ; fournit **l'accent** : l'écarlate de la vigne en novembre.
- **Choix : A**, parce que le menu « Balade » donne déjà le mot au restaurant, que la géographie réelle (200 m, 5 ha) est une ancre vérifiable et que le sentier est une structure qui tient du hero au pied, à la carte, à la réservation et à la 404.

## Concept Card

- **Idée** : le restaurant est le départ d'une promenade ; la page est le sentier.
- **Métaphore** : une balade à pied de la porte de la ferme jusqu'à la Villa Barabas, à travers la prairie ; chaque section est une borne, le menu « Balade » est l'itinéraire.
- **Signature (et recette)** : un trait vertical continu à gauche, qui se trace au défilement et allume une borne par section (motion.md : tracé SVG scrubé, phase 2). Statique : trait fixe, bornes en cercle accent.
- **Émotion (3 premières secondes)** : le calme d'un chemin de campagne avant le service ; un grand « Le D'Arville » posé sur la façade en vigne vierge.
- **Verbe** : cheminer.
- **Capture** : « 0 m La porte » (hero) puis « 200 m La Villa Barabas » (plein cadre piscine) reliées par le même trait.
- **Ancre** : la Villa Barabas à 200 m, plus de 5 ha de prairie entre les deux (dossier.md).
- **Théâtre** : loader non (le contenu est déjà le seuil, le rideau de page suffit) ; GL non (photos réelles de qualité, aucun effet à justifier).

## Système

- **Palette** (rôles) : `ground` #16201a vert de la vigne la nuit ; `ink` #ece8d9 chaux du mur ; `muted` #a6b1a0 sauge ; `line` #3a4a40 sentier ; `accent` #ee6a4f écarlate de la vigne en novembre ; `curtain` #0e1511. Surface `chaux` #e7e3d3 (texte #16201a, accent #a8301c) pour les sections de lecture. Références réelles : Parthenocissus (vigne vierge) de la façade, photo 01 ; vert proche de Farrow & Ball « Studio Green » ; chaux des murs de ferme. Défaut n° 1 (crème, serif contrasté, terracotta) évité : fond vert profond dominant, accent écarlate pris sur la façade, la chaux n'est qu'une surface de lecture.
- **Typo** : Zodiak 400 normal et italique (serif contemporain aigu, Indian Type Foundry via Fontshare) pour le display et les noms de plats ; Switzer 400/600 (Fontshare) pour le corps et l'interface. Ni Inter, ni Fraunces, ni Instrument Serif, ni Playfair. Échelle fluide `--t-mega` (3,9 à 14 rem) à `--t-xs`, display interligne 0,9 à 1,05 et interlettrage -0,025 à -0,035 em, `text-wrap: balance`, corps 16 à 17 px, interligne 1,5, mesure 60 car., prix `tabular-nums`, insécables dans « 24 € » et les « ».
- **Grille** : 12 colonnes (4 au téléphone), gouttière `--gutter`, **rail** à gauche (`--rail`) occupé par le sentier ; deux lignes fortes : le rail (x = gutter + 5 px) et le bord gauche du contenu ; espacements : `--serre`, `--normal`, `--aere`, `--entracte`. Rayon : 0 partout (angles droits de la brique).
- **Cadre** : le rail à gauche et la bande de pied tiennent lieu de cadre ; pas de quatre coins (justifié : le sentier est la seule ligne structurelle, un cadre le doublerait).
- **Mouvement (planifié, phase 2)** : easing `ease.out` pour les révélations, `ease.inOut` pour le rideau ; verbe cheminer = tout avance verticalement, jamais de glissement latéral ; rideau de page vert qui monte (déjà en place) ; hover : CTA (remplissage inversé), nav et liens (soulignement qui se trace), lignes d'index (décalage de 0,75 rem et accent) ; **repos** : une borne qui pulse doucement au pied du sentier (à décider en phase 2) sinon immobilité motivée (la balade se fait au défilement).
- **Plan de composition** (familles, une fois par page) :
  - Accueil : poster (h1 + façade) / paire asymétrique (salle) / index (la carte) / mur (terrasse) / données (jours, chaux) / statement (la prairie, chiffres) / plein cadre (Villa) / pied.
  - Carte : poster typographique / données (menus, chaux) / index (à la carte, 3 catégories) / plein cadre / pied.
  - Histoire : poster / narration (3 étapes) / données (équipe, chaux) / mur (Villa) / pied.
  - Réservation : poster + actions / données (jours) / accès (chaux) / paire (formulaire mailto et photo) / pied.
  - 404 : statement plein écran dans le concept.
  - Mobile 390 : 4 colonnes, rail réduit à 1,6 rem, h1 recalé à 51 px, photos en pleine largeur, type re-réglé, liste des plats en colonne unique.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Hero « photo façade + gros titre + bouton » : oui, donc le hero porte la borne « 0 m La porte » et le sentier. Index de carte : oui, donc chaque ligne est une étape du chemin (ancre vers la catégorie). Bloc horaires : oui, donc fermé lundi à mercredi dit comme « hors du sentier ». Pied « À table. » à la place de « Contactez-nous ». Changé partout.

## Sur-utilisation de la skill

1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts ci-dessus.
2. Aucun exemple travaillé de concepts.md (pas de braise, pavage, gril, cadre, solde, phrase unique) : § Trois concepts, A à C.
3. Concept Card au format exact, verbe « cheminer » : § Concept Card.
4. Concept au pied, carte, réservation, 404 : `Footer.astro` (« À table. » sous le sentier), `carte.astro` (catégories en index, ancres), `reservation.astro` (borne « Venir »), `404.astro` (« Vous avez quitté le sentier »).
5. Moment signature et recette : le sentier tracé au défilement (motion.md, tracé SVG scrubé), prévu en phase 2 ; base statique `site.css:2` (`main::before`) et `.borne::before`.
6. Palette 4 à 6 rôles, références réelles : § Système ; jetons `tokens.css:8-19`.
7. Aucun des 8 « defaults to avoid » : fond vert (pas crème ni noir acide), accent écarlate (pas terracotta ni acide), pas de dégradé violet ni de verre dépoli, pas d'eyebrow sur chaque titre (la borne est un élément du concept, pas un surtitre), pas de 01/02/03, polices hors liste.
8. Test de généricité : § Système.
9. « Details that separate 7 from 8 » : sélection en accent (`site.css` `::selection`), focus dans l'accent (`site.css` `:focus-visible`), favicon de l'identité (`public/favicon.svg` : borne sur le sentier), OG composée (`public/og.png`, façade + nom + borne), pied comme composition finale (`.pied`), 404 dans le concept.
10. Polices : `public/fonts/` zodiak-400 normal et italique, switzer-400 et 600 (4 fichiers) ; deux préchargées (`Base.astro:63-64`).
11. Échelle fluide unique `tokens.css:21-27`, grands sauts mega 14 rem / corps 1 rem.
12. Display réglé : `.display`, `.t-mega` (`site.css:20-23`).
13. Corps et UI : `--t-body` 16 à 17 px, `--t-s` 14 px, `--t-xs` 13 px, rapports de contraste notés dans `tokens.css`.
14. Typographie française : insécables `prix()` (`site.ts` dernière ligne) et « » avec U+00A0, apostrophes ’.
15. Grille et lignes fortes : § Système ; mesures à 1440, 1280, 1024, 390 : h1 `left` ≥ 42 px (gouttière + rail), aucun débordement (`scrollWidth` = largeur de fenêtre sur 4 pages, mesure du 18/12).
16. Famille de section au plus une fois par page : § Plan de composition.
17. Hero en 3 s : nom, cuisine, bouton « Réserver une table » et téléphone ; à remesurer en phase 3 (CTA à 1003 px à 1440x900 avant réduction du padding du hero).
18. Mobile 390 recomposé : `site.css` bloc `@media (max-width: 760px)` ; strips `overflow-x` non utilisés (aucune bande horizontale dans ce concept, justifié).

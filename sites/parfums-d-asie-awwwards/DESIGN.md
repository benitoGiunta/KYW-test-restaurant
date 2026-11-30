# Parfums d'Asie, variante awwwards : DESIGN

## Brief
- Sujet : restaurant chinois et thaïlandais, Rue Patenier 11, 5000 Namur (Salzinnes), tél. 081 73 88 22. Ouvert tous les jours midi 11 h 30 à 14 h 30 et soir 17 h 30 à 23 h, mardi midi fermé.
- Publics : midi (lunch 9 €, travail), soir (familles, anniversaires, dîners d'affaires), voisins de Salzinnes, plats à emporter. Métier du site : appeler pour réserver, lire la carte, venir.
- Ressources : 116 plats numérotés avec prix réels, 4 menus + lunch, 7 photos de salle utilisables (aucune de plat ni de façade ; 08 écartée : visages ; logo et cachet trop petits).
- Contraintes : statique, base `/parfums-d-asie/awwwards/`, pas de backend (tel:, mailto:).
- Hypothèses : histoire, équipe, avis, baseline, boissons, desserts inconnus : non affichés (rien d'inventé, aucun placeholder). Parking, accessibilité : « à confirmer, illustratif ».

## Concepts (trois territoires)
| | Concept | Territoire | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|
| A | **Le numéro** : chaque plat s'appelle par son chiffre, le site est un jeu de numéros | langage de la carte | 4 | 5 | 5 | 2 |
| B | **La lanterne** : la vitrine allumée sur la rue Patenier le soir (caractère shou des lanternes) | lieu, décor | 3 | 4 | 4 | 3 |
| C | **Deux services** : midi et soir, le site change de lumière selon l'heure | rythme horaire | 4 | 3 | 4 | 4 |

Ancres : A = 116 plats numérotés (01 à 104 avec variantes A/B), menus qui citent des numéros ; B = lanternes ajourées de la photo hero ; C = horaires midi/soir, mardi midi fermé.
Test de l'échange : A ne tient pas avec un restaurant sans carte numérotée ; B et C tiennent chez n'importe quel restaurant asiatique ou à deux services.
**Choix : A** (meilleure adéquation, ancre unique). B ne fournit que le favicon (cadre orange) et la teinte du rideau ; C : horaires en deux colonnes midi/soir.

## Concept Card
- **Idée** : le numéro suffit. Tout le site est un système de numéros : plats, plages de la carte, téléphone.
- **Métaphore** : le bon de commande, le chiffre que l'on énonce.
- **Signature (et recette)** : l'odomètre. Le numéro du hero roule (31, 55, 45, 100) comme un compteur (motion.md, texte roulant par masque clip-path + translate) ; chaque numéro de plat s'y accorde au survol (phase 2).
- **Émotion (3 premières secondes)** : chaleur de salle le soir, un chiffre orange énorme face au nom, le téléphone cliquable.
- **Verbe** : appeler (composer un numéro).
- **Capture** : hero « PARFUMS D'ASIE » + « 31 » orange + photo de vitrine aux lanternes.
- **Ancre** : 116 plats numérotés ; lunch = 15 numéros ; menus citant 31, 55, 45, 100.
- **Théâtre** : loader non (le téléphone est à l'écran dès le premier paint) ; GL non (l'odomètre et le rideau fuchsia suffisent, photos de 750 px peu adaptées au GL).

## Système
- **Palette** : ground `#1A110F` (cuir des banquettes, photos 02/07), ink `#F2E7DA` (nappe, porcelaine), muted `#BBA698`, line `rgb(242 231 218 / .18)`, accent `#FF6A2C` (serviettes orange, photo 05), curtain `#D81B60` (coussins fuchsia, photo 01), LED `#35C3EE` (comptoir, photo 06, réservé). Section « papier » `#F2E7DA` pour les formules (le ticket). Défaut crème + terracotta écarté : fond sombre, la crème n'est qu'une section.
- **Typo** : Big Shoulders Display 800 (condensée : chiffres, titres, majuscules), Schibsted Grotesk 400/600 (texte). 3 woff2, 2 préchargés. Échelle fluide `--t-mega` (15rem max) à `--t-xs`. Display : interlettrage -0,015em, interligne 0,88, text-wrap balance. Corps 16-18 px, interligne 1,6, mesure 62ch. Prix tabulaires, insécables « 11,00 € », « 11 h 30 », apostrophes courbes.
- **Grille** : 12 colonnes (1 colonne sous 900 px), lignes fortes aux colonnes 5 (carte) et 9 (hero, pied). Rayon 0. Espacements : serré (liste carte), aéré (statement), dense (formules), plein cadre (photo).
- **Mouvement (phase 2)** : ease out ; odomètre 0,6 s ; rideau fuchsia entre pages ; hover plat : le numéro roule ; CTA : fond qui se remplit ; nav : soulignement qui entre (déjà en CSS) ; liens texte soulignés au repos. Repos : le numéro du hero change toutes les 4 s (coupé hors écran et en reduced motion).
- **Plan de composition** : accueil = poster / statement / index de plages / données (formules papier) / paire asymétrique + horaires / pied affiche (téléphone à 15rem). Carte = index à colonne collante. Maison = texte + mur de photos. Réservation = affiche du téléphone + infos. 404 = « 404 » orange. Mobile 390 : titres à 24-26vw, numéro sous le titre, index en 2 colonnes, formules empilées, saut de familles en bande `scroll-snap`.
- **Test de généricité** : hero centré sur dégradé non ; trois cartes non ; eyebrow sur chaque titre non ; 01/02/03 décoratifs non (les numéros sont le contenu). Un modèle générique n'aurait pas la carte comme index de plages.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Concepts.
2. Aucun exemple travaillé de concepts.md (ni braise, pavage, solde, cadre).
3. Concept Card au format exact : § Concept Card.
4. Concept au pied (`Pied.astro`, téléphone en affiche), à la carte (`.plat__n`), à la réservation (`.gros`), à la 404 (`404.astro`).
5. Moment signature : odomètre (phase 2) ; état statique `.hero__bonnum` dans `site.css`.
6. Palette 6 rôles, références photos 01, 02, 05, 06 : § Système.
7. Défauts écartés : voir test de généricité ; fond sombre non acide ; ni verre ni dégradé violet ; polices hors liste de réflexe.
8. Test de généricité : fait ci-dessus.
9. Détails 7 vers 8 : sélection fuchsia (`::selection`, site.css), focus orange (`:focus-visible`), favicon « 31 » (`public/favicon.svg`), OG du hero (`public/og.png`), pied en affiche, 404 dans le concept.
10. Polices : `public/fonts/` (3 fichiers), `@font-face` dans tokens.css, préchargements dans Base.astro.
11. Échelle fluide unique `--t-*` (tokens.css), grand saut mega/body.
12. Display réglé : `.display` (site.css) : interlettrage, interligne, balance.
13. Corps 16-18 px ; UI 12-14 px ; `--c-muted` AA sur le fond.
14. Typographie française : `eur()` dans site.ts (insécables), « 11 h 30 », apostrophes courbes, « œ ».
15. Grille 12 colonnes, lignes fortes col. 5 et 9 ; pas de cadre quatre coins (justifié : hors concept, les filets horizontaux du bon le remplacent).
16. Famille de section au plus une fois par page : accueil = poster, statement, index, données, paire, pied.
17. Hero en 3 s : mesuré 1440x900, h1 et CTA « Appeler » dans la flottaison (log `.logs/pda-mesure.log`).
18. Mobile 390 : scrollWidth 390 sur 4 pages (`.logs/pda-mesure.log`), titres 24-26vw, saut en bande scroll-snap.

# DESIGN : La Dolce Vita, Boninne (variante awwwards)

## Brief
- **Sujet** : pizzeria italienne de Boninne (Namur), route d'Hannut 242. Baseline du client : « Des pizzas artisanales cuites au feu de bois ». Raison sociale BCE : La Pizzeria de Boninne.
- **Publics** : le midi (actifs du quartier), le soir (familles, couples), habitués de Boninne, emporteurs et livraison, groupes (événement privé).
- **Métier du site** : réserver (téléphone d'abord), venir (adresse, horaires), lire la carte (86 plats, aujourd'hui en PDF).
- **Ressources** : 86 plats réels et prix, horaires, téléphone, Facebook, logo noir et or, UNE photo (pizza devant la bouche du four, probablement du stock : créditée « illustrative »). Pas de chef, pas d'équipe, pas d'e-mail, pas d'avis.
- **Contraintes** : site statique Astro, `base` `/pizzeria-de-boninne/awwwards/`, pas de backend de réservation, noindex.
- **Hypothèses** : voir `src/data/site.ts` et ETAT.md. Aucun contenu fictif n'a été ajouté (aucun `placeholder`).

## Trois concepts (trois territoires)
| | A. La bouche du four | B. Deux services | C. Le 242 |
|---|---|---|---|
| Territoire | matière du métier (feu, voûte) | rythme horaire | lieu (route d'Hannut, numéro) |
| Phrase | Le site est le mur de l'âtre : tout s'ouvre par une arche | La journée est une règle de 12 h à 22 h avec un trou de 14 h à 18 h | Une adresse devient un monument |
| Règle de mise en page | une seule courbe autorisée : le haut en arche ; tout le reste est droit | deux blocs, midi et soir, séparés par une pause | le numéro en grand sert de repère |
| Verbe | enfourner | rythmer | situer |
| Voix typo | serif contrasté, italique braise | chiffres tabulaires | chiffres géants |
| Palette | suie, farine, braise | encre et papier | gris route |
| Signature | l'arche s'ouvre (clip) sur la photo | la règle des heures se remplit | le 242 défile |
| Ancre | four à bois traditionnel (site du client), photo avec bouche du four visible | horaires réels mardi à samedi 12 h à 14 h et 18 h à 22 h | Route d'Hannut 242 |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 5 / 2 | 3 / 3 / 5 / 4 | 3 / 2 / 4 / 4 |

**Test de l'échange** : A ne tient qu'avec une pizzeria au four à bois (la photo montre l'arche réelle) ; B tient avec tout restaurant à coupure ; C avec toute adresse. **Choix : A.** B fournit un détail (la règle des heures de l'accueil et de la page réservation), C est écarté.

## Concept Card
- **Idée** : la maison est une bouche de four ; chaque image, chaque pied, chaque porte est une arche, le reste du site est droit comme un mur de brique.
- **Métaphore** : enfourner. On met la page, la photo, le visiteur dans la bouche du four ; la braise est le seul accent.
- **Signature (et recette)** : l'arche du hero s'ouvre en `data-reveal="clip"` (motion.md, clip wipe) puis, en phase 2, elle grandit au scroll jusqu'à cadrer la photo (recette `reveal` + `data-parallax` interne) ; la braise du pied palpite au repos.
- **Émotion (3 premières secondes)** : chaleur et appétit : une pizza dorée devant le feu, « La Dolce Vita » en grand, un numéro à appeler.
- **Verbe** : enfourner.
- **Capture** : l'arche de la photo à côté du titre « La Dolce Vita », braise orange sur suie.
- **Ancre** : four à bois traditionnel, 12 ans à Boninne, Route d'Hannut 242, mardi à samedi midi et soir.
- **Théâtre** : loader non (le site informe vite, un compteur retarderait l'appel) ; GL non (une seule photo de 800 px, la matière du concept est une forme CSS, pas un shader).

Le concept tient jusqu'au pied (porte en arche avec la braise), à la carte (rubriques en rail, planche farine), à la réservation (heures en règle) et à la 404 (arche vide, pelle vide).

## Système
**Palette** (références : briques réfractaires de four napolitain, farine de type 00, braise de chêne ; affiches italiennes des années 60) :
`ground` suie #15100d, `ink` farine #f2e9d8, `muted` cendre #b3a58f, `line` farine à 18 %, `accent` braise #f0622a, `curtain` brique #7a2a16. Thème « farine » (carte) : ground #f2e9d8, ink #1b1410, muted #6a5b4b, accent #b23d0e. Le défaut n° 1 (crème, serif, terracotta) est écarté pour le fond : le site est sombre, la farine n'apparaît en fond que sur la carte, par choix de lisibilité (86 plats).

**Typo** : Zodiak 700 (display, romain et italique, Fontshare) + Switzer 400 et 600 (corps et UI). Quatre fichiers, deux préchargés. Échelle fluide `--t-mega` 3,4 à 11 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 18 px, `--t-s`, `--t-xs`. Display : interlettrage -0,03 à -0,04 em, interligne 0,88 à 1, `text-wrap: balance`. Prix `tabular-nums`, espaces insécables (« 12,50 € », « 12 h »), apostrophes courbes, « œ ».

**Grille** : 12 colonnes (une colonne au téléphone), lignes fortes : le bord gauche (colonne 1) et l'axe de la colonne 7 (paire, histoire, réservation). Quatre humeurs d'espacement (statement très aéré, index serré, paire décalée, services). Règle de rayon : seul `--arch` (haut en demi-cercle) existe.

**Mouvement (planifié, phase 2)** : easing `ease.out` et `ease.soft`, durées 0,4 à 0,6 s ; verbe enfourner = entrées par le bas dans l'arche. Rôles de hover : CTA = remplissage en arche qui monte ; nav et liens = soulignement qui s'écrit ; plats et index = filet braise et décalage. Repos : la braise du pied palpite (petite arche qui respire) ; l'arche du wordmark s'allume au survol.

**Plan de composition** (accueil) : 1 poster (titre + arche) ; 2 statement (une phrase) ; 3 index de la carte (liste) ; 4 paire asymétrique (Crée ta pizza) ; 5 données (règle des heures) ; 6 pied final (porte en arche). Carte : titre, rail sticky, rubriques en 4/8 colonnes avec titre collant. Histoire : titre, paire asymétrique, plaque du logo. Réservation : appel + horaires/adresse, puis quatre formules. Mobile 390 px : colonne unique, titre re-réglé (`--t-mega` 17 vw), rail en `overflow-x` + `scroll-snap`, nom du restaurant réduit à l'arche dans l'en-tête sous 30 rem.

**Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur (a) hero texte gauche, image droite : l'image est une arche coupée sur le feu réel ; (b) index de rubriques : lignes prix en fourchette réelle ; (c) bouton plein : le remplissage est une arche. Changés.

## Sur-utilisation de la skill (phase 1, preuves)
1. Trois concepts notés, ancre, test de l'échange : tableau ci-dessus. [x]
2. Aucun exemple travaillé de concepts.md (ni braise qui refroidit, ni pavage, ni cadre) : l'arche est une forme de four, pas un cadre. [x]
3. Concept Card au format exact, verbe « enfourner » : ci-dessus. [x]
4. Concept au pied (`SiteFooter.astro`, `.site-footer__door`), à la carte (`.rail`, thème farine), à la réservation (`.ruler`), à la 404 (`.nf__arch`). [x]
5. Moment signature : arche du hero (`index.astro` `.hero__media`, `data-reveal="clip"`), recette phase 2 notée. [x]
6. Palette 6 rôles, références nommées : ci-dessus, `tokens.css:8-15`. [x]
7. Aucun des 8 défauts : pas de dégradé violet, pas de verre dépoli, pas d'eyebrow systématique (un seul, hero), pas de 01/02/03, pas d'Inter/Fraunces/Playfair. [x]
8. Test de généricité : ci-dessus. [x]
9. Détails 7 vers 8 : sélection (`::selection` engine.css), focus braise (`:focus-visible` accent), favicon d'identité (`public/favicon.svg`, arche et braise), pied en composition (`SiteFooter`), 404 dans le concept [x] ; OG composée : à faire en phase 3 (`public/og.png` absent). [partiel]
10. Polices : `public/fonts/` (4 woff2), `tokens.css:2-5`, préchargements dans `Base.astro`. [x]
11. Échelle fluide unique : `tokens.css` `--t-*`. [x]
12. Display réglé : `site.css` `.display`, `.h-mega`. [x]
13. Corps 16 à 18 px, UI 12 à 14 px, mesure `p { max-width: 62ch }`. [x]
14. Typographie française : insécables dans `format.ts` et les pages, apostrophes courbes. [x]
15. Grille 12 colonnes, lignes fortes (col. 1, col. 7), pas de cadre quatre coins (justifié : le concept est l'arche). [x]
16. Une famille de section au plus une fois par page : accueil poster, statement, index, paire, données, pied. [x]
17. Hero en 3 s : nom, cuisine, deux actions (mesures 1440 et 390 dans ETAT.md). [x]
18. Mobile 390 recomposé : `site.css` `@media (max-width: 40rem)` et `30rem`, rail en scroll-snap. [x]

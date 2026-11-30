# DESIGN.md : Loco (Loco Lunch), variante awwwards

## Brief
- Sujet : Loco, comptoir de lunch à emporter, Rue de Bruxelles 80, Namur. 15 recettes en wrap, sandwich ou salade, trois niveaux de prix (5,50 à 11 €), lundi au vendredi 11 h à 14 h. Réservation du lunch par téléphone avant 11 h, retrait au comptoir. Business lunch dès 5 personnes (e-mail, veille avant 14 h).
- Publics : actifs du centre de Namur à midi (vite, sans file), habitués, équipes qui commandent pour une réunion.
- Métier du site : choisir une recette, appeler avant 11 h, savoir où et quand. Pas de réservation de table.
- Ressources : 12 photos de cuisine et de salle (aucune de plat fini), logo et 4 tuiles de l'identité (L rose/vert, O vert/orange, C brique/rose, fleur bleu/jaune).
- Contraintes : statique, `base` /loco-lunch/awwwards/, pas de backend.
- Hypothèses : voir `src/data/site.ts` (pas d'avis, pas de soupes, pas de date d'ouverture, horaires du site client, pas de parking inventé).

## Concepts (trois territoires)
| # | Territoire | Phrase | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|
| A | Matière et identité (carrelage de la cuisine + blocs du logo) | « Carreaux fous » : le site est un mur de carreaux, un carré de couleur par humeur, quinze recettes = quinze carreaux. | Logo en 4 blocs L-O-C-O, carrelage blanc de la cuisine (photos 02, 12), 15 recettes | 4 | 5 | 5 | 1 |
| B | Nom / étymologie | « Loco = fou » : tout dérape un peu (lettres qui se décalent, mots qui s'échappent). | Sens espagnol du nom | 3 | 4 | 4 | 3 |
| C | Rythme horaire | « Le coup de midi » : une horloge 11 h à 14 h qui pilote la page. | Fenêtre 11 h à 14 h, réserver avant 11 h | 3 | 4 | 3 | 4 |

Choix : A, parce qu'elle part de ce que le client possède déjà (un système de blocs carrés) et tient du héros au pied. Test de l'échange : la phrase échoue avec un autre restaurant (le logo 2 x 2 et les 15 recettes sont à Loco). Écartés : B fournit le ton de la copie (« Aucune n'est sage »), C fournit la mention « Avant 11 h, on réserve. À midi, on retire. ».

## Concept Card
- Idée : le site est un mur de carreaux ; chaque section est un carreau d'une couleur de l'identité Loco.
- Métaphore : le carrelage blanc de la cuisine, devenu coloré comme le logo (4 blocs carrés).
- Signature (et recette) : la mosaïque 2 x 2 du héros dont les carreaux se retournent un à un (motion.md, flip par stagger) puis le mur de 15 carreaux qui se retourne au scroll ; phase 2.
- Émotion (3 premières secondes) : un coup de couleur franc, drôle, appétissant, on lit « Loco, lunch, Namur, appeler ».
- Verbe : retourner (un carreau se retourne sec, sans fondu).
- Capture : le héros rose avec « Loco » en méga et la mosaïque 2 x 2 de l'identité.
- Ancre : logo en blocs L-O-C-O, 15 recettes sur 3 paliers de prix, carrelage de la cuisine.
- Théâtre : loader non (comptoir à emporter, le visiteur veut l'horaire et le téléphone, la transition de page suffit) ; GL non (les couleurs plates et les photos nettes font le travail, aucun gain pour un lunch).

Du héros au pied : mosaïque (accueil), mur des 15 carreaux, paliers colorés de la carte, 404 « Il manque un carreau », pied avec L-O-C-O en quatre carreaux colorés, favicon et OG en 2 x 2.

## Système
- Palette (rôles) : `ground` rose #F6B1AD (carreau L) ; `ink` vert-noir #14261A ; `muted` #573D3A ; `line` ink à 28 %; `accent` #A81D0A ; `curtain` #14261A. Humeurs : vert #3B5B43 (texte #FCD5D1, accent jaune), jaune #E6D500 (accent bleu #1E5A7C), noir #0E0E0E (texte #F6EFE6, accent jaune). Références : aplats du logo Loco et des tuiles fournies. Défaut n° 1 (crème, serif, terracotta) évité : fond rose franc, sans serif display.
- Typo : Clash Display 600/700 (display, titres, prix) et General Sans 400/500 (corps, UI), Fontshare, `font.mjs`. Échelle fluide `--t-mega` 5 à 20 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 18 px, `--t-s` 14 px, `--t-xs` 12 px. Display : interlettrage -0.025 à -0.04em selon la taille, interligne 0,8 (méga) à 1, `text-wrap: balance`. Prix `tabular-nums`, espaces insécables « 5,50 € », « 11 h ».
- Grille : 12 colonnes (gutter fluide), lignes fortes : bord gauche du gutter et colonne 8 (texte/mosaïque). Humeurs d'espacement : serré (`--u` x 4), standard (x 7), haut (x 10). Rayon 0 partout (carreaux).
- Mouvement (phase 2) : eases `ease.out|inOut` de l'engine ; durées 0,25 s (survol), 0,6 à 0,7 s (transition). Verbe : retourner. Hovers : CTA = décalage de -4px avec ombre dure ; carreau = translation + rotation -1,5° ; liens texte = soulignement qui s'épaissit ; nav = soulignement qui se remplit. Repos : la mosaïque du héros se retourne lentement une tuile à la fois (idle driver, phase 2).
- Plan de composition (accueil) : héros = poster (texte + mosaïque 2 x 2) ; mur = grille 5 x 3 ; cuisine = paire asymétrique ; façade = média plein cadre ; heures = statement + données ; pied = L-O-C-O en 4 couleurs. Carte : liste index par palier (3 humeurs), bloc « Et aussi » (paire). Histoire : statement, paire, valeurs, bande filmstrip, appel. Réservation : étapes en 3 cases, infos pratiques, pied d'appel. Mobile 390 : mosaïque sous le texte, mur 3 colonnes, prix du palier en ligne, filmstrip en `overflow-x` + `scroll-snap`.
- Test de généricité : un modèle atterrirait sur crème/serif/hero photo plein écran ; changé en rose franc, aplats colorés, mur de 15 carreaux, titres Clash.

## Sur-utilisation de la skill (phase 1)
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. Aucun exemple travaillé de concepts.md (ni braise, ni pavage de carte, ni solde, ni cadre).
3. Concept Card exacte : ci-dessus, verbe « retourner ».
4. Concept au pied (`Footer.astro` L-O-C-O en 4 couleurs), carte (`carte.astro`, humeurs par palier), réservation (étapes en cases), 404 (`404.astro`, mur avec un trou).
5. Moment signature : mosaïque du héros qui se retourne, recette flip/stagger de motion.md (phase 2).
6. Palette 4 à 6 rôles, références réelles : `tokens.css:1-3,12-30`.
7. Defaults évités : pas de crème+terracotta, pas d'acide sur noir (jaune seulement en accent, sur le noir du logo), pas de dégradé, pas de verre, pas d'eyebrow systématique, pas de 01/02/03 décoratif (les chiffres des étapes sont de vraies étapes), pas d'Inter/Fraunces/Instrument/Playfair.
8. Test de généricité : ci-dessus.
9. 7 à 8 : sélection (`engine.css` ::selection), focus dans l'accent (`:focus-visible` accent par humeur), favicon 2 x 2 (`public/favicon.svg`), OG composée (`public/og.png`), pied en composition, 404 dans le concept ; OG/icônes à raffiner en phase 3.
10. Polices : 4 fichiers WOFF2 (`public/fonts`), 2 préchargés (`Base.astro`).
11. Échelle fluide unique : `tokens.css`, sauts 20 rem / 6,5 rem / 3,4 rem / 1,75 rem.
12. Display réglé : `site.css` `.display*` (interlettrage par taille, interligne, balance).
13. Corps 16 à 18 px, interligne 1,5, mesure 62ch ; UI 12 à 14 px ; contrastes calculés par humeur (vert/rose 5,5, noir/crème élevé).
14. Typographie française : insécables dans `site.ts` (`euro()`), apostrophes courbes, « » absentes.
15. Grille 12 colonnes (`.grid`), lignes fortes, cadres 2 px (`.cadre`) comme équivalent des quatre coins.
16. Une famille de section au plus une fois par page : vérifié par plan.
17. Hero en 3 s : nom, offre, horaire, téléphone au-dessus de la flottaison (mesure ci-dessous).
18. Mobile 390 recomposé : `site.css` media 720/860 ; mesures : h1 [16,96,358,79], mosaïque [16,392,358,358], scrollWidth 390 (journal `.logs/loco-mesure.log`).
Mesure hero (x, y, l, h) : 1440 h1 [33,181,788,255] mosaïque [854,121,554,554] ; 1280 h1 [30,147,699,228] ; 1024 h1 [26,111,556,185] ; aucun `.display` sous le gutter, aucun débordement horizontal (1440 et 390, 4 pages).

# Casa Mia, variante awwwards : DESIGN.md

## Brief
- **Sujet** : Casa Mia, pizzeria familiale de village, Rue de la Sitrée 1, 5020 Vedrin (Namur). Pizzas au four à bois, pâtes, escalopes ; plus de douze ans d'existence (la-carte.be). Entité BCE : Famiglia Dell'Aquila.
- **Publics** : habitués du village (soir, réservation par téléphone), familles (plats enfants, terrasse), gens de passage qui cherchent « pizzeria Vedrin » sur téléphone, clientèle du vendredi midi.
- **Métier du site** : appeler pour réserver (tel en premier), lire la carte (150 lignes), savoir quand c'est ouvert, trouver l'adresse.
- **Ressources** : 14 photos du client en basse définition (seule la salle fait 800 px) ; carte complète d'octobre 2023 ; aucune équipe nommée, aucun avis, aucune baseline.
- **Contraintes** : statique, servi sous `base` `/casa-mia-vedrin/awwwards/`, réservation sans backend, aucune donnée inventée.
- **Hypothèses** : voir RAPPORT.md (baseline rédigée, e-mail de la société à confirmer, carte de 2023, four à bois repris du dossier).

## Trois concepts, trois territoires
| | A. La nappe (formel + lieu) | B. Des prénoms à table (nom + culture) | C. Le temps de cuisson (matière) |
|---|---|---|---|
| Phrase | Le site est la nappe à carreaux de la salle ; chaque page se pose dessus. | La carte est un tableau d'appel : les prénoms qui signent les plats se lèvent à table. | Chaque pizza a son temps de four, la page s'organise en fournées. |
| Règle de mise en page | Le carreau est le module unique (bandes, plaques, espacements). | Le prénom est le titre de chaque ligne. | Rythme horaire, lignes de minuterie. |
| Verbe | dresser | appeler | enfourner |
| Voix typo | Archivo large et gras, majuscules. | Capitales espacées, prénoms en grand. | Chiffres tabulaires, mono. |
| Palette | Tables noires, rouge vichy, blanc de nappe. | Brique, encre. | Braise, cendre. |
| Signature | La nappe se déroule sur le fond noir (clip-path + variable de progression, motion.md « reveal par masque »). | La ligne se lève au survol (translate). | Compte à rebours scrubé. |
| Frame partageable | Poster noir « CASA MIA » et nappe en bande. | Colonne de prénoms. | Minuteur. |
| Ancre | Photos 11 et 12 : nappes rouges et blanches réelles ; salle sombre aux tables noires (photo 01). | Dima, Pietro, Gianni, Salvo, Riccardo, Graziella, Bruno, Loli signent des plats dans donnees.json. | Photos 04 et 05 : le four. Aucun temps de cuisson n'est donné. |
| Originalité / adéquation / faisabilité / portabilité (bas = mieux) | 4 / 5 / 5 / 2 | 4 / 3 / 4 / 1 | 2 / 3 / 3 / 4 |

**Test de l'échange** : A ne survit pas chez un restaurant sans nappes à carreaux (la vichy est dans les photos du client). B ne tient que chez lui (les prénoms de sa carte) mais ne couvre que 8 lignes sur 150. C tient chez n'importe quelle pizzeria et repose sur une donnée absente : écarté. **Choix : A**, raison : seul concept qui porte la carte entière, la lacune de photos (le carreau remplit l'image) et la 404. B fournit un détail : la rubrique « Des prénoms sur la carte » (page La maison). C n'apporte rien.

## Concept Card
```
Idée :        Casa Mia dresse la table : le site est la nappe à carreaux de la salle, et chaque page se pose dessus.
Métaphore :   La nappe vichy. Deux bandes translucides se croisent, l'intersection fonce : c'est la grille, la carte, la plaque de texte et le pied.
Signature :   La nappe se déroule sur le fond noir (section et pied), piloté par une seule variable de progression --nappe ; recette motion.md « reveal par masque (clip-path) + scrub ». Idle : la bande dérive d'un demi-carreau en 60 s.
Émotion :     3 premières secondes : une salle noire, un nom énorme, un coin de nappe rouge qui dépasse de la photo. On sait qu'on est chez quelqu'un, et le numéro est sous le pouce.
Verbe :       dresser (poser à plat, lentement, du haut vers le bas ; ease.out, 0,5 à 0,9 s ; rien ne rebondit)
Capture :     Le poster d'accueil : « CASA MIA » crème sur noir, photo de la salle posée sur un carré de vichy.
Ancre :       Les nappes à carreaux rouges et blancs et les tables noires photographiées dans la salle du client (photos 01, 11, 12).
Théâtre :     Loader : non (site de quartier, première image déjà au premier octet, 90 Ko de police). GL : non (le carreau est du CSS, un shader n'ajouterait rien et coûterait en phone).
```

## Système
**Palette (rôles)** : `ground #1d1917` (tables noires, murs anthracite de la salle, aussi fond du site actuel), `ink #f5f0e8` (blanc de nappe), `muted #bfb4a8`, `line` blanc à 20 %, `accent #f2674f` (rouge vichy éclairci pour le noir, 5,7:1), `curtain #7a2218` (mur brique), plus `paper #f5f0e8` / `paper-ink #231a17` pour les sections nappe et `vichy 214 56 43` pour les carreaux. Références : photos du client (nappes, murs rouge brique, tables noires). **Défaut n° 1 écarté** : le blanc de nappe n'est pas une crème éditoriale (pas de serif, pas de terracotta, le rouge est un rouge vichy vif) ; il est justifié par les nappes réelles.
**Typo** : une seule famille variable, Archivo (Google, OFL, `font.mjs`, un fichier woff2 de 88 Ko, latin). Rôles par chasse : display `font-stretch 125%`, graisse 800 à 900, capitales ; titres moyens 112 % graisse 700 ; corps et UI 100 % graisse 400 à 600. Échelle fluide `--t-mega` 4,4 à 17 rem, `--t-xl` 2,7 à 8,5 rem, `--t-l` 1,9 à 4,4 rem, `--t-m`, `--t-body` 16 à 18 px, `--t-s` 14 px, `--t-xs` 13 px. Interlettrage : mega -0,05 em, xl -0,04 em, l -0,03 em ; interligne 0,86 / 0,9 / 0,98 ; `text-wrap: balance` ; prix `tabular-nums` ; insécables (« 9,00 € », « 18 h », « : ») et apostrophes courbes par `src/lib/typo.ts` ; descendantes non coupées (pas de masque en phase 1).
**Grille** : 12 colonnes (4 au téléphone via empilement), gouttière `--gutter` 16 à 40 px, lignes fortes : colonne 1 (texte) et colonne 7 (média) ; humeurs d'espacement `--serre`, `--normal`, `--aere`. Le **carreau** (`--carreau` 26 à 52 px) est le module de toutes les bandes. **Rayon** : 0 partout (un carreau est carré).
**Mouvement (planifié, phase 2)** : famille `ease.out|inOut|soft`, durées 0,5 s (petit), 0,9 s (nappe), 1,1 s (transition de page : rideau brique puis nappe). Verbe « dresser » : translation de 1 carreau vers le bas + opacité ; jamais de rebond. Rôles de hover : (1) CTA : le carreau se vide (fond plein vers contour, 0,25 s), (2) nav et liens : soulignement qui se dessine de gauche à droite, (3) lignes de carte et d'index : la ligne se décale d'un demi-carreau et prend l'accent, aperçu de photo au curseur sur desktop, vignette au toucher. Repos : la bande de nappe du pied et des séparateurs dérive lentement (horloge GSAP, pause hors champ, coupée sous reduced motion).
**Plan de composition** (famille, une fois par page) :
```
Accueil  : poster (nom géant + photo sur carré de vichy) / statement sur nappe (3 mots en escalier) / index de la carte (lignes pleines) / paire asymétrique le four / données : la semaine (7 jours) / mur de photos sur nappe / pied (mot géant + fiche)
Carte    : tête + nav sticky / bande nappe / lignes d'index par catégorie (titre collant à gauche, plats à droite, pizzas en deux colonnes) / bande / boissons en listes
Maison   : tête / nappe : prose + 2 photos / statement-liste des prénoms / pratique (2 colonnes sur nappe)
Réserv.  : tête / média-action (numéro géant) + données (adresse, horaires) / nappe : formulaire mailto / pied
404      : « 404 » rempli de vichy / h1 / retours
```
Mobile 390 : titre à deux lignes `CASA / MIA` (22,5 vw), semaine en liste verticale, mur en bande `overflow-x` avec `scroll-snap`, statement re-réglé (chasse 100 %, 9,6 vw), nav toujours visible (3 liens), CTA en pile.
**Test de généricité** : « un modèle atterrirait-il ici ? » Oui à (1) hero centré sur dégradé : changé en poster noir à grille et photo décalée sur vichy ; (2) trois cartes égales pour les catégories : changé en index à lignes pleines ; (3) crème et terracotta : justifié et reconstruit (grotesque large, rouge vichy, noir) ; (4) 01/02/03 : aucun.

## Sur-utilisation de la skill (preuves)
1. [x] Trois concepts, trois territoires (formel et lieu / nom et culture / matière), notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (ni braise qui refroidit, ni pavage, ni gril, ni cadre, ni solde, ni phrase unique) : la nappe est un système de bandes, pas un cadre ni un pavage de cartes.
3. [x] Concept Card au format exact, verbe « dresser » défini.
4. [x] Concept au pied (`.pied__nappe`, site.css), à la carte (`.bande`, titres sur nappe), à la réservation (nappe du formulaire), à la 404 (`.nf__num` rempli de vichy).
5. [x] Moment signature : nappe qui se déroule, recette reveal par masque + scrub, planifiée (phase 2) ; ses états statiques existent (`.nappe`, `.bande`).
6. [x] Palette 6 rôles, références réelles nommées (photos 01, 11, 12 du client).
7. [x] Défauts évités : crème+terracotta (justifié), pas de dégradé violet, pas de verre dépoli, pas d'eyebrow sur chaque titre (un seul `.label` dans la fiche), pas de 01/02/03, pas d'Inter/Fraunces/Instrument/Playfair.
8. [x] Test de généricité : quatre oui changés (ci-dessus).
9. [~] Détails 7 vers 8 : sélection (`::selection` engine.css), focus en accent (`:focus-visible`), favicon de l'identité (public/favicon.svg, carré vichy), OG composée (public/og.png, à raffiner en phase 3), pied en composition (`.pied`), 404 dans le concept. Reste phase 3 : vérifier en navigateur.
10. [x] Polices : Archivo variable, un fichier de 88 Ko, préchargé (Base.astro:64).
11. [x] Échelle fluide unique `--t-*` (tokens.css), sauts 17 rem / 8,5 rem / 4,4 rem.
12. [x] Display réglé : interlettrage et interligne par taille (site.css `.d-mega` à `.d-l`).
13. [x] Corps 16 à 18 px, interligne 1,55, mesure `.prose` 62 ch, UI 13 à 14 px en AA.
14. [x] Typographie française : `src/lib/typo.ts`, insécables écrits en `&nbsp;`, apostrophes courbes (aucun tiret cadratin : grep vide).
15. [x] Grille 12 colonnes, lignes fortes colonne 1 et 7, cadre : carré de vichy décalé en coin sur le hero (équivalent justifié du cadre : le carreau).
16. [x] Une famille de section au plus une fois par page (plan ci-dessus).
17. [x] Hero en 3 s : nom, « pizzeria familiale », bouton « Appeler le 081 21 50 22 » dans le premier écran (mesure : cta à y 476 px sur 900).
18. [x] Mobile 390 recomposé : mesures Playwright 390×844, débordement 0 sur les 5 pages ; strips `overflow-x` + `scroll-snap`.

## Mesures du hero (Playwright, getBoundingClientRect, page d'accueil)
1440×900 : h1 [27,128,1404,316], CTA [36,476,310,533], média [738,359,1404,829]. 1280×720 : h1 [25,120,1247,287], CTA [33,438,305,494], média [656,327,1247,744]. 1024×768 : h1 [22,106,996,241], CTA [28,409,293,465]. 390×844 : h1 [17,64,373,211], CTA [17,311,263,363], média [17,515,358,756]. Aucun `.display` à moins du gutter ; aucun débordement horizontal.

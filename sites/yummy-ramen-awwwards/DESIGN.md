# DESIGN.md : Yummy Ramen, variante awwwards « kenbaiki »

## Brief

- **Sujet** : Yummy Ramen, ramen japonais, Rue de Bruxelles 26, 5000 Namur. Cuisine « Vegan Friendly » selon le site du client. Budget 12 à 22 € par personne.
- **Publics** : midi (actifs du centre, un bol vite et bon), soir (couples, amis), étudiants et touristes (prix lisibles), végétariens, commande à emporter.
- **Métier** : appeler (081 43 50 06, aucune réservation en ligne), venir (adresse, deux services), choisir (la carte). Commande en ligne du client en lien externe.
- **Ressources** : 1 photo réelle de qualité (ramen), 3 photos au rendu de banque d'images (gyoza, tempura, yakitori, origine à confirmer, marquées), carte complète de 89 lignes lue sur la carte imprimée 2024.
- **Contraintes** : site statique Astro, `base` /yummy-ramen/awwwards/, noindex, pas de backend.
- **Hypothèses** : voir l'en-tête de `src/data/site.ts` (adresse Namur retenue contre le siège BCE de Dinant ; horaires du site ; e-mail inconnu donc aucun mailto ; histoire et équipe inconnues donc rien d'inventé, bloc `placeholder`).

## Trois concepts

| | A. Kenbaiki (matière) | B. Le bol qui crépite (process) | C. Deux services (formel) |
|---|---|---|---|
| Idée | Le site est un distributeur de tickets de ramen-ya : on appuie sur une touche, un ticket sort | Page qui monte en chaleur comme un bol de pierre | La page se coupe en deux horaires, jour et nuit, midi et soir |
| Territoire | matière du métier (la commande) | matière (la chaleur) | rythme horaire |
| Règle de mise en page | colonnes de touches allumées, index à points de conduite, sections « ticket » sur papier thermique | gradients de chaleur par section | deux moitiés de page |
| Verbe | appuyer | chauffer | alterner |
| Voix typo | gothique large de signalétique + monospace de ticket | serif chaud | grotesque neutre |
| Palette | coque noire, ambre de bouton allumé, papier thermique | braise, crème | jour crème, nuit bleue |
| Signature | la touche s'enfonce, le ticket s'imprime | bouillon qui bout (GL) | bascule jour/nuit au scroll |
| Ancre | **menus A à E** à 15,80 € : cinq lettres, cinq touches | « bol en pierre » annoncé mais absent de la carte | deux services 12 h à 15 h 30 et 18 h à 22 h 30 |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 5 / 2 | 3 / 3 / 3 / 4 | 3 / 4 / 4 / 3 |

**Choix : A.** Test de l'échange : « appuyez sur votre lettre, cinq menus à 15,80 € » ne tient avec aucun autre restaurant ; la phrase s'appuie sur les menus A à E de la carte. B est écarté (la chaleur est un réflexe de ramen, déjà proche d'un exemple interdit, le bol en pierre n'est pas à la carte). C fournit un détail : la section « Deux services » de l'accueil et les deux lampes du pied (midi, soir) à côté de la lampe rouge du lundi.

## Concept Card

- **Idée** : le site est le distributeur de tickets d'un ramen-ya. Chaque choix est une touche allumée ; chaque réponse est un ticket.
- **Métaphore** : choisir son bol, c'est appuyer sur un bouton et recevoir un ticket (kenbaiki, le distributeur à l'entrée des ramen-ya japonais).
- **Signature (et recette)** : la touche s'enfonce (`translate` de 4 px, ombre qui se réduit, fond ambre) puis le ticket sort du bas de la touche (bande de papier qui se déroule en `clip-path`, `ease.out`, 0,6 s). Recette motion.md : press + reveal par clip-path. Phase 2.
- **Émotion (3 premières secondes)** : appétit et envie de décider : un nom énorme, un bol fumant en fenêtre éclairée, un prix, un bouton « Appeler ».
- **Verbe** : appuyer.
- **Capture** : le panneau des cinq touches A à E, l'une enfoncée en ambre, son ticket à moitié sorti.
- **Ancre** : les menus A à E à 15,80 € (carte imprimée 2024) ; adresse Rue de Bruxelles 26.
- **Théâtre** : loader non (le site doit afficher un prix et un bouton en 3 s, un loader retarderait l'appel) ; GL non (la matière est un panneau et du papier, le DOM suffit ; la photo héros porte l'image).

## Système

**Palette** (rôles, contrastes mesurés sur le fond) :

| Rôle | Hex | Usage |
|---|---|---|
| ground | `#0e0d0c` | coque noire du distributeur |
| surface | `#1a1816` | façade des touches |
| ink | `#f2ede2` | papier thermique (14,5:1 sur ground) |
| muted | `#a8a193` | 7,6:1 sur ground |
| line | `#3a352e` | joints entre les touches |
| accent | `#ffb21a` | ambre du bouton allumé (11,6:1) ; texte `#14100a` dessus |
| curtain | `#c8281d` | rouge du bandeau de ticket, volets de transition |
| papier / papier-fg / muted / accent | `#f1ecdf` / `#15120f` / `#5a5348` / `#9a4b00` | sections ticket (6,3:1 et 5,6:1) |
| ferme | `#ff6a55` | lampe « fermé » du lundi |

Références réelles : l'ambre et le noir du site actuel du restaurant (jaune d'or #fcc24a sur noir), distributeurs de tickets Ippudo et ramen-ya japonais (touches lumineuses, ticket thermique). Écart au défaut n° 1 (crème, serif, terracotta) : la crème n'est que le papier des sections ticket, jamais le fond du site ; aucun serif ; l'accent est un ambre, pas une terracotta. Ambre sur noir n'est pas un « acide sur noir » : c'est la couleur des boutons rétro-éclairés, reprise du site client.

**Typographie** : Dela Gothic One 400 (display, signalétique large, gothique de devanture) et IBM Plex Mono 400 et 500 (corps et interface, voix du ticket thermique). Source Google Fonts, 3 fichiers latin (43 Ko), 2 préchargés. Échelle fluide `--t-mega` 3,4 à 12 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 17 px, `--t-s` 14 px, `--t-xs` 13 px. Display en capitales, interlettrage négatif par taille (-0,035 em mega, -0,03 xl, -0,02 l), interligne 0,88 à 1. Prix en `tabular-nums` (monospace). Insécables dans « 15,80 € » via `prix()`. Guillemets « » et apostrophes ’.

**Grille** : 12 colonnes (4 au téléphone), gouttière fluide, deux lignes fortes : le bord gauche du nom (colonne 1) et la colonne 8 (fenêtre du hero, photos, liste des services, infos de réservation). Trois humeurs d'espacement : `--serre`, `--normal`, `--aere`, `--entracte`. Une règle de rayon : 4 px (touches, tickets, photos) ; seules les lampes sont rondes.

**Composition (familles par page)**
- Accueil : poster (nom et fenêtre éclairée) ; index de touches (menus A à E) ; ticket (bols) en paire asymétrique avec deux photos ; données horaires (deux services) ; statement (note 4,4 et un avis) ; pied final. Chaque famille une seule fois.
- Carte : poster court ; barre de catégories collante ; index à points de conduite par catégorie avec titre collant et photo ; menus A à E en index gros.
- La maison : texte étroit et photo, bloc `placeholder` en pointillés, trois chiffres ; CTA.
- Réservation : téléphone en display, infos en colonne 8 ; 404 : ticket non imprimé.
- Mobile 390 : titre recalé à `(100vw - 2 gutter) / 4,9` (nom du hero) et `/ 7,1` (titres de page), fenêtre du hero sous le titre, touches en strip `overflow-x` + `scroll-snap`, nav en deuxième ligne, tableaux d'horaires en flex.

**Mouvement (à planifier, phase 2)** : easing de l'engine `ease.out` pour la sortie du ticket, `ease.inOut` pour la transition. Transition de page : deux volets rouges qui balaient de gauche à droite (bandeau de ticket), 0,6 s par sens (déjà dans `motion/setup.ts`). Rôles de hover : CTA et touches = s'enfoncer (translate 2 à 4 px, ombre réduite) ; nav = filet ambre ; photos = aucun traitement de plus ; liens texte = soulignement permanent, couleur au survol ; utilitaires = couleur. État de repos : la lampe d'en-tête respire (opacité 0,7 à 1, 3 s, sur l'horloge GSAP) ; le reste est immobile, décidé : un panneau de commande ne bouge pas tant qu'on n'appuie pas.

**Test de généricité** : « un modèle générique atterrirait-il ici ? » (1) héros nom + photo + deux boutons : oui, corrigé par le nom en mega coupé sur deux lignes, la photo en fenêtre éclairée et le bouton à ombre d'appui ; (2) trois colonnes de cartes : non, remplacé par une rangée de touches lettrées ; (3) témoignage en carte : non, une note géante et une phrase en display ; (4) pied en liens : corrigé en dernière touche (« À table. » et le numéro en display).

## Sur-utilisation de la skill

1. [x] Trois concepts, trois territoires (matière, process, formel), notés, ancre, test de l'échange : tableau « Trois concepts » ci-dessus.
2. [x] Aucun exemple travaillé : ni cadre, ni solde courant, ni braise qui refroidit, ni mise en place, ni phrase unique ; le concept vient du distributeur de tickets et des menus A à E (carte, `site.ts` ligne `menus`).
3. [x] Concept Card au format exact, verbe « appuyer ».
4. [~] Concept au pied (« À table. », ticket n° 26, deux lampes : `Footer.astro`), carte (index à codes R01, touche lettrée A à E), réservation (le numéro en display, l'ordre « on décroche »), 404 (ticket non imprimé : `404.astro`) ; le geste d'appui complet arrive en phase 2.
5. [x] Moment signature et recette : touche enfoncée puis ticket qui sort en clip-path (Concept Card), à construire en phase 2.
6. [x] Palette de 6 rôles plus papier, références nommées : tableau Palette.
7. [x] Défauts à éviter : crème/serif/terracotta (écarté, justifié), acide sur noir (justifié), dégradés violets (aucun), verre dépoli (aucun), eyebrow sur chaque titre (aucun : seuls les tickets portent une en-tête fonctionnelle), 01/02/03 décoratifs (aucun : les codes R01, A, B sont des codes de carte), Inter/Fraunces/Instrument/Playfair (aucun).
8. [x] Test de généricité : paragraphe ci-dessus.
9. [~] Détails 7 à 8 : sélection `::selection` (engine.css), focus dans l'accent (`:focus-visible`, papier : encre), favicon de l'identité (`public/favicon.svg`, une touche ambre), OG (capture de l'accueil par `og.mjs`, à composer en phase 3), pied en composition finale, 404 dans le concept.
10. [x] Polices : Dela Gothic One + IBM Plex Mono, 3 fichiers, 2 préchargés (`Base.astro`).
11. [x] Échelle fluide unique (`tokens.css`), grands sauts mega 12 rem / body 1 rem.
12. [x] Display réglé : interlettrage négatif par taille, interligne 0,88 à 1, `text-wrap: balance` (`.display`).
13. [x] Corps 16 à 17 px, interligne 1,5, UI 13 à 14 px en AA ; mesure limitée par `max-width` en `ch`.
14. [x] Typographie française : « » et ’, insécables par `prix()`, aucun tiret cadratin (`grep` de `src/` : 0).
15. [x] Grille 12 colonnes, lignes fortes colonne 1 et 8 ; cadre quatre coins non retenu : l'en-tête collant en haut et la ligne de séparation suffisent (le concept est un panneau, pas un cadre).
16. [x] Une famille de section au plus une fois par page (liste « Composition »).
17. [x] Hero en 3 s : nom, cuisine, ville, prix, bouton « Appeler » (`d-01-hero.png`, 1440 x 900).
18. [x] Mobile 390 recomposé : mesures `yr-mesure` (0 débordement horizontal sur 5 pages x 4 viewports, `.logs/yr-mesure.log`), strip de touches en `scroll-snap`.

Mesures (hero, `getBoundingClientRect`) : 1440x900 h1 x 33 à 821, CTA y 641 (visible), fenêtre x 854 ; 1280x720 CTA y 590 ; 1024x768 CTA y 521 ; 390x844 CTA y 801 ; tous les `.display` à `left` >= gouttière.

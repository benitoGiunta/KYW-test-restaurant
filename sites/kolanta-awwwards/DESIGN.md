# DESIGN.md : Ko Lanta, variante awwwards

## Brief
- Sujet : Ko Lanta, restaurant thaïlandais Asian fusion, chaussée de Dinant 717, Wépion (Namur). Salle contemporaine, 56 plats numérotés (1 à 53a), deux menus (A 38,90 €, B 49,90 €). Source : `data/restaurants/kolanta/`.
- Publics : midi (12 h à 14 h 30) et soir (18 h 30 à 22 h 30), habitués du bord de Meuse, familles et occasions spéciales, clients du menu à emporter.
- Métier : appeler pour réserver (téléphone seul), lire la carte, trouver l'entrée (derrière le centre médical).
- Ressources : 16 photos du client (salle, façade, enseigne, 9 plats), carte transcrite. Pas de logo isolé, pas d'équipe, pas d'e-mail, pas d'avis confirmé, pas de GPS.
- Contraintes : statique Astro, servi sous `base` `/kolanta/awwwards/`, réservation par `tel:` seulement.
- Hypothèses : voir RAPPORT.md (adresse du site et non du siège BCE, rubrique finale de la carte nommée par nous, aucun placeholder inventé).

## Concepts (trois territoires, notés sur 5 : originalité / adéquation / faisabilité / portabilité, bas = mieux)
1. **Dites un chiffre** (système formel : la carte comme seule structure). Au restaurant, on commande par numéro : la carte de Ko Lanta va de 1 à 53a, avec des variantes « a » (43a, 49a, 50a, 51a à 53a). Le numéro est l'unité du site : chiffres géants en or, rangs numérotés, téléphone en display, 404 « Ce numéro n'est pas à la carte ». Ancre : numérotation réelle 1 à 53a. Test de l'échange : avec un autre restaurant la phrase ne tient pas (sans carte numérotée, rien à dire). 4 / 5 / 5 / 1.
2. **Ko = île** (lieu et étymologie). « Ko » veut dire île en thaï ; le restaurant est une rive de Meuse, en face du club nautique. Le site est une île entourée d'eau (blocs de couleur qui flottent sur le fond). Ancre : le nom et le « côté Meuse ». Faible : la Meuse n'est pas documentée par le client et la métaphore tient au hero. 3 / 3 / 3 / 3. Écarté ; fournit un détail : page Histoire (« Ko = île »).
3. **Un ou deux piments** (matière du métier). Les currys sont signalés d'un ou deux piments : échelle de chaleur comme système. Ancre : carte. Faible : l'information n'existe que sur quelques plats, pas sur toute la carte. 3 / 3 / 4 / 2. Écarté ; fournit un détail : la note de la section riz.

Choix : concept 1, parce que le numéro tient du hero au pied, à la carte, à la réservation (le numéro de téléphone) et à la 404.

## Concept Card
- **Idée** : on commande par numéro ; le site entier se lit comme une carte numérotée.
- **Métaphore** : le bloc de commande du serveur, où un chiffre suffit.
- **Signature (et recette)** : l'index numéroté dont le grand chiffre or roule comme un compteur quand on survole un rang (motion.md, recette de l'index avec aperçu au curseur ; phase 2 et 3).
- **Émotion (3 premières secondes)** : appétit et évidence : KO LANTA en lettres géantes, une phrase d'action, un bouton qui appelle.
- **Verbe** : énoncer.
- **Capture** : le hero (KO LANTA géant, « Dites un chiffre. ») et le pied (« Un numéro ? » + téléphone géant).
- **Ancre** : la carte réelle, numérotée de 1 à 53a, riz blanc avec tous les plats.
- **Théâtre** : loader non (un restaurant doit montrer l'action en 3 secondes, aucun accès bloqué) ; GL non (les photos du client suffisent et le poids reste bas) ; rideau de transition bordeaux oui (phase 2).

## Système
- **Palette** (rôles) : `ground` #12181d (glaçure noir bleuté des assiettes, photos 08, 12, 14), `ink` #f1e7d3 (nappe crème), `muted` #a3acae, `line` crème à 22 %, `accent` #e3aa3c (or de l'enseigne, photo 07), `curtain` #6a1c2d (bordeaux de l'enseigne). Sections « laque » (#6a1c2d / #f7ead2 / or #f3c25c) et une section « nappe » claire (#e8d9bd, bois clair des tables, accent bordeaux #7a1f33). Le défaut n° 1 (crème, serif contrasté, terracotta) est évité : le crème n'est que la couleur du texte, le fond est sombre, la typo est une condensée sans empattement, la terracotta des sets de table n'est pas reprise. L'or sur sombre vient de l'enseigne réelle, pas d'un acide.
- **Typo** : Big Shoulders Display 900 et 700 (display condensé en capitales, chiffres tabulaires larges) pour les titres et les numéros ; Hanken Grotesk 400 et 600 pour le corps et l'UI. 4 fichiers woff2, 2 préchargés (Big Shoulders 900, Hanken 400). Échelle fluide `--t-mega` (5,5 à 30 rem), `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s`, `--t-xs`. Display : interligne 0,88, interlettrage négatif léger par taille, `text-wrap: balance`, padding vertical pour les accents. Corps 16 à 18 px, interligne 1,5, mesure 58 caractères. Prix en `tabular-nums`, insécables « 24 € », « 12 h 30 », guillemets « » avec U+00A0, apostrophes typographiques.
- **Grille** : 12 colonnes (4 au téléphone), gutter fluide. Lignes fortes : le bord gauche du gutter et la colonne 5 (début des textes et des listes). Quatre humeurs d'espacement : `--s-serre`, `--s-aere`, `--s-vaste`, et le serré des rangs. Rayon : 0 partout (tout est coupé net comme un ticket).
- **Mouvement (planifié, phase 2)** : easing de l'engine (`ease.out` pour les entrées, `ease.inOut` pour le rideau), durées 0,25 à 0,3 s pour le hover, 0,6 à 0,8 s pour les entrées. Verbe énoncer : les numéros arrivent avant les noms de plats. Hovers : CTA (inversion de couleur), liens (soulignement qui s'épaissit), rangs (décalage à droite et chiffre qui passe du or au crème) : trois traitements. État de repos : immobilité décidée (une carte de restaurant doit rester lisible), seule la signature du compteur bouge à l'interaction.
- **Plan de composition** (familles, une seule fois par page)
  - Accueil : poster (hero) ; index (six numéros) ; paire asymétrique (salle) ; statement (riz blanc, laque) ; données (menus A et B, nappe) ; pied final (« Un numéro ? »). Le bloc « Venir » (média et horaires) est la fiche pratique.
  - Carte : poster ; index complet en catégories avec titre collant à gauche ; mur de deux photos entre catégories ; données (menus).
  - Histoire : poster ; paire asymétrique ; filmstrip de plats (4 photos, `overflow-x` + `scroll-snap` au téléphone).
  - Réservation : poster avec téléphone géant ; données (horaires) ; accès (laque, filmstrip façade et panneaux) ; faits.
  - Mobile 390 px : type re-réglé par clamp, grille à 4 colonnes, hero en deux rangées (texte puis photo), strips défilants, titres `display` à gauche du gutter.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur le hero d'un restaurant (grand nom + photo) : changé par la phrase « Dites un chiffre. » et la carte numérotée en rangs géants. Oui sur les menus en deux colonnes : changé en tickets à titres en lettres et prix en display. Oui sur le pied avec colonnes : changé en appel téléphone géant au-dessus des colonnes.

## Sur-utilisation de la skill (preuves)
1. [x] Trois concepts, trois territoires (formel, lieu, matière), notés, ancre et test de l'échange : § Concepts.
2. [x] Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni gril, ni cadre, ni solde, ni phrase unique) : § Concepts.
3. [x] Concept Card exacte, verbe « énoncer » : § Concept Card.
4. [x] Concept au pied (`src/components/Footer.astro:11`, « Un numéro ? »), à la carte (`src/components/Rang.astro`), à la réservation (`src/pages/reservation.astro`, `.tel-geant`), à la 404 (`src/pages/404.astro:10`).
5. [x] Moment signature : compteur de chiffres sur l'index, recette dans § Concept Card (réalisé en phase 2).
6. [x] Palette de 6 rôles, références réelles : § Système, `src/styles/tokens.css:9-20`.
7. [x] Défauts évités : fond sombre glaçure (pas de crème), pas de serif ni de terracotta, or d'enseigne et non acide, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow sur chaque titre (`.etiquette` seulement dans le pied et les catégories), pas de 01/02/03 décoratifs (les numéros sont ceux de la carte), ni Inter, ni Fraunces, ni Instrument Serif, ni Playfair.
8. [x] Test de généricité : § Système.
9. [~] Détails 7 à 8 : sélection en or (`site.css:2`), focus dans l'accent (engine.css `:focus-visible`), favicon de l'identité (`public/favicon.svg`, chiffre 1 or sur bordeaux), OG composée depuis le hero (`public/og.png`), pied en composition finale (oui), 404 dans le concept (oui). Reste à vérifier en phase 3 : mesures visuelles.
10. [x] Polices : `public/fonts/` (4 fichiers), `tokens.css:5-8`, préchargements `Base.astro:50-51`.
11. [x] Échelle fluide unique : `tokens.css:28-34`, grands sauts (mega 30 rem contre body 1,125 rem).
12. [x] Display réglé : `site.css` `.display` (interligne 0,88, interlettrage, `text-wrap: balance`).
13. [x] Corps 16 à 18 px, UI 12 à 14 px, mesure 58 ch : `site.css` `.prose`, `.etiquette`.
14. [x] Typographie française : insécables dans `site.ts`, `carte.json` (guillemets), `bœuf`, apostrophes ’.
15. [x] Grille 12 colonnes, lignes fortes (gutter, colonne 5), cadre équivalent : coins du hero (adresse en bas à gauche, horaires en bas à droite, nom et navigation en haut).
16. [x] Une famille de section par page : voir plan de composition.
17. [x] Hero en 3 secondes : nom, cuisine, bouton d'appel visibles à 1440 × 900 (mesure : h1 top 174, CTA top 752, bas 804 sur 900).
18. [x] Mobile 390 : mesures h1 [14,125,374,230], aucun défilement horizontal (scrollWidth 390), strips à scroll-snap.

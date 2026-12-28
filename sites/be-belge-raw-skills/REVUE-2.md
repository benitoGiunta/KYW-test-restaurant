# Revue raw-skills · Be Belge… et d’ailleurs · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 4 · F3 : 8)

Lecture en une ligne de l'idée du site : l'enseigne d'acier vissée sur tôle perforée sert de système graphique autour du menu du chef, de la salle de pierre et du jardin à Wépion.

## Scores /10

- **Design : 7.** Identité tenue sur les 5 pages ; à 1280 et 1440 px le recadrage du hero montre un mur et presque aucune table.
- **Usabilité : 7.** Aucun débordement à 320-1440 px, en-tête collé ramené à 57 px sur mobile ; numéro coupé à 320-360 px et focus du menu hors écran.
- **Créativité : 7.** Plaques, vis, grille d'horaires et 404 « dévissée » sortent du gabarit.
- **Contenu : 8.** Prix, horaires, capacités, adresse et citation conformes au dossier ; aucune image de plat.
- **Technique : 8.** 0 erreur console, 0 violation axe (5 pages × 6 largeurs), 27 liens et ressources internes en 200, JSON-LD à 7 plages exactes, LCP mobile ≤ 1,0 s, CLS 0.

## Corrections de REVISION-1 vérifiées

| id | état | preuve (dist et mesures) |
|---|---|---|
| F1-1 capacités | corrigé | « assis de 15 à 34, walking dinner de 20 à 40 » ; conforme à `donnees.json.privatisation` |
| F1-2 procédures | corrigé | plus aucune occurrence ; « à confirmer par téléphone » |
| F1-3 signatures | corrigé | bloc absent de la carte |
| F1-4 titre | corrigé | « Menu du Chef en trois ou quatre services » |
| F1-5 débordement 320 | corrigé | aucun `scrollWidth` supérieur à la largeur ; heures sur deux lignes à 320 |
| F1-6 JSON-LD | corrigé | mercredi à dimanche, 7 plages identiques au dossier |
| F2-1 plan | corrigé | nom de rue entier, cartouche au-dessus du point (390, 1440) |
| F2-2 H2 Infos | corrigé | même style que les autres titres |
| F2-3 attribution | corrigé | citation exacte, « Venir à Wépion » |
| F2-4 titres | corrigé | « La maison, à Wépion », « Heures d'ouverture » |
| F2-5 plats | **non corrigé** | déclaré impossible (429) ; reste ouvert (F2-d) |
| F2-6 en-tête mobile | corrigé, régression | 57 px collés ; voir F2-c |
| F2-7 plaque / photo | corrigé, régression | miroir entier, H1 sur 2 lignes ; voir F2-a |
| F2-8 prix datés | corrigé, redondant | voir F3-7 |

## Findings

### F2 mineur

- **F2-a · Hero sans la salle sur les écrans courants** (`src/styles/site.css`, `.scene__fenetre img`). `object-position: 38% 30%` n'affiche que 12 à 71 % de la hauteur de la photo à 1280 × 800 et 11 à 74 % à 1440 × 900 : les tables dressées, annoncées par l'alt, sont hors cadre (on lit un mur et une tablette). Correction : `38% 55%`, puis vérifier à 1280 et 1440 que le miroir reste entier et que les tables apparaissent.
- **F2-b · Téléphone coupé en deux sur Infos à 320 et 360 px** (`site.css`, `.telephone`). Bloc de 96 px pour un corps de 48 px : « 081 47 00 » puis « 95 ». Correction : `white-space: nowrap` et `font-size: clamp(2.25rem, 11vw, 8rem)`, à revérifier à 320, 360, 390.
- **F2-c · Focus clavier invisible dans le menu mobile après défilement** (`site.css`, `.entete { top: -48px }`, sous 760 px, donc aussi en zoom sur ordinateur). Page Maison à 390 px, défilée : le lien « La carte » focalisé est à y = -40, bas = 0, entièrement hors écran. Correction : sous 760 px, `.entete:has(.entete__nav :focus-visible) { top: 0; }`.
- **F2-d · Toujours aucune image de plat** (accueil, carte), report de F2-5. Correction : 2 ou 3 photos libres marquées « illustration » dès qu'une source à licence vérifiable répond ; ne bloque pas la publication.

### F3 finition (F3-1 à F3-6 hors périmètre de la révision, toujours présents)

- **F3-1** « Réservation en ligne, en quelques clics. » (accueil) : remplissage.
- **F3-2** Numéros décoratifs 1/2/3 (La maison) et 1/2 (Infos).
- **F3-3** Accueil 390 px : bouton entre le H1 et la phrase de présentation.
- **F3-4** Logo d'en-tête : cible de 160 × 20 px, 140 × 17 px sous 390 px.
- **F3-5** Horaires du pied en une phrase à points médians, peu lisible.
- **F3-6** 5 images de plus de 300 Ko (jusqu'à 547 Ko) et `og.png` à 866 Ko.
- **F3-7** « Prix à confirmer » répété 3 fois sur le même écran de l'accueil et 4 fois sur la carte (WARN de l'audit). Garder la phrase datée en tête des menus et retirer la mention sous chaque prix.
- **F3-8** Mobile : la navigation s'affiche au-dessus du logo alors qu'elle le suit dans le DOM (`order: -1`) ; la tabulation va de y = 66 à y = 8 puis y = 54.

## Ce qui est bien (à ne pas casser)

1. Le système « enseigne », cohérent jusqu'à la 404.
2. La grille d'horaires jour × midi/soir et le numéro en très grand (hors 320-360).
3. Le socle : 0 violation axe, 0 erreur, lien d'évitement en premier, mention, logo KYW et `noindex` sur les 5 pages.

## Méthode et hypothèses

Planches de `QA-revue2.md` (accueil, carte), postérieures au build. Maison, Infos et `404.html` mesurées par script ciblé (axe-core local, 320/360/390/768/1024/1440). La violation de contraste de la « 404 » du QA vient de la réponse brute du serveur de test, pas du site. Liens externes comparés au dossier, non appelés. Pas de nouveau build ; serveur arrêté par son PID.

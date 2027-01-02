# Revue raw-skills · INCORЯECT · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : une affiche de pizzeria rock, vert nuit et ambre, coupes en biais, où une lettre des grands titres se retourne comme le Я de l'enseigne.

## Vérification de la révision 1

| id | état | preuve |
|---|---|---|
| R1 | confirmé | Coucou petite perruche, Ananas Montana, Poti Poney, Dead Adèle : quatre pizzas de la carte |
| R2 | confirmé | « Diplômé. » sur La maison ; « comme beaucoup » absent des 5 pages |
| R3 | confirmé | « Suivez INCORЯECT sur Instagram et Facebook. » ; « soirées » absent |
| R4 | confirmé | Venir et pieds : mardi 18-21, mercredi à samedi 12-14 et 18-21, « à confirmer » ; « Pour un midi » absent |
| R5 | confirmé | « en ce moment » et « celle du moment » absents ; « Prix à confirmer » sur la carte |
| R6 | confirmé | « Photo : Anthony Florio » une fois sur accueil, La maison, carte, Venir (photos 12, 14, 13, 11) |
| R7 | confirmé | faux plan supprimé, bouton « Ouvrir le plan » |
| R8 | confirmé | « moulins Bodson » |
| R9 | confirmé | baseline dans le hero ; « Pizzas aussi à emporter » (dossier : Le Fooding) |
| R10 | confirmé | traduction sous la citation |
| R11 | confirmé | h1 mesuré sur les pixels : min 2,95 (390, 0,1 % des points sous 3:1), 3,06 (360), 5,66 (1024), 5,27 (1440), 3,44 (1920, et non 4,03 comme annoncé ; conforme pour un grand titre) |
| R12 | confirmé | capture 3x du logo : mot seul, net |
| R13 | confirmé, mais régression R22 | après défilement à 390 : en-tête visible 56 px, index jusqu'à 104 px ; ancres à 120 px |
| R14 | confirmé | 4 médias dont Gault&Millau, plus d'ouverture ni de communiqué ; aucun lien sous 24 px hormis le téléphone du pied (22 px, R14 non concerné) |
| R15 | confirmé | parcours sans numéros, 3 valeurs en liste, polaroïd à côté (1440 et 390) |
| R16 | confirmé | briques sur La maison seulement ; levain et fermentation détaillés sur l'accueil |
| R17 | confirmé | `openingHoursSpecification` avec « À confirmer » dans le `dist` |

## Scores /10

- design : 7. Identité tenue sur 5 pages (captures 390 et 1440) ; le bord de la photo du hero traverse toujours le titre (R23).
- usabilité : 7. 0 débordement sur 30 cas, réservation partout ; au clavier, la navigation peut être focalisée hors écran (R22).
- créativité : 7. Le Я retourné reste une signature propre à ce restaurant.
- contenu : 8. `src/data/donnees.json` identique à la source ; aucun fait faux ni invention relevé sur les points vérifiés.
- technique : 8. 5 pages x 6 largeurs : 0 erreur console, 0 requête en échec, liens internes en 200 ; CLS 0 et LCP mobile 1,5 s (QA) ; axe : un doublon `contentinfo`.

## Findings

### F0 bloquants

Aucun.

### F1 majeurs

- **R22 (régression de R13)** `src/styles/global.css:78` (`top: -2.75rem`). Sous 768 px, une fois la page défilée, les liens « La carte », « La maison », « Venir » reçoivent le focus hors écran. Mesure avec Maj+Tab : haut à -44 px, bas à -4 px, à 390 (accueil) et à 720 x 450, soit un bureau zoomé à 200 % (carte, Venir). Le focus devient invisible (WCAG 2.4.7). Correction : dans la même requête média, `.entete:focus-within { top: 0; }` (essayé en injection : le lien focalisé revient à 0 px). La navigation, remontée par `order: -1`, reçoit aussi le focus après le logo alors qu'elle s'affiche au-dessus ; à vérifier dans la même passe.

### F2 mineurs

- **R23** `src/styles/global.css:88-100`, `:229-234`, `:245`. La photo du hero s'arrête par une arête franche au milieu du titre : arête basse à travers « PIZZAS AU LEVAIN » à 360, 390, 412 et 768 ; arête gauche à travers « AU LEVAIN » à 1024 et 1440. Preuve : captures de fenêtre et QA `d-01-hero.png`. Le voile règle le contraste, pas la couture. Correction : fondre le bord concerné jusqu'à la couleur `--nuit` (dégradé opaque à 0 %), ou sortir le titre de la photo.

### F3 finitions

- **R18** (non traité) « à » reste en fin de ligne avant « Namur » à 390 et 1440 ; « La carte, lue à l'envers » ne dit rien de la carte. Correction : espace insécable après « à ».
- **R19** (non traité) Carte à 1440 : revenu en haut, l'index marque « Cocktails ».
- **R20** (non traité) axe, 5 pages, 6 largeurs : `landmark-no-duplicate-contentinfo` (`.pied`). Correction : `div` au lieu de `footer`.
- **R21** (non traité) `src/pages/carte.astro` : la mention « le futur classic de la maison » du M.A.G.A n'est pas affichée (seule la vedette affiche `mention`).
- **R24** « Chescesake » (carte, Desserts) : graphie reprise du PDF du site. Ne pas corriger d'office, demander au restaurant.
- **R25** `src/styles/global.css:93`. À 1024 et 1440, la baseline a un aplat `--nuit` rectangulaire posé sur la photo, qui se lit comme une pastille rapportée. Correction : à traiter avec R23.

## Ce qui est bien

1. Les trois F0 et les quatre F1 de la passe 1 sont corrigés, sans texte de remplacement inventé.
2. La carte reste complète, lisible à 360 px, et les ancres tombent sous l'en-tête et l'index.
3. Mention KYW, logo et `noindex` présents ; contenu entier en mouvement réduit (0 élément masqué sur 5 pages).

## Méthode et limites

QA-revue2 et ses planches (accueil, carte), puis contrôle ciblé du `dist/` : 5 pages x 360, 390, 768, 1024, 1440, 1920 (axe, débordement, console, mots coupés, cibles), pixels du hero à 7 largeurs, clavier, ancres, mouvement réduit. La violation de contraste du 404 relevée par le QA (`.kyw-footer__note`, 4,36:1) ne se reproduit pas sur `404.html` aux 6 largeurs : non retenue. Survol et transitions : repris du QA. Horaires, prix et notes d'avis restent à confirmer auprès du restaurant (les notes d'avis ne portent pas la mention sur le site). Serveur local arrêté (PID noté).

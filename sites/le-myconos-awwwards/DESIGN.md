# DESIGN.md : Le Myconos, variante awwwards (phase 1)

## Brief
- Sujet : Le Myconos, restaurant grec familial, 8 rue de la Halle, 5000 Namur, dans le piétonnier. Takis le tient depuis 1986 (mois à confirmer), ses enfants Vangelis et Alexandra sont en cuisine. Tél. 081 23 19 18, réservation par téléphone uniquement (heures d'ouverture), fermé le mercredi, fermetures de fin d'année annoncées au 17/12/2026.
- Publics : midi (actifs du centre), soir (couples, familles, tablées), touristes du piétonnier, habitués de vingt-cinq ans. Métier du site : appeler, lire la carte, venir.
- Ressources : 10 photos du client (salle et terrasse, aucune de plat ; 08 et 09 horodatées 2005, non utilisées), carte 2026 complète, deux menus de groupe, un extrait de presse. Contraintes : statique, `base` /le-myconos/awwwards/, pas de backend.
- Hypothèses : pas d'e-mail (aucun `mailto`) ; pas de lien de réservation en ligne ; aucune donnée fictive en phase 1.

## Trois concepts
| | Idée | Territoire | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|
| A. La nappe dressée | Le site se dresse comme les tables de la ruelle : nappes bleues, blanches, pli de serviette | lieu et matière (terrasse) | Nappes bleues et blanches de la terrasse rue de la Halle (photos 01, 05, 06, 10) | 4 | 5 | 5 | 2 |
| B. Le coup de cognac | Le gigot flambé au cognac grec comme moment de salle : la page s'embrase | métier (feu) | Gigot d'agneau flambé au cognac grec, dès deux couverts | 3 | 4 | 4 | 3 |
| C. Quarante ans de ruelle | La carte comme registre depuis 1986, chiffres d'une maison | temps et lieu | Reprise du commerce en 1986, carte peu changée en vingt-cinq ans | 3 | 3 | 5 | 3 |

Test de l'échange : A échoue avec un autre restaurant (les nappes bleues, la ruelle piétonne et le pli de la serviette bleue des photos sont à lui) ; B tient avec toute maison qui flambe (écarté) ; C tient avec tout restaurant ancien (écarté). Choix : **A**, plus fort et seul à tenir jusqu'au pied. B fournit un détail (ambre des appliques pour la salle), C la mention « Depuis 1986 » en titre d'histoire.

## Concept Card
- **Idée** : le site est une ruelle dressée, section après section, comme la terrasse du Myconos.
- **Métaphore** : une page se lit comme une table qu'on dresse : la nappe bleue, la nappe blanche, la serviette pliée.
- **Signature (et recette)** : la nappe tirée sur la page, de gauche à droite (rideau de transition `motion.md` « curtain wipe », bleu des nappes), et en phase 2 l'entrée des sections nappe en clip-path déplié du pli vers l'angle opposé.
- **Émotion (3 premières secondes)** : on est déjà dans la ruelle, le nom en capitales serrées, le bleu des nappes, le numéro à portée.
- **Verbe** : dresser.
- **Capture** : l'affiche « LE MYCONOS » au-dessus de la ruelle aux nappes bleues, bande bleue en dessous.
- **Ancre** : les nappes bleues et blanches de la terrasse de la rue de la Halle (photos du client).
- **Théâtre** : loader non (un restaurant de quartier doit donner le téléphone en 3 secondes, la nappe tirée suffit) ; GL non (les photos du client sont de 800 px, le shader n'apporterait que du flou).

## Système
- **Palette** (rôles) : `ground` #f4f6fb blanc de nappe ; `ink` #0c1636 bleu nuit de l'enseigne ; `muted` #44507a ; `line` #c5cde3 ; `accent` #1a3fa3 bleu des nappes ; `curtain` #1a3fa3. Sections « soir » : #1d110c brique et bois, texte #f6e3c6, ambre #f2a34a (appliques de la salle, photos 02 à 04). Références réelles : nappes de la terrasse, enseigne bleu nuit de la façade (photo 01), site actuel bleu et blanc.
- **Typo** : Big Shoulders Display 600 à 900 (capitales condensées, écho de l'enseigne et de ses lettres de pierre grecque) pour titres, noms de plats, numéro ; Public Sans 400 à 700 pour le corps et l'interface. Échelle fluide `--t-mega` à `--t-xs` (tokens.css), grands sauts (mega 21 rem au plus, corps 16 à 18 px). Display : interligne 0,84 à 0,95, interlettrage -0,012 à -0,02 em, `text-wrap: balance`. Prix `tabular-nums`, insécables « 24,50 € », « 081 23 19 18 », « «\u00a0 »\u00a0».
- **Grille** : 12 colonnes (4 au téléphone), lignes fortes : colonne 1 (gouttière) et colonne 9 (texte secondaire), jamais de `padding: X 0` sur `.wrap`. Espacements : serré, normal, aéré, entracte. Règle de forme : angle vif, seule diagonale permise = le pli (triangle de serviette, `--pli`).
- **Mouvement (planifié, phase 2)** : easing `ease.inOut` pour la nappe, `ease.out` pour les entrées ; durées 0,6 à 0,8 s. Hover : CTA (inversion plein/contour), nav et liens (soulignement qui se tire), lignes d'index et de carte (décalage et teinte de bleu). État de repos : immobilité décidée en phase 1, en phase 2 un léger vent sur le parasol de la bande (ou rien, à décider).
- **Plan de composition (accueil)** : affiche (nom + baseline + CTA, photo pleine largeur) ; bande bleue ; statement presse ; paire asymétrique sur nappe bleue ; index des plats ; mur de salle en soir (deux photos décalées) ; deux cartes de menu ; horaires sur nappe ; pied en grand « À table. ». Carte : liste index par catégorie, entêtes alternant nappe bleue et nappe blanche à contour. Mobile 390 px : lignes de plats recomposées (nom et prix puis description), navigation de catégories en strip `overflow-x` + `scroll-snap`, nom recalé à 21 vw.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui, sur les 3 premières versions mentales : hero photo plein cadre avec titre dessous (changé : le nom domine en affiche, la photo est la ruelle en perspective, bande bleue), grille de 3 cartes pour les menus (changé : deux menus en filets sans carte), fond sombre « grec » à colonnes blanches (écarté : bleu de nappe réel).

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. Aucun exemple travaillé : ni braise, ni pavage, ni cadre, ni solde (le flambé B n'est pas la braise qui refroidit, et il est écarté).
3. Concept Card au format exact, verbe « dresser » : ci-dessus.
4. Concept au pied (« À table. » sur fond ink avec pli, `Footer.astro`), carte (entêtes nappe bleue ou blanche, `carte.astro`), réservation (numéro en affiche sur nappe, `reservation.astro`), 404 (« Cette table n'est pas dressée », `404.astro`).
5. Moment signature et recette : nappe tirée, `src/motion/setup.ts` (rideau xPercent), phase 2 pour le clip-path des sections.
6. Palette de 6 rôles + soir, références réelles nommées (photos 01, 02 à 04).
7. Défauts écartés : pas de crème + serif + terracotta (blanc bleuté + condensée + bleu), pas d'acide sur noir, pas de dégradé violet ni de verre, pas d'eyebrow ni de 01/02/03, polices hors liste réflexe.
8. Test de généricité : ci-dessus.
9. Détails 7 à 8 : sélection (`::selection` de l'engine, couleur ink), focus dans l'accent (engine.css `:focus-visible`), favicon `public/favicon.svg` (M sur nappe avec pli), OG composée depuis le hero (`public/og.png`), pied comme composition finale, 404 dans le concept.
10. Polices : 2 fichiers woff2 (61 Ko), 2 préchargées (Base.astro).
11. Échelle fluide unique : tokens.css `--t-mega` à `--t-xs`.
12. Display réglé : `.display` (interligne 0,9, interlettrage négatif, balance).
13. Corps 16 à 18 px, UI 13 à 14 px, mesures 38 à 56 car. (`.petit`, `.paire p`).
14. Typo française : insécables dans prix, heures, téléphone, guillemets, apostrophes ’.
15. Grille 12 colonnes, lignes fortes colonnes 1 et 9, pli en coin comme cadre quatre coins équivalent (haut gauche des sections nappe et soir, haut droit du pied).
16. Une famille de section au plus une fois par page : affiche, statement, paire, index, mur, groupes, données, pied (accueil, chacune une fois).
17. Hero en 3 s : nom, cuisine, ville, numéro appelable, carte (accueil, `index.astro`).
18. Mobile 390 recomposé : voir plan ; mesures par script (scrollWidth 390 sur les 4 pages).

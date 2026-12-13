# DESIGN : Gecko Thai Kitchen, variante awwwards

## Brief

- **Sujet** : Gecko Thai Kitchen & Take Away, cuisine thaïlandaise à emporter, deux adresses : Namur (Rue de la Halle 1, depuis 2013, vieille ville piétonne, quelques tables et terrasse en été) et Grez-Doiceau (Chaussée de Wavre 331, en face du Colruyt). Source : `data/restaurants/gecko-thai/` (donnees.json, dossier.md, photos/).
- **Publics** : midi (employés, 11 h à 14 h), soir (familles, 17 h à 21 h 30), touristes de la vieille ville de Namur, habitués qui commandent par numéro.
- **Métier du site** : commander (appeler ou commander en ligne à Grez-Doiceau), trouver l'adresse et les horaires, lire la carte. Pas de réservation de table : c'est un take-away.
- **Ressources** : 10 photos de plats (shooting août 2021, 800 px max), 2 portraits sépia, 2 logos orange. Pas de salle, pas de façade (non remplacées : aucune photo inventée).
- **Contraintes** : statique, `base` `/gecko-thai/awwwards/`, pas de backend, `tel:` et `mailto:`.
- **Hypothèses** : adresse principale du JSON-LD = Grez-Doiceau (BCE) ; « environ 30 minutes » = délai annoncé par le site officiel ; aucun avis, réseau ni distinction affiché (non prouvés).

## Trois concepts, trois territoires

| | Territoire | Phrase | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|
| A. « Le gecko au mur » | Nom / étymologie | Un gecko traverse la page comme un mur de maison thaïe. | Le nom et le logo | 3 | 3 | 3 | 4 (une mascotte se déplace partout) |
| B. « Deux woks, une carte » | Lieu et culture | L'écran se coupe en deux comptoirs, Namur et Grez-Doiceau. | Deux adresses, deux horaires, deux séries de prix | 3 | 4 | 4 | 3 |
| C. **« Prêt dans la demi-heure »** | Métier du take-away (rythme horaire) | Le site est un comptoir de retrait : il affiche l'heure à laquelle votre commande sera prête, maintenant plus 30 minutes. | « Prêt environ dans la demi-heure », plats numérotés (11 Tom Yam, 62 Pad Thai) | 4 | 5 | 4 | 1 |

**Choix : C.** Raison : la promesse « cuisiné à la commande, prêt en 30 minutes » n'appartient qu'à un take-away et se vit à chaque page (heure en hero, numéros à la carte, « 30 min » au pied, 404 à la carte). **Test de l'échange** : avec un restaurant à table qui ne fait pas d'emporter, la phrase ne tient pas. A donne le détail de la 404 (le gecko au mur de la page, en phase 2 s'il reste du budget) ; B donne le plan des deux adresses (cartes côte à côte, deux séries de prix sur la carte).

## Concept Card

- **Idée** : le site est le comptoir de retrait de Gecko : il vous dit à quelle heure votre repas sera prêt si vous commandez maintenant.
- **Métaphore** : le tableau de retrait d'un take-away (numéro, heure, plat), les chiffres qui basculent quand l'heure change.
- **Signature (et recette)** : l'horloge de retrait du hero, heure courante + 30 min, chiffres à bascule vertical (recette `motion.md`, mask + yPercent par chiffre, une instance par chiffre, boucle d'une seconde seulement quand la minute change). Réutilisée dans la transition de page (le rideau noir porte le numéro de la page) et au pied.
- **Émotion (3 premières secondes)** : urgence chaleureuse, appétit : on lit « prêt dans la demi-heure », on voit l'heure, on a faim.
- **Verbe** : basculer (comme une palette de tableau d'affichage : un cran sec, ease.out, 0,35 à 0,6 s).
- **Capture** : l'orange du logo plein cadre, « 19:42 » géant à côté du curry au basilic.
- **Ancre** : « environ 30 minutes de préparation » (site officiel) et les plats numérotés de la carte.
- **Théâtre** : loader non (un take-away doit donner l'action en 3 s, un loader retarde la commande) ; GL non (les photos de plats sont le contenu, l'orange et le noir font l'effet ; OGL ajouterait du poids pour rien).

## Système

### Palette (rôles)

| Rôle | Valeur | Source réelle |
|---|---|---|
| ground (jour) | `#ef5c0f` | orange mesuré sur 14-logo-grez-doiceau.jpg (239, 92, 15) |
| ink | `#17110c` | noir des bols laqués (photos 02, 04, 08), contraste 5,9:1 sur l'orange |
| muted | `#3d1a08` sur orange ; `#c9b79c` sur wok ; `#5a4631` sur riz | dérivés |
| line | encre à 35 % | |
| accent | `#fff0d6` (jour), `#ef5c0f` (wok), `#b23a00` (riz) | lait de coco, logo, sets de table |
| curtain | `#17110c` | noir du wok |
Sections : jour (orange), wok (noir), riz (`#f3e4c8`, assiettes et lait de coco). Bambou `#c98f52` en réserve pour le rideau (phase 2).
**Défaut n° 1 (crème, serif contrasté, terracotta) évité** : le fond principal est l'orange du logo, la police est une condensée lourde, le riz n'est qu'une section de repos. Pas d'acide sur noir, pas de dégradé, pas de verre.

### Typo

- **Tanker** (Fontshare, 400) : display, majuscules, chiffres de l'horloge et des numéros de plats. Interligne 0,82 à 0,96, interlettrage -0,02 à 0 selon la taille, `text-wrap: balance`.
- **General Sans** (Fontshare, 400 et 600) : corps 16 à 18 px, interligne 1,55, mesure 62ch max ; UI 12 à 14 px en capitales espacées ; prix en `tabular-nums`.
- 3 fichiers, 2 préchargés. Échelle : `--t-mega` (6 à 24 rem), `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s`, `--t-xs`, sauts de x1,6 à x4.
- Typo française : espaces insécables avant « € », « 11 h 30 », vraies apostrophes.

### Grille et rythme

12 colonnes (gutter fluide 16 à 40 px), lignes fortes à la colonne 1 et à la colonne 9 (média du hero). Humeurs d'espacement : 7u (sections), 4u (têtes), 1,5u (groupes). Rayon : 0 partout. Mobile 390 px : colonne unique, strip de plats en `overflow-x` + `scroll-snap`, heure de retrait re-réglée (26 vw).

### Mouvement (planifié, phase 2)

Familles `ease.out` (bascule des chiffres), `ease.inOut` (rideau). **Hover** : CTA plein = inversion fond/encre (flood de bas en haut) ; navigation = soulignement qui se trace ; plats et images = zoom 1,04 et numéro qui bascule ; liens texte = soulignement épais. **Repos** : l'heure de retrait se met à jour toute seule (le chiffre des minutes bascule quand la minute change), la page n'est jamais tout à fait immobile.

### Plan de composition (accueil)

```
HERO (jour)      [ H1 condensé, 2 lignes          ][ photo curry portrait ]
                 [ ---- Commandé maintenant, à emporter à  17:34 ----    ]
                 [ Commander ][ Appeler Namur ][ Appeler Grez ]          (poster)
VALEURS (wok)    [ PAS DE PRÉCUIT. PAS DE RÉCHAUFFÉ. ]  3 colonnes de règles  (statement)
PLATS (riz)      [ titre + chapeau ] puis 3 plats numérotés en quinconce        (paire asymétrique)
ADRESSES (jour)  [ NAMUR ][ GREZ-DOICEAU ] 2 colonnes, tel géant, horaires      (données)
                 [ repas festifs ]
PIED (wok)       [ 30 MIN géant ][ adresses + horaires + navigation ]           (pied final)
```
Carte : liste index par catégorie, titre sticky à gauche (photo en marge), lignes numéro / nom / prix Grez-Doiceau et Namur. Mobile : catégories empilées. Histoire : récit en grand corps + portrait, équipe en deux portraits, valeurs. Commander : trois étapes, deux adresses complètes. 404 : « Le numéro 404 n'est pas à la carte ».

### Test de généricité

« Un modèle générique atterrirait-il ici ? » Oui sur : restaurant thaï en noir et or, mascotte gecko, hero photo plein cadre. Changé : fond orange du logo à la place du noir ; une heure vivante à la place d'un slogan ; numéros de plats comme structure ; aucun gecko clipart.

## Sur-utilisation de la skill (preuves)

1. [x] Trois concepts, trois territoires (nom, lieu et culture, métier), notés, ancre, test de l'échange : § Trois concepts.
2. [x] Aucun exemple travaillé de concepts.md (pas de braise qui refroidit, pas de pavage, pas de solde, pas de phrase unique) : l'horloge de retrait n'y figure pas.
3. [x] Concept Card au format exact, verbe « basculer » compris : § Concept Card.
4. [x] Concept au pied (`Pied.astro` : « 30 min » géant), à la carte (numéros `.ligne__n`, `carte.astro`), à la réservation (`reservation.astro` : étapes et délai de 30 min), à la 404 (`404.astro` : « Le numéro 404 n'est pas à la carte »).
5. [x] Moment signature et recette : horloge de retrait (hero, `[data-retrait]` calculé par `src/motion/setup.ts`), bascule de chiffres en phase 2.
6. [x] Palette 6 rôles avec références réelles : § Palette.
7. [x] Huit « defaults to avoid » : voir § Palette (crème évité) ; pas d'acide sur noir, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow systématique, pas de 01/02/03 décoratif (les numéros sont les numéros réels de la carte), polices hors liste réflexe.
8. [x] Test de généricité : § Test de généricité.
9. [~] Détails 7 à 8 : favicon de l'identité (horloge orange et noir, `public/favicon.svg`), OG composée du hero (`public/og.png`), pied comme composition finale (`Pied.astro`), 404 dans le concept ; sélection (`::selection` dans engine.css) et focus dans l'accent : à vérifier en phase 3.
10. [x] Polices : Tanker et General Sans, `public/fonts/` (3 woff2), préchargées dans `Base.astro`.
11. [x] Échelle fluide unique : `tokens.css` `--t-mega` à `--t-xs`.
12. [x] Display réglé : `.display` (interlettrage, interligne, `text-wrap: balance`) dans `site.css`.
13. [x] Corps et UI : `--t-body` 16 à 18 px, UI 12 à 14 px, `tabular-nums` sur prix.
14. [x] Typographie française : insécables dans `site.ts` (« 11 h 30 à 14 h 30 »), « € » insécable dans `carte.json`.
15. [x] Grille 12 colonnes, lignes fortes à col. 1 et col. 9 ; pas de cadre quatre coins (carte, pas de cadre : le bord de l'orange fait cadre).
16. [x] Une famille de section au plus une fois par page : poster, statement, paire asymétrique, données, pied (accueil).
17. [x] Hero en 3 s : H1 + heure + CTA visibles à 1440x900, 1280x720, 1024x768 (mesure finale : CTA `bottom` 829 (1440x900), 704 (1280x720), 709 (1024x768), 826 (390x844) ; `left` de h1 33, 30, 26 px, supérieur au gutter).
18. [x] Mobile 390 recomposé : `@media (max-width: 52rem)` dans `site.css` (type re-réglé, strip de plats en `overflow-x` + `scroll-snap`, pas de défilement horizontal : `scrollWidth` 390).

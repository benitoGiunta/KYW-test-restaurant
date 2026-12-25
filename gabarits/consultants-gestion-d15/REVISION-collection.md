# d15 · Révision finale (revue de collection, 25/12/2026)

Entrée : section « d15 » de `data/portfolio-consultants-gestion/REVUE-COLLECTION.md` (§ 7), plus le déplacement de
diversité de la § 2 (« d15 bouge : l'arche passe à au moins 65 % de la hauteur ») et le défaut commun n° 5 (moitié
droite vide à 1440). Port 5508. Mesures : scripts Playwright du scratchpad (`mesure.mjs`, `pages.mjs`), captures
avant (jury p3) et après.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | `/etudes-de-cas/` : supprimer « Chiffre déclaré par le cabinet. » | fait | `grep -c "Chiffre déclaré" dist/gabarits/consultants-gestion-d15/etudes-de-cas/index.html` → 0. Le chiffre (donnée du cabinet) reste, sans méta-discours. |
| 2 | F0 technique | « Lire tout le parcours » affiché sur une biographie entière, bouton brut | fait | Deux causes. (a) Le bouton était créé par script, donc sans l'attribut de portée d'Astro : aucune règle du `<style>` de la page ne s'appliquait, d'où le bouton brut (display mesuré `inline-block`). Ses règles passent en `:global(.associe__suite)`. (b) Le bouton n'est plus créé que si le parcours est réellement tronqué (`scrollHeight > clientHeight + 2`, sous 900 px), recalculé au redimensionnement tant qu'il n'est pas ouvert. Mesure : 1440, 3 parcours entiers, 0 bouton ; 768 et 390, 3 parcours tronqués (522/84, 889/82 px), 3 boutons `inline-flex`. Dessin : pilule à liseré prune de 44 px, chevron qui pivote à l'ouverture, plein prune au survol et au focus. |
| 3 | F1 design | Accueil à 1440 et 1024 : arche ≥ 65 % de la hauteur, chapô et bouton rapprochés du titre (déplacement de diversité face à d10) | fait | Le héros est désormais mené par la photo : deux colonnes, le texte à gauche, l'arche à droite sur toute la hauteur utile. Au premier écran (o = 0), la fenêtre de l'arche mesure 612/900 (68,0 %) à 1440, 522/768 (68,0 %) à 1024, 490/720 à 1280 et 522/768 à 1366. Le chapô commence 31 px sous le h1 à 1440 (avant : bas de l'écran), le bouton 20 px dessous. En mouvement réduit, l'arche statique mesure 760/900 et 637/768. |
| 4 | F1 créativité | Faire aboutir l'arche épinglée | fait (les deux pistes) | Sur les 120vh de course : l'arche s'ouvre à pleine hauteur (0-45 %, 84,4 % de la fenêtre à 1440, 83 % à 1024, de la ligne sous l'en-tête au bas de l'écran), le titre se range (échelle 0,56) avec chapô et bouton collés dessous, l'approche entre (30-50 %), puis cinq petites portes d'opérations sortent de derrière l'arche, une à une (50-96 %), et se rangent en rangée sous le texte (liens vers `/etudes-de-cas/#id`). Départ de chaque porte mesuré par `motion/arche.ts` (`--dx`, `--dy` : cœur de l'arche). Captures 0/25/50/75/100 % à 1440 et 1024 : porte 3 en vol à 75 %, rangée complète à 100 %. 0 chevauchement de boîtes entre titre, chapô, bouton, approche, surtitre et portes à 1440×900, 1024×768, 1280×720 et 1366×768 (écrans bas : air resserré et portes à 12,5svh). |
| 5 | F1 design | Fiches : colonne de texte décalée de l'axe du titre, intertitres collés | fait | Les fiches sans preuve (reporting, conseil financier, transmission familiale, etc.) prennent la même grille 5fr/6fr que les fiches à arche : la phrase de la fiche tient la colonne de gauche (filet prune, collante à partir de 1024), le texte la droite. Colonne gauche à x = 64 = x du h1 à 1440 (43 = 43 à 1024) ; l'arche des fiches à preuve n'est plus centrée dans sa colonne (x 152 → 64). Intertitres d'un cran plus petits (`--t-l`, h3 en `--t-m`) avec un blanc de 86 px avant chacun à 1440 (61 à 1024, 56 à 390), 20 px après. |

## Contrôle

`controle-gabarit` (toutes les pages, `qa/controle-revision.json`) : voir le résultat en fin de fichier.

## Non fait

Rien dans la liste. La légende de l'arche passe couchée le long du piédroit gauche (à droite, il n'y a plus de place) ;
la phrase d'approche reste en mode épinglé (elle entre à 30 %), le surtitre « Ce qui s'est signé » coiffe les portes.

## Résultat du contrôle

`controle-gabarit consultants-gestion-d15 --paralleles 2` : 15 pages, **0 FAIL**, 7 WARN (page-pauvre 6 : fiches peu
documentées, sans matière de plus au dossier ; image-surdimensionnee 1 : portraits de /cabinet à 390, servis 320 px
pour 104 px, antérieur à cette révision et hors liste). Débordement horizontal : 0 à 1440, 1024 et 390 (scrollWidth
mesuré). `apercu.png` recopié (haut de l'accueil changé).

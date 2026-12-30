# Revue raw-skills · Les Coulisses (Floreffe) · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 4 F2, 5 F3)

Lecture de l'idée : la maison comme une ardoise de théâtre (tableaux cadrés de bois, cursive à la craie, chevalet, polaroïds de l'ancienne adresse, « actes »).

Sources : `QA-revue2.md` et ses 3 planches (accueil, carte, 404 brute ; `dist/` de 15 h 28, captures de 15 h 33) ; mesures propres sur les 5 pages (dont le vrai `404.html`) à 10 largeurs de 360 à 2560 px (axe à 390 et 1440), captures de `/coulisses/`, `/infos/`, `404.html` et des héros, texte du `dist/` confronté à `donnees.json`.

## Vérification de REVISION-1 (17 corrections annoncées, 17 constatées)

| id | constat |
|---|---|
| F0-1 | h1 `clip-path: none` aux 10 largeurs, nom et virgule entiers à 360, 768, 1280, 1440, 1536, 2560 |
| F0-2 | « Le lunch à midi, le Menu des Artistes en trois ou quatre actes » : exact |
| F0-3 | « Hors vin maison, les prix des vins ne figurent pas sur cette maquette » ; « affichés sur place » absent |
| F1-1 | 240 lignes de `donnees.json` comparées : 0 absente ; blancs doux (8) et vins oranges (2) rendus (le seul écart de script, « Magnum 25 € », est dans le titre du droit de bouchon) |
| F1-2 | groupes « Le midi » / « Menu des Artistes », plus de « Acte IV/V » sur l'accueil |
| F1-3 | jours fériés sur l'accueil, « Venir » et le pied |
| F1-4 | légende sur la photo d'ouverture et « L'ardoise, à Namur » sur la carte |
| F1-5 | « L’accueil, les repas… » |
| F1-6 | rues fictives retirées |
| F2-1 | 0 trait de craie non tracé après défilement (5 pages, 10 largeurs) ; effet de bord : voir N-1 |
| F2-2 | « 1 référence » |
| F2-3 | trois phrases réécrites |
| F2-4 | parking, terrasse, wifi, paiements conformes à `site-actuel/infos.json` |
| F2-5 | « Les spécialités » |
| F2-6 | en-tête 110 px non collant sous 760 px, index de la carte en haut |
| F2-7 | liens du pied tous à 24 px au moins |
| F2-8 | plats et citation en Figtree |

## Mesures

Build : exit 0 (QA). Console et requêtes : 0 erreur. Débordement horizontal : 0. axe : 0 violation sur les 5 pages à 390 et 1440 (la violation de contraste du QA porte sur la 404 brute de `serve.mjs`, pas sur celle du site). `noindex`, mention, un seul h1, `lang="fr-BE"` : 5 pages. JSON-LD avec adresse et horaires. Ancres de la carte : toutes présentes. LCP mobile 0,96 s au plus, CLS 0 (QA).

## Scores /10

- Design 7 : univers cohérent, nom désormais entier ; restent une couture visible dans le héros et des jambages barrés.
- Usabilité 7 : carte complète et lisible ; le 4e lien du menu mobile est estompé.
- Créativité 7 : ardoise, chevalet et polaroïds viennent du lieu et du nom.
- Contenu 8 : aucun fait faux ni invention relevé ; photos de Namur signalées.
- Technique 8 : 0 erreur, 0 violation axe, 0 débordement ; contraste sur photo à corriger au téléphone.

## Findings

### F0 et F1
Aucun.

### F2 mineur

- **N-1 · Le trait de craie rouge barre les jambages « ff » de « Floreffe ».** `/coulisses/` et `/infos/`, mobile et bureau (révélé par la correction F2-1). `src/styles/site.css`, `h1 + .craie-trait`. Preuve : captures 390 et 1440 des deux pages. Correction : ajouter environ .35em entre le h1 et le trait sur ces titres, puis vérifier à 390 et 1440.
- **N-2 · Sur-titre « Restaurant · rue Emile Lessire, Floreffe » peu lisible sur la photo au téléphone.** Contraste contre le fond sans texte (95e centile de luminance) : 1,9:1 à 360 px, 3,3:1 à 390 px, 5,0:1 à 768 px ; la première ligne traverse les verres. axe ne le voit pas. `site.css:126-127`. Correction : faire commencer le texte sous la photo (réduire `margin-top: -5rem`) ou monter le dégradé plus haut.
- **N-3 · Couture nette entre l'ardoise et la photo dans le héros.** Le dégradé part d'un aplat `--ardoise` (21,22,29) collé à la texture de l'ardoise (37,39,46) : arête verticale à x ≈ 614 à 1440 px, horizontale derrière le titre à 360, 390 et 768 px. `site.css:119` et `:126`. Correction : fondre la photo par `mask-image` sur l'image (la texture reste derrière) ou donner la même teinte aux deux surfaces.
- **N-4 · « Venir » estompé dans le menu à 360 et 390 px.** Le masque `linear-gradient(90deg, #000 85%, transparent)` (`site.css:100`) efface la fin du 4e lien, coupé à « Veni » à 360 px. Preuve : `hero-360`, `404.html` à 390. Correction : resserrer l'intervalle des liens pour que les quatre tiennent et limiter le fondu aux 1,5 rem de droite (ou le retirer).

### F3 finition

- **F3-1** · Carte mobile : « 5 / références », « 18 / références » passent sur deux lignes (planche carte m-04, m-05) : `white-space: nowrap`.
- **F3-2** · Cibles basses : logo d'en-tête 118 × 21 px jusqu'à 1024 px, « Retour à l'accueil » 129 × 20 px sur la 404 (coupé en deux lignes à 390).
- **F3-3** · « Formules du midi : uniquement le midi » (accueil) est une tautologie ; « Une carte étendue, avec des vins… » (carte) n'a pas de verbe.
- **F3-4** · En-tête mobile non collant : « Réserver » disparaît au défilement jusqu'au pied de page (compromis de F2-6).
- **F3-5** · Restes hors périmètre de la passe 1 : h1 mobile sur trois lignes, petite photo perdue en tête de `/coulisses/`, colonne des avis flottante ; sur « Venir », le tableau qui remplace le plan répète l'adresse pour la troisième fois à l'écran.

## À confirmer avec le client (pas un défaut du site)

Le texte du site actuel dit « 12h à 14h et 18h à 23h (cuisine 18h30 à 21h30) » ; `donnees.json`, que la maquette suit, dit 12:00-13:30 et 18:30-21:30.

## Ce qui est bien (à ne pas casser)

1. Carte complète avec prix, index latéral, rubriques de boissons repliables.
2. Légendes honnêtes sur les photos de l'ancienne adresse.
3. Socle technique propre et léger (accueil ~205 Ko).

---
name: La Piste Mettet · la meule sur la grille
colors:
  encre: "#1E1612"
  creme: "#F3E8D2"
  fromage: "#E8B54A"
  rouge: "#C42A1B"
  bois: "#B9875A"
typography:
  affiche:
    fontFamily: Big Shoulders Display
    fontWeight: 800
  lecture:
    fontFamily: Zodiak
    fontWeight: 400
rounded:
  none: 0px
  meule: 50%
spacing:
  gouttiere: 24px
  section: 128px
---

# DESIGN · La Piste Mettet (Diabolo Events) · raw-skills

## Overview
Concept : *au 2e étage de la tour du circuit, la demi-meule donne le départ et chaque table court en écurie.*
Objet directeur : la demi-meule de raclette sous la résistance (`photos/02-raclette-table-charcuteries.webp`), rangée sur la grille de départ des écuries.

## Implementation principles
- Typographie : une voix d'affiche condensée, grasse, en capitales (signalétique de circuit, comme le logo « La Piste ») ; une voix de lecture serif éditoriale, comme un programme officiel imprimé.
- Couleur : encre brun très foncé et crème en alternance, un bandeau jaune fromage par page au plus, rouge enseigne réservé à l'action principale.
- Espacement : sections généreuses (128 px bureau, 72 px mobile), composition serrée à l'intérieur des cases.
- Images : 3 photos seulement, étalonnage chaud commun, la meilleure (02) en héros de l'accueil ; masques en coin de meule plutôt que rectangles nus.
- Hiérarchie : un seul effet d'échelle extrême par page ; les prix ne dépassent jamais le nom du plat.

## Colors (R9)
| Rôle | Valeur | Tiré de |
|---|---|---|
| Fond sombre « encre » | #1E1612 | ombres du fond de salle, photo 02 ; encre du logo 05 |
| Fond clair « crème » | #F3E8D2 | assiettes et logo 04 (fond crème) |
| Fond bandeau « fromage » | #E8B54A | croûte et coulée de la demi-meule, photo 02 |
| Accent « rouge enseigne » | #C42A1B | rouge du logo et du site actuel (`site-actuel/desktop-haut.png`) |
| Matière « bois » | #B9875A | plateau de la table, photo 03 (grain, jamais fond) |
Contrastes : crème sur encre 15,6:1 ; encre sur fromage 9,6:1 ; crème sur rouge 5,3:1 ; rouge sur crème 5,3:1.
Matière : grain de bois léger (SVG feTurbulence) sur les fonds encre ; damier de nappe aux passages de section.

## Typography (R8)
- Affiche : Big Shoulders Display 800 (auto-hébergée, woff2) — condensée et grasse comme le logotype « La Piste » et les numéros de course.
- Lecture : Zodiak 400 et italique — serif contrastée, lisible à 17 px, elle donne le ton « programme officiel ».
- Échelle (5 niveaux) : 17 px corps · 22 px intertitre · 40 px titre de plat/section courte · 88–104 px titre de section · 120–220 px h1 (une fois par page).

## Components (R1 : système de l'objet)
1. **Coin de meule** (`.meule`) : masque `clip-path` en quart de disque à croûte (arc + angle droit), appliqué aux photos et aux fonds de titre. Pages : accueil (héros), le Grand Prix (ouverture), infos (pastille du plan), carte (fond du virage 2 « La course »), 404.
2. **Case de grille** (`.case`) : case ouverte à équerres, décalée en quinconce comme une grille de départ, numérotée P1, P2, P3… Pages : accueil (formules), carte (formules), infos (jours de la semaine), le Grand Prix (les trois tours).
3. **Damier de nappe** (`.damier`) : bande de damier encre/crème qui marque chaque arrivée de page et le pied. Toutes les pages.
4. **Coulée** (`.coulee`) : bord de section ondulé comme le fromage qui coule sous la résistance ; transition dessinée entre deux fonds. Accueil, carte, le Grand Prix, infos.
5. **Numéro de course** (`.dossard`) : numéro en affiche dans un disque, qui numérote les virages de la carte et les tours. Carte, le Grand Prix, accueil.

## Photos (R5, R6, R7) · design-imagery-photography
| Rang | Photo | Taille | Sujet / point focal | Emplacement | Affichage max (÷1,5) |
|---|---|---|---|---|---|
| 1 | 02-raclette-table-charcuteries | 1200×1800 | demi-meule au centre-haut (50 % 38 %) | héros accueil, coin de meule | 800 px |
| 2 | 03-table-trinquer-vue-dessus | 1800×1200 | mains qui trinquent au centre | accueil, photo pleine largeur (O3) | 1200 px |
| 3 | 01-raclette-table-vertical | 1200×1800 | meule et verre, flou de premier plan (45 % 45 %) | ouverture du Grand Prix | 800 px |
| — | 04 / 05 logos | — | — | en-tête (04 sur crème), pied (05 sur encre) | — |
Ratios fixés : 2:3 (portraits), 3:2 (paysage), 1:1 (coin de meule). Traitement commun : légère saturation chaude, grain, pas de filet. Un seul héros par page ; la carte et les infos n'ont pas de photo de tête (stratégie R7 : système typographique fort + composants de l'objet). Aucune photo écartée hormis les logos hors emplacement photo.

## Do's and Don'ts (R1 à R22)
- R1 Do : coin de meule, case de grille, damier, coulée, dossard sur chaque page. Don't : un décor qui resterait valable pour un autre restaurant.
- R2 Don't : la charpente « nom géant + moitié photo → liste à filets → photo/texte → numéro géant → pied ». Do : scène pleine page à l'accueil, forme exclusive par page.
- R3 Do : premier écran plein à 1440×900, titre et photo en chevauchement.
- R4 Do : h1 ≥ 88 px à 1440, le plus gros du premier écran.
- R5 Do : meilleure photo au plus grand emplacement, ≤ largeur source / 1,5, srcset. Don't : filet autour d'une photo.
- R6 Do : héros = la raclette (produit) en couleur.
- R7 Don't : icône SVG primitive agrandie. Carte et infos : système typographique.
- R8 Do : deux voix, corps ≥ 15 px, 5 niveaux, un effet > 100 px par page. Don't : prix plus grand que le nom.
- R9 Do : 3 fonds (encre, crème, fromage) + 1 accent (rouge), alternance, grain de bois.
- R10 Do (fait, `src/styles/mouvement.css`) : entrée = la demi-meule pivote sur son bras (rotate -9° → 0, origine haut droit, 900 ms), le h1 monte par rideau (clip-path + translate, 700 ms), chapeau/action en décalé 60–80 ms, le damier part (background-position) ; révélation au défilement (scroll-driven `view()`, transform seul, rien n'est caché sans JS) = la coulée s'écoule (scaleY .22 → 1), les dossards roulent (rotate -200° + translate), les cases se rangent sur la grille (translate -56 px) ; signature = « racler la chicane » : au survol/focus d'une Chicane (lien vers le virage des raclettes), le fromage coule sur la ligne (scaleX, bord ondulé de la coulée), le dossard fait un tour de roue, le prix recule ; transition de page cross-document (`@view-transition`), titre non partagé (révision 1 : le morph se superposait au chapeau), nouvelle page balayée de haut en bas comme un drapeau (clip-path 500 ms), en-tête fixe. Courbes Emil Kowalski (--ease-out .23,1,.32,1 ; --ease-in-out .77,0,.175,1). Don't : boucle infinie, opacité sur la photo de tête (LCP), animation hors `prefers-reduced-motion: no-preference`.
- R11 Do : 21 lignes → grille régulière par familles, index collant, 3 niveaux, rubriques insécables.
- R12 Do : chaque prix sur la ligne de son plat (17 plats + 4 formules).
- R13 Do : l'accueil nomme les trois Chicane et les formules avec prix.
- R14 Do : état de saison selon la date de build (en saison / saison terminée). Don't : « à confirmer », « source ».
- R15 Do : horaires complets sur Infos seulement, une ligne au pied ; formules détaillées sur la carte seulement ; fr-BE (18 h, 19,50 €).
- R16 Do : bouton rouge plein « Inscrire mon écurie » (lien réel), numéro géant une fois (Infos), en-tête collant avec logo réel (sous 860 px : une ligne de 64 px, logo, Réserver, menu `<details>` sans JS), liens externes signalés par icône SVG.
- R17 Do : héros mobile composé à part, object-position explicite.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og complet 1200×630, favicon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko préchargées ; contrôle `verifier-livraison.mjs`.
- R20 (phase 3) : relecture composant par composant.
- R21 Don't : glyphes Unicode d'icônes ; flèches en SVG (`Fleche.astro`).
- R22 Do : aspect-ratio + object-position sur chaque image recadrée ; aucun overflow-x masqué sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le logo réel porte le nom ; le h1 dit « quoi + où » (raclette, circuit de Mettet) |
| O2 Héros photo à fond perdu | **retenu** | photo 02 (1200 px) de qualité, la raclette elle-même ; masquée en coin de meule |
| O3 Photo pleine largeur | **retenu** | photo 03 (1800 px), la tablée qui trinque : l'esprit écurie |
| O4 Bandeau de chiffres | écarté | pas 3 faits chiffrés indépendants hors prix déjà montrés |
| O5 Note en clair | écarté | 10 avis seulement, sans extrait textuel |
| O6 Grille des tarifs | **retenu** | trois formules à prix fixe par pilote : la grille de départ même |
| O7 Plats signatures | **retenu** | les trois Chicane (25, 29, 33 €) |
| O8 Horaires en image | **retenu** | 3 jours fermés, 4 jours dès 18 h, saison datée : 7 cases de grille |
| O9 Contraste d'échelle | écarté (partiel) | l'effet extrême est réservé au h1 |
| O10 Côte à côte | écarté | fusionné dans l'ouverture du Grand Prix sans en faire un outil |
| O11 Une section par espace | écarté | aucun espace photographié séparément |
| O12 Index de carte enrichi | écarté | 5 familles seulement : index de virages simple |

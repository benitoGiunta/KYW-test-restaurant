---
name: Phở Bo · la boîte kraft
colors:
  creme: "#F6EFE3"
  kraft: "#C8A57C"
  kraft-fonce: "#8A6038"
  rouge: "#BE0D24"
  encre: "#2B1B10"
typography:
  affiche:
    fontFamily: Anton
    fontWeight: 400
  lecture:
    fontFamily: Literata
    fontWeight: 400
    fontSize: 17px
rounded:
  couvercle: 50%
  etiquette: 3px
spacing:
  gouttiere: clamp(1.25rem, 5vw, 5rem)
---

# DESIGN.md : Phở Bo (raw-skills)

## Implementation principles
1. Un fait = un endroit (R15). Tout vient de `src/data/site.ts`, lui-même lu dans `donnees.json`.
2. L'objet directeur (barquette kraft + pots de sauce + code écrit sur la boîte) se lit dans chaque page par ses composants, pas seulement en photo.
3. Aucun contenu dépendant du JS ; animations (phase 2) coupées sous `prefers-reduced-motion`.
4. Photos via `astro:assets` (AVIF/WebP, srcset), largeur affichée ≤ largeur source / 1,5.
5. Chemins internes relatifs à `import.meta.env.BASE_URL`.

## Palette du lieu (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| `--creme` | #F6EFE3 | fond du site actuel (`site-actuel/desktop-haut.png`), intérieur des couvercles |
| `--kraft` | #C8A57C | carton de la barquette, `13-rouleaux-emporter.png` (éclairci depuis #6D4624 mesuré à l'ombre) |
| `--kraft-fonce` | #8A6038 | ombre du carton (même photo), trame seulement, jamais sous un texte |
| `--rouge` | #BE0D24 | logo `21-logo.png` : accent unique, boutons, étiquettes, bandeau |
| `--encre` | #2B1B10 | texte (≥ 12:1 sur crème, ≥ 7:1 sur kraft) |
Fonds de section : crème, kraft, rouge (3 au plus). Matière : trame de fibres kraft (SVG `feTurbulence` en fond, opacité 0,18).

## Deux voix typographiques (R8)
- **Affiche : Anton 400** (condensée grasse) : parente des titres condensés rouges du site actuel ; sert aussi aux codes (S1, R3) comme écrits au marqueur sur la boîte.
- **Lecture : Literata 400** (sérif de lecture, couvre le « ở ») : contraste de structure avec Anton. Corps 17 px, jamais < 15 px.
- Échelle (5 niveaux) : 15 / 17 / 24 / 48 / clamp(88 → 150 px). Un seul effet > 100 px par page.
- Sous-ensembles woff2 auto-hébergés (paramètre `text=`), 41,9 Ko au total, préchargés.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Couvercle** | disque crème à liseré (pot de sauce vu de dessus) qui reçoit un plat détouré ; ombre commune | accueil (scène), carte (signatures), la boîte, infos (repère du plan) |
| **Étiquette-code** | rectangle rouge légèrement incliné, code en Anton blanc (S1, R3, N1…) : le code que le comptoir écrit sur la boîte | toutes les pages (carte : chaque ligne ; accueil : plats nommés ; infos : « 9 » de l'adresse ; la boîte : étapes) |
| **Bord de ticket** | bord dentelé (mask-image en dents de scie) qui ferme une section comme un ticket détaché | toutes les pages, changements de fond |
| **Trame kraft** | fond de fibres tirées du carton | toutes les pages (au moins une section) |

## Direction photo (R5, R6, R7)
Inventaire par script (dimensions, qualité notée dans `photos/index.json`). Tous les plats sont détourés : fond fourni par le Couvercle ou la trame kraft. Ratios : 1:1 (détourés), 4:5 (photo de la boîte), 16:9 (OG seulement). Traitement commun : ombre portée `drop-shadow(0 18px 24px rgb(43 27 16 / .28))`.

| Photo | Px | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 17-categorie-rice-paper-roll.webp | 1536 | 4 | héros carte | 1024 |
| 19-categorie-pho.png | 1080 | 4 | héros accueil (scène) | 720 |
| 15-categorie-bobun.png | 1080 | 4 | accueil (plats nommés), carte bobun | 720 |
| 18-categorie-loc-lac.png | 1080 | 4 | accueil, carte maison | 720 |
| 14-categorie-thai.png | 1080 | 4 | carte thaï | 720 |
| 16-categorie-pate-riz.png | 1080 | 4 | carte pâtes de riz | 720 |
| 20-categorie-extra.png | 1080 | 4 | carte extras | 720 |
| 13-rouleaux-emporter.png | 600 | 2 | héros « La boîte » (objet directeur, en entier, petit) | 400 |
| 11-bobun-boeuf, 10-pate-riz-scampis, 08-loc-lac, 07-nems, 05-tempura, 03-dimsum, 02-basilic | 600 | 3 | la boîte / infos (petits couvercles) | 400 |
| 01, 04, 06, 09, 12 | 600 | 3 | écartées : doublons des visuels 1080 (curry, dim sum, bobun crevettes) ou sujet incertain (06) |
| 21-logo.png / 22-logo-blanc.png | — | 5 | en-tête / bandeau rouge | — |
| 23-logo-jaune-baseline.png | 512 | 5 | écarté : jaune hors palette (1 accent) |
Un seul héros par page, jamais le même. Aucun filet autour d'une photo.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : Couvercle, Étiquette-code, Bord de ticket, Trame kraft sur chaque page. Don't : palette seule.
- R2 Do : ouvertures propres (accueil scène couvercle pleine page ; carte bon de commande ; la boîte en trois étapes ; infos plan). Don't : charpente héros/moitié-moitié/liste/bandeau numéro.
- R3 Do : héros composé (h1 qui chevauche le couvercle). Don't : vide > 200 px.
- R4 Do : h1 « Le phở à emporter, rue du Président » ≥ 88 px. Don't : copier le logo.
- R5 Do : table ci-dessus, srcset, ≤ source/1,5. Don't : filet, même héros sur deux pages.
- R6 Do : phở en couleur au premier écran. Don't : objet vide.
- R7 Sans photo de salle : meilleures photos de plats + système typographique. Don't : icône primitive agrandie.
- R8 Do : Anton + Literata, ≥ 15 px, prix < nom. Don't : deux sans voisines.
- R9 Do : crème / kraft / rouge alternés, trame kraft. Don't : > 3 fonds.
- R10 Phase 2 : entrée, révélation des couvercles, interaction étiquette, transition `view-transition-name` sur le h1. Reduced motion coupe tout.
- R11 ~44 lignes : grille régulière + index collant qui suit la lecture, 3 niveaux (vedette phở, signatures avec couvercle, reste). Don't : column-count sur la carte.
- R12 Do : tous les prix. R13 Do : 3 plats nommés avec prix sur l'accueil (étiquettes).
- R14 Don't : statut ouvert/fermé (pas de jours fériés connus), aucun avis, aucune date d'histoire.
- R15 Do : horaires en tableau sur infos seulement (jours différents), une ligne au pied.
- R16 Do : action = « Commander en ligne » (boutique Order & Eat, à emporter) en rouge plein ; numéro en très grand une seule fois (infos). Logo réel dans l'en-tête sticky. Liens externes signalés.
- R17 Do : héros mobile composé à part. R18 Do : h1 intérieur dans les 500 px.
- R19 Do : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, woff2 ≤ 60 Ko (`verifier-livraison.mjs`).
- R20 Phase 3 : relecture visuelle. R21 Don't : glyphes Unicode d'icônes (composant `Fleche.astro` SVG). R22 Do : `aspect-ratio` + `object-position`, pas d'`overflow-x` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O7 Plats signatures en affiche | retenu | la carte a des codes et 6 familles identifiées : accueil en étiquettes + couvercles |
| O12 Index de carte enrichi | retenu | 8 rubriques, ~44 lignes : index collant marqué par l'étiquette-code |
| Emil Kowalski (phase 2) | retenu | emil-design-eng, choreograph, improve-animations, fix-layout-shift : courbes, durées, séquence d'entrée à délais variables ; voir `src/styles/motion.css` |
| O9 Contraste d'échelle des titres | retenu | direction d'affiche condensée (titres du site actuel) |
| O8 Horaires en image | retenu (sans statut) | horaires différents selon les jours (lundi, vendredi) : grille jours × heures ; pas de statut (R14) |
| O1 Nom en affiche | écarté | le nom est porté par le logo script réel, pas par une grotesque |
| O2 Héros photo à fond perdu | écarté | aucune photo de lieu, plats détourés trop petits |
| O3 Photo pleine largeur | écarté | aucune vue ni salle |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres réels sourcés (pas d'année, pas de note) |
| O5 Note et distinctions | écarté | aucune note publique |
| O6 Grille des tarifs | écarté | pas de formules ni buffet |
| O10 Intérieures côte à côte | écarté | pas de photo d'histoire |
| O11 Une section par espace | écarté | pas d'espaces photographiés |

- Révision 1 : numéros de carte présentés comme aide-mémoire (rien n'est transmis, sessionStorage) ; h1 de l'accueil borné par la hauteur (svh) ; PNG de couvercle rognés.

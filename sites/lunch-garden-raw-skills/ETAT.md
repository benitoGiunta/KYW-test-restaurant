# ETAT · lunch-garden-raw-skills · fin de phase 1 (construction-1, 02/01/2027)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules), plus Refero (89174b8) et web-typography (wondelai 5702729). design.md (326ec86) par npx.
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (assiette à liseré vert, plateau du self, claustra en feuilles), choix motivé : **l'assiette blanche à double liseré vert** (`photos/29-plat-salade.jpg`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 5 avertissements « jeton non référencé »), export `--format css-vars` → `src/styles/tokens-design.css` (référence ; `global.css` reprend les mêmes valeurs), principes, palette avec fichiers, deux voix (Zodiak 700 / Switzer 400-600), composants Marli, Liseré, Étiquette de marli, Cadran, table photo → emplacement, R1 à R22, « Outils raw-skills » (O3, O6, O7, O8, O12 retenus).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page (scène de l'assiette, arc de la journée, table des valeurs, plan dans l'assiette).
- Site Astro complet : accueil, carte, maison, infos, 404 ; `src/data.js` (faits de donnees.json seulement) ; en-tête sticky avec logo réel (SVG recoloré en currentColor) ; pied restaurant complet + `@kyw/footer`.
- og 1200×630 composées (sharp, 4 pages), favicon svg/ico, apple-touch-icon ; polices 56,7 Ko (3 woff2 préchargées 2).
- Build OK : `scripts/q.sh lunch-garden-raw-skills-build node scripts/build-site.mjs sites/lunch-garden-raw-skills` ; `verifier-livraison.mjs` : OK R19 (og, canonical, JSON-LD, noindex, mention unique, h1 unique, aucun glyphe R21, images AVIF/WebP).

## Reste (phases 2 et 3)
- Aucune capture faite (phase 1 sans QA navigateur) : vérifier en priorité R3/R17 (scène de l'accueil à 1440×900 et 390×844 : hauteur de l'en-tête mobile 2 rangs ≈ 112 px, disque + h1 + bouton dans le premier écran), l'arc de la journée (étiquettes qui se chevauchent ?), la table des valeurs (étiquettes autour de l'anneau à 1440 ; la liste mobile remplace les couverts sous 760 px), le Liseré (filets dans le bon sens).
- R10 (phase 2) : séquence d'entrée, révélation de l'anneau au défilement, interaction signature (l'assiette / l'arc), view-transition sur h1 ou Marli, survols déjà à 2 propriétés (à mesurer).
- R5 : mesurer naturalWidth / largeur affichée (Marli héros ≤ 780 px, widths 360–1200 ; photo maison 100vw jusqu'à 1800w : à 1440 CSS DPR 2 = insuffisant par nature, source 1800 px → envisager une largeur max de 1200 px pour la photo pleine largeur ou l'accepter en DPR 1).
- R11 : hauteur mobile de la carte ; R20 relecture visuelle ; `CONTROLE.md` à écrire (tableau R1–R22).
- Orthographe automatique du texte rendu (R15).

## Décisions et hypothèses
- Restaurant de Jambes (Avenue Prince de Liège 57) comme le dossier ; téléphone 0490 47 59 25 (site), e-mail général info@lunchgarden.be.
- Non affichés : petit-déjeuner à volonté 18,99 € (non proposé à Jambes, dossier), suggestion saumon (période passée), note Tripadvisor 2,9 et reprise CIM Capital (« à confirmer »), numéro d'annuaire tiers.
- « Vol-au-vent de gibier » : retiré automatiquement par la date de build après le 03/01/2027 (R14, `fin` dans data.js).
- Salad bar sorti de « Lunch & Dîner » en rubrique propre (4 lignes) pour la lisibilité ; carte ≈ 30 lignes → grille régulière + index collant (R11).
- Valeurs traduites du néerlandais (respect, esprit d'entreprise…), « Voordeelmenu » gardé sous son nom.
- Pas de frise (2 dates réelles seulement : 1966, 1993).
- Photo 34 (vol-au-vent « à confirmer ») utilisée sans nommer le plat (alt neutre) ; 27 nommée scampi diabolique d'après l'index photo.
- Numéro en très grand une seule fois : page infos. Un bouton tomate par écran ; l'appel d'en-tête est en contour.
- Pas de réservation en ligne : action principale = appeler (accueil), itinéraire (infos), formulaire groupes (carte), voir la carte (maison, 404).

# NOTES R&D — site B (skills d'Emil Kowalski)

- Début : 22/12/2026 18:57:49 UTC · Fin : 22/12/2026 19:13 UTC (≈ 16 min effectives)
- Pages (4) : accueil, `carte/`, `maison/`, `infos/`. Build : `pnpm build:site sites/maison-des-desserts-design-b-portfolio` → `dist/maison-des-desserts-design-b/portfolio/`.

## Direction visuelle (une phrase)
Le vert de l'enseigne posé sur le crème d'un papier de pâtissier : une carte imprimée à l'ancienne (Instrument Serif + Hanken Grotesk, prix alignés sur pointillés), où les vraies photos de la vitrine et des salles portent le site.

## Skills lues / appliquées (fichiers)
- `emil-design-eng/SKILL.md` (chargée par l'outil Skill), `ui-cheatsheet.md`, `performance-cheatsheet.md` : conception et finition.
- `animate/SKILL.md` (lu en entier) : décisions de mouvement, table « Never Ship » utilisée comme auto-contrôle final.
- `choreograph/SKILL.md` (lu en entier) : entrée du hero.
- `fix-layout-shift/SKILL.md` (chargée par l'outil Skill) : harnais Playwright lent/froid, 390 et 1440 px, avant/après.
- `review-animations` : **non exécutée**. L'outil Skill la refuse (`disable-model-invocation`, « réservée à une invocation explicite de l'utilisateur, ne pas reproduire son déroulé »). Je n'ai donc ni lu son SKILL.md ni reproduit son déroulé. À sa place : auto-contrôle avec la table « Never Ship » d'`animate`.

## Décisions provoquées par les skills
1. **Barrière « faut-il animer ? »** (animate/emil) : rien sur la navigation fréquente. L'index des rubriques de la carte (pastilles collantes) change seulement de couleur, avec un saut direct du bandeau horizontal, sans défilement animé. Les entrées n'ont lieu qu'une fois par page (hero), et les révélations d'images au défilement (`clip-path: inset`) une seule fois, via IntersectionObserver.
2. **Chorégraphie du hero** (choreograph) : une seule entrée par conteneur. Rôles : titre = principal (montée de 16 px, 0 ms) ; chapô (10 px, 110 ms), boutons (6 px, 190 ms), statut (fondu, 240 ms) = soutien, avec des écarts décroissants et des distances différentes (pas de décalage uniforme) ; surtitre = décor (fondu seul). La photo principale n'est jamais masquée : un léger `scale(1.04 → 1)` seulement, pour ne pas retarder le LCP. Avec `prefers-reduced-motion`, tout apparaît ensemble en fondu de 300 ms, sans mouvement ni clip-path.
3. **Ingrédients imposés** (emil/animate) : courbes `--ease-out: cubic-bezier(0.23,1,0.32,1)` et `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`, jamais `ease-in` ni `transition: all`. `:active { scale(0.97) }` sur tous les boutons (160 ms). Survols conditionnés à `@media (hover: hover) and (pointer: fine)`. Menu mobile : ouverture en 220 ms, fermeture plus rapide (150 ms), uniquement transform et opacité, avec Échap et clic extérieur. Soulignement de la navigation en `scaleX` depuis la gauche. Chiffres en `tabular-nums`. Approche de −0,02 em sur les grands titres. Lignes plafonnées à 62 caractères (`62ch`).
4. **fix-layout-shift** (mesuré, harnais en Slow 4G sans cache, CPU ×4 en mobile, 4 routes × 2 largeurs, plus les parcours menu, survol et défilement) :
   - Saut au chargement des polices (toutes les pages, 3 à 17 px vers 2,5 s). Cause : le repli Times est 17 % plus large qu'Instrument Serif. Correction : largeurs mesurées dans le navigateur, puis `size-adjust: 82.7%` et des surcharges ascent/descent sur `@font-face 'Serif repli'` (et 99,5 % pour la sans) (`src/styles/global.css` l. 6-20).
   - Tableau des horaires (infos, mobile et desktop) : les colonnes se recalculaient quand le JS ajoutait la ligne « aujourd'hui » en gras. Correction : `table-layout: fixed` (`global.css`, `.hours`).
   - Le bouton « Menu »/« Fermer » changeait de largeur. Correction : `min-width: 6.25em`.
   - Le statut « ouvert / fermé » injecté en JS a une hauteur réservée (`.status { min-height }`).
   - CLS avant → après : accueil 0,0088 → 0,006 (desktop), 0,0001 → 0,0008 (mobile) ; carte 0,0096 → 0,002 ; maison 0,0143 → 0,0048 (mobile 0,0011 → 0) ; infos 0,0291 → 0,0037. Il reste des décalages de 4 px au chargement des polices, sous 0,01.

## Contenu (sources uniquement)
- Carte complète (13 rubriques, 142 lignes) tirée de `donnees.json` → `src/data/carte.json`. Prix illisibles marqués « à confirmer » (chocolat viennois, mignardises, biétrumés, galette) ; « au comptoir » pour les pâtisseries du comptoir.
- Histoire : dates présentées avec leur source et l'incohérence 1946 / 1987 / 1993 dite en clair ; reprise en 1974 marquée « à confirmer ».
- Aucune réservation inventée : téléphone, e-mail, boutique en ligne existante ; « réservation de table à confirmer » ; accès, parking et transports « à confirmer ».
- Photos 16, 17 et 18 (probablement de banque d'images, qualité 2) écartées.

## Alertes
- **Pas de vidéos avant/après** (exigées par fix-layout-shift) : l'enregistrement vidéo de Playwright demande un ffmpeg d'une autre révision que `/opt/pw-browsers/ffmpeg-1011`, et `playwright install` est interdit. À la place : des mesures chiffrées (JSON) et des captures, dans le scratchpad.
- `review-animations` est bloquée par l'outil Skill (voir plus haut).
- Prévisualisation : `serve.mjs` doit servir `dist/` (et non `dist/maison-des-desserts-design-b`), car les assets sont en base absolue `/maison-des-desserts-design-b/portfolio/`. URL : `http://127.0.0.1:4402/maison-des-desserts-design-b/portfolio/`.
- Le statut « ouvert / fermé » suit l'heure de Bruxelles et les exceptions des fêtes 2026 de la carte PDF. Les horaires des 21, 27 et 28/12 (ouverture exceptionnelle) sont supposés de 8 h à 18 h dans le calcul : à confirmer.
- Polices chargées depuis le CDN Google Fonts (non auto-hébergées).

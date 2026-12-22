# Le D'Arville — approche D (portfolio complet) : trace des étapes

## 1. Direction — Refero (refero-design)

Pas de MCP Refero dans cette session : recherche faite avec les références embarquées
(`anti-ai-slop.md`, `color.md`, `typography.md`) et la matière réelle (22 photos, `donnees.json`, captures du site actuel).

**Brief Refero.** Concevoir le site vitrine d'une table gastronomique installée dans une ferme du 19e siècle à Wierde,
pour des convives de la région namuroise (repas d'occasion, séminaires, nuitée à Barabas), web, 390 et 1440 px.
But : comprendre l'offre et réserver (Zenchef, téléphone). Ton : franc, campagnard, généreux, pas compassé.
Objection : « encore un gastro guindé » / photos de 2018 très saturées. Souvenir : le domaine (ferme, étang, prairie, villa à 200 m).

**Constat sur la matière.** Les photos sont saturées (HDR 2018) : brique orange, voile rouge, herbe vert vif, ciel bleu.
Une direction « calme éditoriale crème + serif italique + terracotta » (signalée comme tic n° 4 par Refero) se battrait
avec ces photos et ressemblerait à n'importe quel hôtel. Les images portent la couleur : l'interface doit rester neutre et franche.

**Verrou de référence.**
- Direction principale : *catalogue de domaine image-first* — canevas blanc, photographie plein cadre qui porte la couleur,
  grande grotesque élargie très grasse pour le nom et les titres, filets fins, numéros et étiquettes en capitales condensées.
- Préserver : (1) blanc neutre, pas de crème ; (2) photo dominante à chaque premier écran ; (3) une seule couleur d'accent,
  le rouge de la voile, réservée à l'action « Réserver » et à l'indicateur de page ; (4) aucun « card » : sections, filets, colonnes ;
  (5) densité d'information réelle (prix, jours, distances) mise en valeur typographiquement.
- Emprunt limité : bandeau sombre « eau de l'étang » (#15211C) pour un seul bloc fonctionnel par page (la semaine de service).
- Rôles : accent = action/état courant uniquement ; vert sombre = surface d'un bloc d'information, jamais décor.
- Médias : vraies photos, ratio fixé, `<Picture>` AVIF/WebP ; aucune fausse illustration CSS.
- Rejeter : crème + serif italique, mot isolé en italique de couleur, grille de cartes arrondies, hero texte gauche / image droite,
  témoignages inventés, compteurs animés.

**Registre de décisions.**

| Décision | Source | Rôle préservé | Pourquoi |
|---|---|---|---|
| Canevas blanc, encre #1C1B19 | anti-slop n° 4 et n° 7, color.md « restraint » | neutres 80 % | les photos saturées portent la couleur |
| Accent rouge voile #B8361A (5,9:1 sur blanc) | photo 05/08 (voile rouge), orange du site actuel | CTA + page courante seulement | lien à la marque existante sans la peindre partout |
| Archivo élargie 800 pour titres | typography.md « display with intent », contraste de largeur | titres et nom | évoque l'enseigne peinte sur brique, pas la carte de restaurant guindée |
| Source Serif 4 pour le texte et la carte | web-typography « type to live with » | lecture | descriptions de plats longues, lisibilité |
| Semaine de service en grille 7 × 2 | donnees.json (jours connus, heures inconnues) | bloc d'info sombre | détail mémorable et utile ; heures « à confirmer » |
| Ligne « 200 m » entre restaurant et Barabas | dossier.md (5 ha, 200 m) | graphique code-natif simple | raconter le domaine sans inventer |
| Pas de cartes, filets 1 px | anti-slop n° 2 | — | grouper par alignement |

## 2. Système — DESIGN.md + web-typography
- `DESIGN.md` au format Google (front matter YAML + 10 sections dans l'ordre) ; `@google/design.md lint` : 0 erreur, 0 avertissement
  (la règle `orphaned-tokens` a obligé à rattacher chaque couleur à un composant : `menu-row-meta`, `week-band-meta`, `inverse`…).
- `export --format css-tailwind` → `src/styles/tokens.css` (`@theme` renommé `:root`) ; les jetons `motion` ne sont pas exportés
  par l'outil : recopiés à la main. Les `clamp()` des titres partent des jetons `--text-sm-display` / `--text-display`.
- web-typography : rôles « type for a moment » (Archivo variable, `wdth` 125 pour l'enseigne, 82 pour les étiquettes) /
  « type to live with » (Source Serif 4, 17 px, 1,6, mesure 64ch) ; chiffres tabulaires pour les prix ; repli système déclaré.
  Score diagnostic : 9/10 (charge des polices Google non mesurée sous 200 Ko).

## 3. Implémentation — Modern Web Guidance
- Guides consultés : `navbar`, `typography`, `motion`, `visually-stable-font-fallbacks`, `optimize-image-priority`.
- Navigation : une seule liste `<ul popover>` + bouton `popovertarget` (fonctionne sans JS), passage en ligne mesuré
  (`scrollWidth` vs `clientWidth`, `ResizeObserver`) plutôt qu'un point de rupture codé, `aria-current="page"` souligné (≥ 3:1).
- `clamp()` avec maximum ≤ 2,5 × minimum (zoom 200 %) — a fixé la taille du nom (5 → 12,5 rem) ; `text-wrap: balance/pretty` ciblés ;
  `font-size-adjust: from-font` ; `fetchpriority="high"` + `loading="eager"` sur la seule photo d'ouverture, `lazy` ailleurs.
- Mouvement réduit : animations ouvertes seulement sous `no-preference`, état final garanti.

## 4. Mouvement et finition — skills d'Emil Kowalski
- emil-design-eng : courbe `cubic-bezier(0.23,1,0.32,1)`, sortie du menu jamais en ease-in (corrigé dans DESIGN.md), `scale(0.97)`
  à la pression, survols sous `(hover: hover) and (pointer: fine)`, menu qui part de son déclencheur (`transform-origin: top right`).
- emil-choreograph : grille de la semaine = un seul niveau d'entrée (le conteneur ne bouge pas, seules les pastilles se posent),
  délais non uniformes et décroissants (0, 40, 75, 105, 130, 150, 165 ms).
- emil-review-animations (auto-revue) : révélation ramenée de 640 à 560 ms, zoom d'image 900 → 720 ms ; en mouvement réduit,
  fondu d'opacité seul au lieu de rien.
- emil-fix-layout-shift : mesure CLS réseau ralenti, cache vidé, 390/1440 px. Avant : accueil mobile 0,184, carte desktop 0,062
  (le nom passait d'une à deux lignes au chargement de la police ; la navigation basculait après le premier rendu).
  Correctifs à la cause : coupures de titre déterministes (`<span>` en bloc), mesure de la navigation dans un script en ligne
  juste après l'en-tête. Après : toutes les pages ≤ 0,016.
- emil-mobile-native : `-webkit-tap-highlight-color`, `touch-action: manipulation`, `viewport-fit=cover` + `env(safe-area-inset-top)`,
  `user-select: none` sur les boutons seulement, pas de `overscroll-behavior: none` (site document : le tirer-pour-rafraîchir reste).
  À vérifier sur un vrai téléphone (non fait ici).

## Piège rencontré
Astro : une classe passée à un composant enfant (`<Photo class="m1">`) ne reçoit le style du parent que si l'enfant
propage `{...rest}` (attribut `data-astro-cid`). Ensuite, `.parent > *` scopé vaut (0,3,0) et écrase `.m1` (0,2,0) :
nommer les enfants explicitement plutôt que `> *`.

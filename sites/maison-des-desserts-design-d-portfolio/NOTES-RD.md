# NOTES R&D — site D · La Maison des Desserts (portfolio complet de skills)

Début : 2026-12-22 18:57:49 UTC · Fin : 2026-12-22 20:01:58 UTC (64 min d'horloge, une pause pour limite d'usage comprise)

Ordre imposé : 1. Refero (direction) → 2. Google DESIGN.md + web-typography (système) → 3. Modern Web Guidance (implémentation) → 4. Emil Kowalski (mouvement, finition, contrôles).

---

## Étape 1 — Direction : Refero (`refero-design`)

**Fichiers lus** : `SKILL.md` (intégral, via l'outil Skill), `references/anti-ai-slop.md` (intégral), `references/visual-workflow.md`, `references/color.md` (§0-2), `references/copywriting.md` (héros, preuves, mots bannis, check-list). `spec.md` annoncé dans la consigne **n'existe pas** dans le dossier de la skill (seulement `SKILL.md`, `agents/openai.yaml`, `references/`). Pas de MCP Refero : aucune recherche `refero_search_styles/screens/flows` possible.

**Conséquence de méthode (règle de la skill)** : « If tools are unavailable, use bundled craft references and keep the same reference-lock workflow » + « lock a user-provided visual source ». La source visuelle verrouillée est donc **le lieu réel**, documenté par les photos du dossier et les captures du site actuel, pas un style de catalogue.

### Brief (format Refero)
```
Designing un site vitrine de 4 pages pour les clients d'un salon de thé-pâtisserie namurois, web (390 et 1440).
Goal : savoir ce qu'on y mange et à quel prix, quand c'est ouvert, comment venir / appeler.
Tone : maison de tradition, nette, un peu théâtrale (vitrine), pas mièvre.
Main objection/risk : site actuel = carte en PDF, dates contradictoires, horaires noyés ; risque IA = « cream + serif italique + terracotta ».
Must remember : le mur rayé anthracite du salon, avec le tableau encadré entre deux appliques laiton.
Constraints : données sourcées seulement, pas de réservation en ligne (téléphone), AA, reduced-motion, Astro statique.
Research needed : styles (lieu réel faute de MCP), screens (carte lisible = liste de prix typographiée), pas de flow (aucun parcours multi-étapes).
Path : direct build sur direction verrouillée.
```

### Références étudiées (preuves, pas catalogue)
1. `photos/04-salle-tableau-rayures.jpg` — mur à larges bandes verticales anthracite / gris charbon, soubassement à panneaux blancs moulurés, tableau doré centré entre deux appliques laiton. **Référence primaire.**
2. `photos/03-salle-colonne.jpg`, `05-salle-fenetre.jpg` — salle noire et blanche, sol clair, chaises noires, nappes blanches : palette quasi achromatique, contraste fort.
3. `photos/07` et `08` — entremets photographiés sur fond noir avec l'étiquette carrée blanche de la maison : la photo produit sur noir est déjà un code de la marque.
4. `photos/19-logo.png` — didone or sur noir « La Maison des Desserts, E. de HUCORNE ».
5. `site-actuel/desktop-haut.png` — héros plein cadre de la vitrine de Noël + titre Playfair centré + boutons dorés arrondis : **à ne pas reproduire** (c'est le gabarit « photo plein écran + titre centré »).
6. `photos/02-facade-jour.jpg` — enseigne verte en drapeau sur la façade : seul vert de la marque.

### Verrou de référence
```
Primary reference/direction : le salon rayé (photo 04) — papier blanc du soubassement + mur à bandes anthracite.
Preserve : 1) fond clair blanc cassé froid (pas crème), 2) bandes verticales anthracite larges et régulières comme motif-signature,
           3) contraste noir / blanc quasi achromatique, 4) photos produits sur noir comme « tableaux » accrochés, 5) angles vifs (rayon 0), filets fins.
Borrow only : a) le laiton des appliques et du cadre (photo 04, logo) ; b) le vert de l'enseigne (photo 02).
Role rules : laiton = cadres de photos et marque, uniquement sur fond anthracite (jamais texte courant, jamais fond de bouton) ;
             vert enseigne = statut « ouvert maintenant » uniquement ; CTA = aplat anthracite, rayon 0.
Media strategy : vraies photos du dossier ; héros = vitrine de Noël « accrochée » au mur rayé dans un cadre laiton fin (ratio 4:3 → recadrage 4:5 au mobile) ;
                 pâtisseries sur noir pour la bande « vitrine » ; pains et mie pour la boulangerie.
Reject : héros photo plein écran + titre centré (site actuel), cartes arrondies à ombre, crème + terracotta, mot en italique coloré dans le titre,
         boutons dorés arrondis, carte en PDF, emoji, faux avis.
Token commitments : fond #F7F7F5 papier, encre #1E1F22, mur #2A2C30 / #34363B en bandes, laiton #B8975E (déco sur sombre),
                    vert enseigne #2E6B45 (statut), rayon 0, filets 1 px encre 15 %.
```

### Registre de décisions (avant code)
| Décision | Source | Règle / rôle | Pourquoi |
|---|---|---|---|
| Fond clair froid, pas crème | photo 03/05 (murs blancs), anti-slop #3/#4 | canvas | le lieu est noir et blanc ; la crème serait la moyenne IA |
| Motif de bandes verticales anthracite (CSS `repeating-linear-gradient`) | photo 04 | décor de « mur », jamais derrière du texte courant long | primitive géométrique fidèle à la source (autorisée par #9) |
| Photo accrochée dans un cadre laiton sur le mur rayé | photo 04 (tableau + appliques) | laiton = cadre seulement | détail mémorable propre à CETTE maison (test d'identité) |
| Titre didone | logo + site actuel (didone Playfair-like) | display seulement, jamais de mot isolé en italique | la marque l'utilise déjà : justification #4 point 1-4 |
| Carte en liste de prix typographiée, points de conduite, prix tabulaires | brief (carte lisible) + faiblesse du site actuel (PDF) | contenu | « screens » : la liste de prix est le patron d'une carte |
| Vert enseigne pour « Ouvert / Fermé maintenant » | photo 02 | statut uniquement | couleur sémantique réelle, sinon absente |
| Pas de cartes, sections + filets | anti-slop #2 | — | regrouper par colonnes et filets |
| Dates de l'histoire présentées comme contradictoires | données (`histoire`) + copywriting « honesty » | contenu | 1946 / 1974 / 1987 / 1993 : on dit ce que dit chaque source |
| Réservation = téléphone + e-mail, pas de formulaire | brief, `reservation.outil = null` | — | aucun outil de réservation n'existe |
| Copie : scènes concrètes, pas de mots bannis (« savoir-faire d'exception », « élevez ») | copywriting.md | — | preuve > emphase |

**Direction en une phrase** : le salon rayé de la rue Haute Marcelle mis en page — papier blanc, mur à bandes anthracite, photos accrochées dans un fin cadre laiton, didone de la marque et carte typographiée comme une ardoise de prix.

**Ce que Refero a changé** : sans la skill, j'aurais très probablement fait le héros photo plein cadre + titre serif centré sur fond crème (c'est-à-dire le site actuel, et le gabarit IA « calm editorial »). Le verrou m'a imposé de partir du mur rayé réel (photo 04), d'interdire la crème et le doré en bouton, et de donner au laiton et au vert des rôles bornés.

---

## Étape 2 — Système : Google DESIGN.md (`design-md-spec`) + `web-typography`

**Fichiers lus** : `design-md-spec/docs/spec.md` (intégral, par plages), `examples/totality-festival/DESIGN.md` (front matter) ; `web-typography/SKILL.md` (outil Skill), `references/pairing-strategies.md`, `evaluating-typefaces.md` (contraste de graisse, hauteur d'x), `css-implementation.md` (replis, OpenType), `responsive-typography.md` (système fluide `clamp()`).

**Produit** : `DESIGN.md` (front matter YAML : 14 couleurs à rôles, 12 niveaux typo dont groupe `sm`, rayon unique 0, 13 espacements, 5 tokens de mouvement, 15 composants ; 10 sections dans l'ordre de la spec). `lint` : **0 erreur, 0 avertissement** (1re passe : 4 avertissements « orphaned-tokens » → ajout des composants `price-description`, `divider`, `info-panel`, suppression de `neutral` doublon). Export : `css-vars` → `src/styles/tokens.css` ; constat : `css-vars` n'exporte ni typographie ni mouvement, donc `build-tokens.sh` prend aussi l'export `css-tailwind` (`@theme` → `:root`) pour `src/styles/tokens-type.css`. Les deux sont importés par `global.css` ; les tokens de mouvement sont recopiés à la main (non exportés par la CLI).

**Ce que web-typography a décidé** :
- Didone (Bodoni Moda, axe `opsz`) **titres seulement, jamais sous 26 px** (règle « high-contrast = headlines-only ») ; corps en Instrument Sans plutôt que Jost : hauteur d'x mesurée 0,51 contre 0,46 (fontTools), et `tnum` présent pour les prix.
- Corps 17 px, interlignage 1,6, mesure 66 ch, échelle fluide `clamp()` dérivée des valeurs `sm` → base ; polices auto-hébergées WOFF2 latin ≈ 76 Ko (< 200 Ko), `swap`, didone préchargée.
- Diagnostic rapide visé : 10/10 (corps ≥ 16 px, mesure < 75 ch, interlignage ≥ 1,4, hiérarchie nette, < 200 Ko, replis, 200 % de zoom, `text-wrap: balance`, liens soulignés).

**Ce que l'étape a changé** : sans elle, le système aurait été des variables CSS ad hoc ; DESIGN.md a forcé un rôle écrit pour chaque couleur (laiton = mur, vert = statut) et des composants nommés, que le code suit. Web-typography a écarté Playfair (la police du site actuel) et fixé le plancher de 26 px pour la didone.

---

## Étape 3 — Implémentation : Modern Web Guidance (v1.0.5)

**Recherches** (`search`) : responsive navigation menu, optimize LCP hero image, self-host web fonts, scroll reveal animation, reduced motion preference, price list leader dots (rien de pertinent), skip to content link, open now status timezone, reveal elements on scroll, cross document view transition.
**Guides lus** (`retrieve`) : `navbar`, `optimize-image-priority`, `visually-stable-font-fallbacks`, `typography`, `motion`, `accessibility` (liens d'évitement, focus, cibles), `scrollspy`, `cross-document-transitions`.

**Ce qu'ils ont changé dans le code** :
- **Navigation** : une seule liste `<ul popover="auto">` + bouton `popovertarget`, bascule en ligne par mesure JS (`is-wide`, `is-measuring`, `ResizeObserver`), sans point de rupture codé en dur ; `anchor()` avec repli `inset-block-start` ; polyfill popover chargé seulement si absent ; `aria-current="page"` + soulignement (pas la couleur seule). J'aurais fait un menu burger à `<div>` et media query.
- **Carte** : sommaire collant en `scroll-target-group: auto` + `:target-current`, `aria-current` synchronisé à `scrollend`, repli IntersectionObserver ; sections `tabindex="-1"`.
- **Images** : `fetchpriority="high"` sur la seule photo LCP (en `<Picture>` avif + webp), `loading="lazy"` sans `fetchpriority="low"` ailleurs.
- **Typo** : rem et `clamp()` mixtes, `text-wrap: balance` sur titres / `pretty` sur paragraphes, pas de hauteur fixe sur les boutons (`min-block-size`).
- **Mouvement** : `@view-transition { navigation: auto }` et toutes les animations dans `prefers-reduced-motion: no-preference` (pas de `0.01ms` global) ; menu en `@starting-style` + `transition-behavior: allow-discrete` séparé.
- **Accessibilité** : lien d'évitement vers `<main tabindex="-1">`, `:focus-visible` à 2 px + décalage, cibles ≥ 44-48 px, `forced-colors`.
- **Statut ouvert / fermé** calculé en `Intl.DateTimeFormat` sur `Europe/Brussels` (pas l'heure locale du visiteur).

---

## Étape 4 — Mouvement et finition : skills d'Emil Kowalski

**Fichiers lus** : `emil-design-eng/SKILL.md`, `ui-cheatsheet.md`, `performance-cheatsheet.md` ; `animate/SKILL.md` + `RECIPES.md` (§ Scroll reveal) ; `choreograph/SKILL.md` ; `fix-layout-shift/SKILL.md`.

**emil-design-eng** : courbes `--ease-out: cubic-bezier(0.23,1,0.32,1)` et `--ease-in-out: cubic-bezier(0.77,0,0.175,1)` (au lieu des `ease`/`ease-out` natifs prévus dans DESIGN.md v1, tokens mis à jour) ; `scale(0.97)` au `:active` des boutons ; survols sous `(hover: hover) and (pointer: fine)` ; transitions nommées propriété par propriété ; chiffres tabulaires pour prix et horaires.

**animate** : verrou « faut-il animer ? » → site vu rarement : dévoilement des photos accrochées autorisé (`clip-path: inset(0 0 100% 0)` → `inset(0)`, 600 ms ease-in-out, une seule fois) ; **refusé** sur la photo LCP (un clip retarderait le LCP) et sur la navigation clavier ; mouvement réduit = simple fondu de 250 ms, pas zéro.

**choreograph** : timeline du héros — titre en tête (0 ms, montée 14 px), chapeau 100 ms, statut + horaires 180 ms (même temps : une unité), boutons 230 ms (écarts décroissants, pas de cadence uniforme), surtitre en fondu seul, mur et photo immobiles. Vitrine : une entrée par section, délais 0 / 90 / 160 / 210 ms par ordre d'importance et non du DOM ; le cadre reste fixe, seule la photo se dévoile.

**review-animations** : **non exécutée**. L'outil Skill la refuse (`disable-model-invocation` : « reserved for explicit user invocation… do not replicate this skill's workflow by other means »). J'ai respecté ce verrou malgré la consigne de lire son SKILL.md : elle ne peut être lancée que par l'utilisateur (`/review-animations`).

**fix-layout-shift** (harnais Playwright dans le scratchpad : Slow 4G, cache coupé, CPU ×4 au mobile, 390 et 1440, observateur posé avant tout script, défilement complet puis menu mobile ouvert/fermé). Vidéos **impossibles** : le ffmpeg de Playwright attendu (révision 1013) est absent et `playwright install` est interdit ; mesures seulement.

| # | Gravité | Où | Ce qui bougeait | Cause | Correctif |
|---|---|---|---|---|---|
| 1 | Mis-tap | 1440, toutes pages | navigation : bouton Menu → liste en ligne (532 px) à ~1,5-1,9 s | mesure `is-wide` faite par le module JS après chargement | mesure dans un script en ligne juste après `</header>`, avant le premier rendu (`src/layouts/Base.astro`) |
| 2 | Jump | 390, maison / infos | titres et chapeau, jusqu'à 49 px | bascule de police (repli Georgia/Didot aux métriques différentes) | `@font-face` de repli « Bodoni repli » / « Instrument repli » sur Times New Roman / Liberation et Arial / Liberation avec `size-adjust` + `ascent/descent/line-gap-override` calculés par fontTools (`src/styles/global.css`) ; `font-size-adjust: from-font` retiré (double correction) |
| 3 | Jitter | carte | onglets du sommaire qui s'élargissent | onglet actif passé en graisse 600 | état actif = filet + couleur, sans changement de graisse (`src/pages/carte.astro`) |

CLS avant → après (390 / 1440) : accueil 0 / 0,0103 → 0 / 0,0005 ; carte 0,0001 / 0,0269 → 0 / 0,0007 ; maison 0,0455 / 0,0165 → 0,0043 / 0,0007 ; infos 0,0013 / 0,0206 → 0,0001 / 0,0005. Reste : ~3 % d'écart de largeur des capitales espacées entre Instrument Sans et son repli (boutons, nav) ; décalage de quelques pixels, non corrigé.

---

## Alertes
- `refero-design/spec.md` inexistant ; pas de MCP Refero → références = photos du lieu, pas de catalogue de styles.
- `review-animations` bloquée par l'outil (voir étape 4) ; vidéos avant / après de fix-layout-shift impossibles (ffmpeg 1013 absent).
- La CLI DESIGN.md `css-vars` n'exporte ni typographie ni mouvement (contourné par `build-tokens.sh`).
- Données : dates d'histoire contradictoires présentées source par source ; prix illisibles marqués « à confirmer » (chocolat viennois, mignardises, biétrumés, galette) ; parking / accès « à confirmer ». Les horaires de fêtes et la date limite « 22 décembre 18 h » sont datés : à retirer après les fêtes.
- Hors brief : la boutique en ligne est citée (lien existant) ; le paiement et le retrait viennent de la FAQ du site actuel.
- Fin : 2026-12-22 20:01:58 UTC.

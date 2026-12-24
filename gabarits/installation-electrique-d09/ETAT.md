# État de d09 « Rénovation par lots »

## Phase 1 (structure et contenu) : FAITE

- `DESIGN.md` écrit (concept, système, wireframes, généricité).
- Socle copié, polices Cabinet Grotesk 800/900 et General Sans 400/500 dans `public/fonts/` (`@font-face` posé par `Base.astro`, préchargées), tokens et `base.css` réécrits.
- Objets de l'établi : `public/photos/lot-{tableau,applique,rack,borne}.webp` (+ `-600`), détourage au polygone (rack en rectangle). Photos clientes avec variantes `-640`. `og.jpg` et `favicon.svg` refaits.
- Données : bloc d09 en fin de `src/data/site.ts` (`lots`, `autoconstruction`, `textesD09` en placeholder). Les 14 services et les 12 réalisations sont répartis et visibles.
- Composants : `Etabli`, `Objet`, `Postes`, `CaseLot`, `Tete`, `Conformite`, `Avis`, `Faq`, `Fiche`, `DevisForm`. Loader retiré.
- Pages (15 HTML) : accueil, `lots/{tableau,lumiere,reseau,energie}`, conformite, autoconstruction, realisations, tarifs, devis (`?lot=`, coches mémorisées), faq, certifications, zone, contact, 404.
- Build OK : `scripts/q.sh d09-build node scripts/build-site.mjs gabarits/installation-electrique-d09`. Contrôle statique : noindex et mention KYW partout, aucun lien ni image manquant. Aucune capture ni audit.

## Phase 2 (signature, direction artistique, mouvement) : FAITE (23/12/2026)

- Signature accueil, bureau ≥ 1024 px et motion : `[data-scene]` collé en `position: sticky` (pas de pin GSAP), les quatre `.lot` défilent par-dessus (`.sequence__lots`, fond transparent, `pointer-events` rendus à la colonne de texte seulement) ; ≈ 4,5 écrans. Le palier courant est recalculé à chaque défilement (`calculer()` dans `src/motion/setup.ts` : lot 01 à 84 % de la hauteur, suivants à 62 %), donc un saut (Origine, clic sur repère) ne rate aucun état. `data-etat` sur `[data-etabli]` : en lot, l'établi passe dans les 5 colonnes de gauche (objet actif `--h-objet: min(52svh, 32rem)`, trois autres tassés à 13svh et pâlis à 0,42). Transition : Flip des seuls objets (`scale: true`, aucune déformation), filets (fond `linear-gradient` 3 px, `backgroundSize` 0 → 100 %) et repères retracés à l'arrivée. L'en-tête de l'ouverture s'efface au scrub pendant l'entrée du lot 01.
- Repères : clic = saut au palier (ancres + Lenis `anchors: true`, vérifié : clic 03 → état 03).
- Moins de 1024 px : rail collant actif au défilement ; geste commun « soulever » (objet du lot qui monte de son filet au scrub) sur l'accueil mobile et tout `.lot__pose` hors scène. Pages intérieures : le lot de la page se soulève dans l'intro (après le rideau).
- Accordéons (postes, FAQ) : dépliage animé en CSS (`::details-content` + `interpolate-size`), sous `prefers-reduced-motion: no-preference`. Survol des objets : propriété `translate` (jamais `transform`, que GSAP possède). Rideau de page : pierre bordée du filet ocre. Slogans des lots en `data-split="lines"`. Conformité : `data-reveal` de la phase 1 conservés.
- Aucune boucle au repos (décision DESIGN.md maintenue). Reduced motion et sans JS : lots empilés, rien de caché (capture vérifiée).
- Corrigé au passage : bouton « Devis rénovation » de l'en-tête visible à ≤ 767 px (débordement de 52 px à 390) : `.header .header__devis { display: none; }`.
- Contrôles faits : build OK ; captures 1440 (états 0, 01, 02, 03, retour), 1024, 390, 360, devis 390, lot Lumière, reduced motion ; `scrollWidth - innerWidth` = 0 à 360, 390, 1024, 1440 ; 0 erreur console (accueil, navigation, page de lot). Comparaison à acron (planche) : composition et netteté des objets tiennent ; le titre est déjà au plafond de `--t-xl` (6rem).

## Phase 3 (QA) : FAITE (23/12/2026), voir RAPPORT.md, FICHE.md, apercu.png

Liste d'origine :

- Captures, audit, clavier, 360 et 390 px (menu `details`, rangée défilante, formulaire), contraste.
- Clavier dans la scène : Tab sur un repère de l'établi en état lot (objets tassés, liens toujours focusables) ; focus visible sur les liens des panneaux.
- Vérifier le CLS mobile lent : la mise en page de scène n'existe qu'en ≥ 1024 px sous `:where(html.js.motion)` (posé avant le premier rendu).
- Espaces insécables avant « : ? » et dans « » (textes des `.astro` et de `site.ts`).
- `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Révision 1 (23/12/2026) : FAITE, voir REVISION-1.md

- 10 corrections du JURY-1 faites (F1 devis mobile, F2 réalisations, détourage tableau/coffret, grand numéro de lot, légendes, délai devis ; F3 établi bas, survols, geste d'attente, promesse de lot). Build OK.
- Reste pour le jury 2 : LCP mobile (nouveau `lot-tableau-600.webp`), axe et clavier complets.

## Pièges

- Scène : ne pas remettre `transform` en CSS sur `.etabli .objet` (Flip et l'intro le pilotent) ; le filet de `.etabli__pose` est un fond, pas une bordure (il se retrace).
- La mi-course du Flip est propre parce que seuls les `img` volent ; faire voler les `li` (repères, filets) avec `scale` donnait des repères géants et des filets en travers du texte.

- `.wrap` + classe de grille : n'écrire que `margin-block`.
- `Objet` porte `--echelle` hérité du parent (`li`, `.lot`, `.choix__pose`).
- Le menu mobile (`details`) ne se referme pas seul après une navigation interne avec ClientRouter : à vérifier.
- Certifications : aucune au dossier, page « à confirmer » hors navigation principale. Garantie 5 ans / 2 ans : câblage structuré uniquement.
- `dist/gabarits/installation-electrique-d09/` non commité.
- En-tête ≤ 767 px : marque, téléphone, « Devis » compact, Menu tiennent à 360 avec ~20 px de marge ; ne rien y ajouter. Le libellé long du bouton est un `span` (« &nbsp;rénovation ») : élément flex, l'espace normal y serait avalé.

## Révision de collection (23/12/2026) : FAITE, voir REVISION-collection.md

- Lot 01 : `lot-tableau.webp` (+ `-600`) refait depuis `tableau-domotique.jpg`, coffret entier (682 × 1200 / 341 × 600) ; `site.ts`, `DESIGN.md` et `directions.json` (photo_ouverture d09) à jour. Originaux précédents dans `scratchpad/rev-d09c/orig/`.
- Mobile < 768 px : l'ouverture montre les quatre objets en rangée (grille 4 colonnes, `--h-objet: clamp(9rem, 44vw, 12rem)`, objets en `height: auto` + `max-height`), `sizes` = 24vw.
- Titres h1/h2 : `word-spacing: 0.1em` (h3 : normal). « Ajouter le lot NN » : survol en remplissage ocre.
- Pièges : ne pas remettre `width: max-content` / `overflow-x` sur `.etabli--ouverture` en mobile.

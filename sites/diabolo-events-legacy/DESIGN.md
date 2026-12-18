---
name: La Piste Mettet, variante legacy
colors: {paper: "oklch(98.5% 0.005 260)", ink: "oklch(16% 0.012 260)", accent: "oklch(52% 0.25 265)", accent-deep: "oklch(40% 0.2 266)", focus: "oklch(58% 0.22 28)"}
typography: {display: "Barlow Condensed 800, capitales", body: "Barlow 400 et 500"}
rounded: {all: 0}
---
# DESIGN.md · La Piste Mettet (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et wiring gardés, système et composition neufs.
- **Before** · `.hallmark/before.txt` : 93 FAIL, 47 REFLEX, 18 WARN sur le site d'origine (AUDIT.md).
- **Keeps** · routes `/` et `/entreprises/`, copie, carte et prix, formules, option Qualifs, liens `tel:`, `mailto:`, Instagram, lien d'inscription externe `https://lapiste-bistro.be/#inscription`.
- **Files** · `src/styles/{tokens,base,page}.css`, `src/components/*.astro`, `src/pages/{index,entreprises,404}.astro`, `src/data/site.ts`.
- **Shape** · Long Document (une page, sections dans l'ordre d'origine) avec têtes collantes en CSS pur (`position: sticky`, sans animation). Le tirage `Feature Stack` est refusé : la matière est un règlement et une carte, pas des captures de produit.
- **Theme** · Piste, dealt 1/3, seed `restaurant-event-raclette-race-dbe7·5e0c286f·2026-12-18·r0`, ground `snow`. Écartés : Squeeze (vert forêt, tuiles arrondies, gourmand mais sans la course) ; Overprint (journal gris, deux passes de couleur, bon pour un bar mais la pile de bandes trahit l'affiche de course).
- **Chrome** · nav : bandeau papier sur filet d'encre, logo à gauche, quatre liens et un bouton, barre qui se rétracte en phase 2 · footer : colonnes d'index sur encre (contact, adresse) puis KywFooter.
- **Hero** · Stage : titre en trois lignes colonnes 1 à 5, photo portrait colonnes 6 à 12, deux actions.
- **Signature** · le tableau de bord (lift board) du jour d'ouverture et la grille des trois formules, prix à la taille d'une figure.
- **Sections** · Bandeau · Hero · Tableau (4 chiffres réels) · Règlement + champ cobalt (le podium) · Formules (grille de départ) · Photo pleine largeur · Carte · Qualifs (champ cobalt) · Inscription · Grand Prix privé · FAQ · Horaires et lieu · Pied.
- **Material** · real : carte, prix, dates, formules, adresse, téléphone, e-mail, Instagram · pictures : 3 photos et logo du client · absent : avis, notes, équipe, plan, photos de salle ou de plats.
- **Comp** · 2 construits, c1 retenu (comp.md).
- **Sweep** · phase 3.

## Approche (conservée)
Macrostructure d'origine : Long Document (02). Empreinte : `Heading` condensée capitales | `Body` court | `Divider` filet d'encre 2px | `Button` plein cobalt et contour | `Image` carrée, portrait au hero | `Reveal` aucun. Posture : calme, une seule pile de scroll (têtes collantes, sans animation). Dérogations : pluie de reveals supprimée (craft.md § 5), `vh` remplacé par `dvh` (6a), formulaire de devis `data-endpoint=""` (70), deux photos sous le hero (un tiers). Test miroir : un voisin « restaurant de raclette en cobalt » n'aurait pas la grille de départ à trois formules en figures, ni la carte numérotée par virages ; échange fait sur le tirage : Feature Stack contre Long Document.

## Thème
Piste, ground neige (papier `oklch(98.5% 0.005 260)`, encre froide, cobalt `oklch(52% 0.25 265)`). Le rouge et le jaune d'origine disparaissent : changement voulu du redesign full ; le logo (gris foncé et rouge) est posé sur papier clair, jamais sur encre.

## Tokens (tokens.css)
```css
:root {
  color-scheme: light;
  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;
  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;
  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 5vw + 1rem, 5.25rem);
  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;
  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);
  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;
  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;
  --color-paper: oklch(98.5% 0.005 260); --color-paper-2: oklch(95.5% 0.008 260); --color-paper-3: oklch(91% 0.01 260);
  --color-ink: oklch(16% 0.012 260); --color-ink-2: oklch(30% 0.014 260); --color-muted: oklch(48% 0.016 260);
  --color-rule: oklch(88% 0.01 260);
  --color-accent: oklch(52% 0.25 265); --color-accent-deep: oklch(40% 0.2 266); --color-accent-ink: oklch(98.5% 0.004 260); --color-focus: oklch(58% 0.22 28);
  --color-field: var(--color-accent);
  --font-display: "Barlow Condensed", ui-sans-serif, sans-serif; --font-body: "Barlow", ui-sans-serif, sans-serif; --font-outlier: var(--font-display);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 2px;
  --shadow-card: none;
  --tracking-display: -0.005em; --display-weight: 800;
}
```

## Typographie
Barlow Condensed 800 capitales pour titres, chiffres et boutons ; Barlow 400 et 500 pour le corps (17 à 20 px) et les libellés en casse de phrase. Deux familles.

## Composants
- **Carte** : Rows, titre colonne gauche, prix à droite en chiffres tabulaires, filet 1px entre rangées, filet 2px d'encre au-dessus de chaque virage numéroté ; bloc « Arrêt au stand » en trois valeurs (réf. layout.md § 5, F6).
- **Formules** : trois colonnes sous filet d'encre, rang (P3, P2, pole position), prix à la taille d'une figure en cobalt, seuil en gris.
- **Horaires** : Schedule (`<dl>`), jours regroupés (lundi au mercredi fermé en `--color-muted`, jeudi au dimanche dès 18 h), dits une fois, en fin de page avec l'adresse, le téléphone et l'inscription. Jour courant : phase 2.
- **Pied** : colonnes d'index sur encre (logo sur pastille papier, contact, adresse, crédits photo `data-credits`), puis KywFooter.
- **Photo** : `figure` avec `data-slot` et `data-alt`, `width`/`height`, hero `fetchpriority="high"`, autres `loading="lazy"`, `object-position` posé.
- **Boutons** : paire cobalt plein et contour d'encre 2px, carrés, 52px (44px dans le bandeau).

## Sur-utilisation
- [x] 1. Tokens uniquement (F1) · preuve : page.css n'emploie que `var(--…)`.
- [x] 2. Stamp en première ligne, critique, waivers (F15) · preuve : page.css:1-8.
- [x] 3. `overflow-x: clip` html et body (F4) · preuve : base.css:2.
- [x] 4. Aucun tiret cadratin ni demi-cadratin (19) · preuve : sloplint rendu, pas de FAIL 19.
- [x] 5. Hero tient 1280×800 avec titre, une phrase, deux actions (F12) · preuve : sloplint rendu, pas de 44b.
- [x] 6. Noindex et mention KYW sur les trois pages · preuve : grep `dist/diabolo-events/legacy/*.html`.
- [ ] 7. 80 mots par écran (F13/58) · FAIL ouvert : 135 mots à y=8050 sur 1440 (FAQ et horaires), à réduire en phase 2 ; en attente.
- [ ] 8. Six à neuf sections (59) · `waive 59` : une page d'origine à 13 blocs (règlement, formules, carte, Qualifs, inscription, entreprises, FAQ, horaires).

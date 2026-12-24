# Design: Englebert

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : slider plein écran, menu caché, dossiers nommés. Keeps : routes, orange, photos, copie, posture Index + photo. Files : src/.
- Shape : multi-pages conservées (macrostructure Index : les matières ouvrent). Theme : brand (orange client #FB4F14 ; écartés du deal editorial : Vellum, Almanac, Specimen, aucun ne porte la marque).
- Chrome : nav en liens visibles + téléphone ; pied colophon block. Hero : Index sur photo, partagé. Signature : la carte orange embossée.
- Sections accueil : ouverture, cause (statement + trois entrées), matières (Rows), cabinet (bande ardoise), appel. Material : photos client. Comp : c1. Sweep : phase 3.

## Approche
Empreinte : Heading sans 700 | Body sans 400 | Divider filet 1 px et filet orange 3 px | Button aplat orange | Image photo client bord à bord | Reveal aucun (phase 2 : un seul).
Draw d7538e (Feature Stack, Stage, pilule flottante) : pris le colophon block ; refusés Stage et pilule (la posture d'origine est Index, 7 liens ne tiennent pas en pilule), Switcher midi/soir et barre de réservation (sans objet).
Dérogations : carrousel et menu plein écran retirés (18) ; « Mes causes » et « À la Une » retirés (déontologie § 2.2, 2.3) ; ajout d'une page Honoraires (conditions générales publiées). Test miroir : un voisin n'aurait pas la carte embossée ni l'ordre doctrine / opinions / actualité.

## System
- Genre: editorial
- Theme: brand
- Axes: light/grotesk-sans/chromatic-orange · posture: calme

## Tokens (source : src/styles/tokens.css)
```css
  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);
  --color-paper: oklch(98.6% 0.004 240); --color-paper-2: oklch(94.5% 0.01 235); --color-paper-3: oklch(36% 0.035 235);
  --color-ink: oklch(19% 0.012 250); --color-ink-2: oklch(32% 0.02 245); --color-muted: oklch(44% 0.025 240);
  --color-rule: oklch(84% 0.015 235);
  --color-accent: oklch(66% 0.21 38); --color-accent-ink: oklch(19% 0.012 250); --color-focus: oklch(52% 0.17 38);
  --color-accent-deep: oklch(50% 0.165 38);
  --font-display: "Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif; --font-body: "Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif; --font-outlier: var(--font-body);
```
Accent #FB4F14 en aplat (texte encre dessus) ; `--color-accent-deep` pour tout texte orange.

## Composants
- Matières : Rows (nom col. 1 à 5, phrase et sujets à droite), layout.md § 5.
- Avocat : fiche unique, portrait client 600 px jamais agrandi, liste de définitions.
- Horaires : aucun (non publiés). Formulaire : aucun (l'original n'en a pas).
- Pied : colophon block, puis KywFooter.

## Sur-utilisation
- [x] 1. Audit before · preuve : .hallmark/before.txt, AUDIT.md
- [x] 2. Deal et draw dans le journal partagé · preuve : .logs/legacy-deal.log, .logs/legacy-draw.log
- [x] 3. Scaffold brand et stamp · preuve : src/styles/page.css:1
- [x] 4. Deux comps capturées · preuve : .hallmark/comps/c1.png, c2.png
- [x] 2. Pas de transition: all ni de géométrie animée (10a) : transform et opacity seuls · preuve : src/styles/page.css:163
- [x] 6. :focus-visible partout, instantané (26a, 15) · preuve : src/styles/base.css (:focus-visible) ; src/styles/page.css:143
- [x] 7. Repli reduced motion, contenu visible sans script (27, 62) · preuve : src/styles/page.css:155 ; script Playwright : reveal absent et animation none en reduce, opacité 1 sans JS
- [x] 17. Hero en dvh, jamais vh (6a) · preuve : src/styles/page.css:44
- [x] 19. Un seul bandeau collant, scroll-padding-top 96 px (56) · preuve : src/styles/page.css:30
- [x] 22. Reveal posé par le script sous .js.reveal-on, un bloc par page (62) · preuve : src/layouts/Base.astro (script) ; src/styles/page.css:160
- [x] 29. Aucun formulaire, donc aucun faux envoi (70) ; 20, 21, 23, 24 sans objet (ni onglets, ni vidéo, ni champ, ni tooltip) · preuve : original sans formulaire
- [x] 30. Décoratif masqué (33) : traits en pseudo-élément, .titre--matiere en aria-hidden · preuve : src/components/Matiere.astro
- [x] 48. Un signal de survol par élément, sur le conteneur, sans rebond ni toast (11, 12, 16) · preuve : src/styles/page.css:145
- [x] 49. :active et :disabled, contrôles de 48 px (26b, 39b) · preuve : src/styles/page.css:28
- [x] 56. Un seul primaire rempli (F4) : le numéro de l’en-tête est en contour · preuve : src/styles/page.css:37
- [x] 58. Une recette de conteneur, pas de pilule, aucun pattern de scroll (F7, F8) · preuve : original sans chorégraphie au scroll
- [x] 63. ::selection, caret-color, scrollbar-color (F16) · preuve : src/styles/base.css
- [x] 72. Responsive : ruptures en rem (76, 60, 40, 22.5), hover par capacité, safe-area ; 320 à 1920 sans débordement · preuve : script Playwright 7 largeurs x 14 pages, aucune erreur console

## Phase 2
Signature : la carte se pose dans sa pince à l’ouverture (une fois, sans rebond) ; les trois traits du logo (long, court, long) marquent les trois matières (ouverture, rangs, titres de page) et s’allongent au survol.
Comp c1 (1440x900, auto-contrôle) : masse (texte et carte à parts égales) et entrée (le titre) reproduites ; écart principal : l’en-tête, la phrase et le contact ajoutent de la hauteur au texte, corps du h1 ramené à --text-display.
Nav : menu Popover sous 76rem (sept liens) ; sous 40rem « Appeler » + bandeau numéro et adresse (masqué à l’accueil, déjà dans l’ouverture).
Sloplint --render : 0 FAIL sur les routes passées ; waivers 59, 49b, 44c (les lignes « WAIVER 59 REJECTED » viennent de doublons du CSS) ; REFLEX 77 restant sur mentions, vie privée, crédit (pages de texte), à trancher en phase 3.

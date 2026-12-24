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

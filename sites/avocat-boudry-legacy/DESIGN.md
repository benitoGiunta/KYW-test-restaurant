# DESIGN.md · Jean BOUDRY Avocats (legacy)

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : `.hallmark/before.txt`, `AUDIT.md`. Keeps : routes, menu à cinq entrées, bandeau sombre, logo, copie factuelle. Files : `src/`, `public/photos/logo.png`.
- Shape : kept (multipage). Theme : Ink, dealt 3/3, seed law-firm-namur-lawyer-4a00·057277df·2026-12-23·r0.
  - Écarté Grid : aplats bleu et rouge d'affiche, trop démonstratifs pour un cabinet.
  - Écarté Almanac : magenta de graphique et chiffres en mono, sans donnée à montrer.
- Chrome : bandeau sombre (logo, téléphone) et barre de liens ; pied « mast ». Hero : Counter (titre, rendez-vous, registre). Signature : registre des matières sous filet d'encre.
- Sections : hero, manière de travailler, première consultation, tribunaux, rendez-vous, pied. Material : typographie et filets. Comp : 2, c1 (`comp.md`). Sweep : phase 3.

## Approche
Macrostructure Index-First (registre) sur site multipage. Empreinte : Heading Epilogue 700 | Body Epilogue 400 | Divider filet | Button encre 10 px | Image aucune | Reveal aucun (phase 2 : un au plus).
Draw 7f1391 (Marquee Hero, Counter, bannière, mast) : gardé Counter et mast ; échanges : pas de barre rétractable (menu d'origine conservé, 5 liens), pas de Switcher midi/soir ni de créneaux (sans objet, rien d'inventé), pas d'horaires (non publiés), prix hors du hero (déontologie § 2.7).
Dérogations : carrousel retiré (18) ; images de banque et clichés retirés (83) ; envoi `data-endpoint=""` (70) ; carte devenue lien.
Test miroir : un voisin aurait la même grille ; la différence tient au registre des quatre matières du cabinet et à l'étiquette « Toute la Belgique » liée au droit des étrangers.

## Thème et jetons (depuis tokens.css)
- `--color-error` : oklch(52% 0.19 27)
- `--color-success` : oklch(50% 0.12 150)
- `--color-paper` : oklch(99.5% 0.003 100)
- `--color-paper-2` : oklch(97% 0.004 100)
- `--color-paper-3` : oklch(94% 0.006 100)
- `--color-ink` : oklch(16% 0 0)
- `--color-ink-2` : oklch(28% 0 0)
- `--color-muted` : oklch(44% 0 0)
- `--color-rule` : oklch(89% 0.004 100)
- `--color-rule-2` : oklch(93.5% 0.003 100)
- `--color-accent` : oklch(50% 0.095 188)
- `--color-accent-ink` : oklch(99.5% 0.003 100)
- `--color-accent-soft` : oklch(93% 0.05 190)
- `--color-accent-soft-ink` : oklch(27% 0.045 190)
- `--color-focus` : oklch(50% 0.095 188)
- `--font-display` : "Epilogue", ui-sans-serif, system-ui, sans-serif
- `--font-body` : var(--font-display)
- `--font-outlier` : "IBM Plex Mono", ui-monospace, monospace
- Espacements : --space-3xs 2px à --space-4xl 144px. Rayons : contrôles 10 px, étiquettes pilule.

## Composants
- Matières : Rows (`Registre.astro`, layout.md § 5), jamais tuiles. Pages matière : titre à gauche, liste à droite.
- Avocat : initiales JB, liste définitionnelle (pas de portrait libre de droits).
- Pied : mast, adresse, téléphone, GSM, e-mail, barreau, BCE, Mentions, puis KywFooter.
- Tableaux d'honoraires : filets, montants alignés à droite, sur deux colonnes visibles au téléphone.

## Sur-utilisation
- [x] 1. Audit avant tout · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. Thème tiré au sort · preuve : src/styles/page.css:1
- [x] 3. Draw et scaffold · preuve : src/styles/tokens.css, stamp `draw: 7f1391`
- [x] 4. Deux comps · preuve : comp.md, .hallmark/comps/planche.png
- [x] 5. Lint statique sur src · preuve : sloplint src --genre editorial (1 FAIL restant : gate 34 sur Base.astro, faux positif, voir ETAT.md)

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full, one-page conservée (hero, Photos, Carte du moment, Suggestions, Accès) ; Before : `.hallmark/before.txt` (43 FAIL, 12 REFLEX, 10 WARN) ; Keeps : copie d'accueil, carte et prix, horaires, liens (réservation Zenchef, tel, mailto, itinéraire, Instagram, Facebook, bons cadeaux, mentions légales, accessibilité).
- Files : `src/styles/{tokens,base,page}.css`, `src/data/site.ts`, `src/layouts/Base.astro`, `src/components/{Nav,Photo}.astro`, `src/pages/{index,404}.astro`.
- Shape : Catalogue · Theme : Spore, dealt 2/3, seed `restaurant-namur-beef-steakhouse-193a·e02443b7·2026-12-13·r0` (écartés : Vellum, parchemin et gothique, étranger au cuivre et au bois ; Darkroom, noir et blanc, alors que les photos sont chaudes et en couleur) · Chrome : pilule flottante, un CTA rose · Hero : Stage (swap du Poster tiré : sources de 1400 px, interdit plein cadre à 1920) · Signature : le prix au kilo en figure rose sur puits grainé · Sections : énoncé, figure, carte en Rows, étagère à trois colonnes, salle 8+4, horaires, clôture · Material : photographies du client sous lampes, grain sur puits et bandes · Comp : non construit (phase 1) · Sweep : phase 3.
- Draw 25e362 : pris tel quel (Catalogue, pilule, lettre de fin). Refusés : « prochains créneaux en boutons » (aucune disponibilité en donnée) et Switcher midi/soir (service du soir seul).

# Approche
Macrostructure : one-page à sections empilées, empreinte `Heading|Body|Rule|Button|Image|Reveal` conservée (un reveal en phase 2). Posture calme et chaude, une chorégraphie au plus. Dérogations : widget flottant remplacé par pilule Réserver dans la nav ; bandeau cookies plein écran supprimé (aucun traceur dans la variante) ; sélecteur de 12 langues non repris (dropped, à mentionner au RAPPORT). Test miroir : un voisin partirait d'un hero plein cadre ; ici le texte porte le hero et le prix au kilo fait toute la section 3, ce qui change la combinaison.

# Thème
Spore (cellar) : papier brun-noir teinté 60, encre parchemin, un seul rose d'huître `oklch(77% 0.09 30)` pour accent, prix et bouton. Young Serif + Instrument Sans. Tokens lus dans `src/styles/tokens.css`.

# Composants
- **Carte** : Rows, nom en Young Serif colonne 1, prix rose à droite sans tabular-nums (prix à virgule), second nom en italique Instrument Sans, filets de 1 px (F6, F24), nom et prix visibles au téléphone (F25). Pas de tuile ni carte dans carte.
- **Suggestions** : trois colonnes de lignes minces sur bande `paper-2`, autre squelette que la carte.
- **Horaires** : `<dl>` Schedule, jours fermés en `--color-muted`, jour courant lifté d'un cran de surface (script en phase 2, classe `is-today`), dits une fois, à la fin avec adresse et réservation.
- **Pied** : lettre de fin sur bande grainée `paper-3` (titre, deux boutons, liens, crédit photo `data-credits`), puis KywFooter ; aucun « tous droits réservés ».
- **Photo** : `<figure data-slot data-alt>`, `srcset` 800/1400 WebP, `width`/`height`, hero `fetchpriority="high"`, autres `lazy`.

# Sur-utilisation
- [x] 1. Stamp en tête de `page.css` · preuve : `src/styles/page.css:1`
- [x] 2. Gate 19 aucun tiret · preuve : contrôle Python sur `dist/bos-taurus/legacy/index.html`, 0
- [x] 3. noindex et mention KYW · preuve : `Base.astro`, grep de `dist/bos-taurus/legacy/{index,404}.html`
- [x] 4. sloplint `src --genre atmospheric` · preuve : 0 FAIL, 1 WARN 23 (le chiffre du kilo est un prix, seul chiffre rose selon Spore)
- [x] 5. Données non inventées · preuve : `src/data/site.ts` (en-tête) ; note Google 4,7 / 160 omise (sources contradictoires 4,65 / 213)
- [ ] 6. Comp c1/c2 · raison : non construit, voir ETAT.md
- [ ] 7. Rendu navigateur, mobile 320/360/390 · raison : phase 2

# ANTISLOP : Escale en Vue ! awwwards (copie `-as`)

Skills : antislop 4.1.4 (cœur + ui, copywriting, human, layoutmobile), frontend-design (Anthropic, main du 22/12/2026), avoid-ai-writing-fr 1.0.0.
Mode antislop : `during`, choisi par la consigne de la session mère (R&D). Design Read et dials : `DESIGN.md`.

## Changements
1. Navigation et titres du pied : capitales espacées (`uppercase`, 0,04 à 0,12 em) → casse normale ; titres du pied en Anybody (frontend-design, R-06).
2. Mots isolés en couleur d'accent retirés (« vallée », « dimanche ») : frontend-design « accenting a single word ».
3. Barre verticale colorée à gauche de la mention de saison retirée (antislop « Colored Left Stripe »).
4. Interligne de l'accroche du hero 1,15 → 1,3 (seul signalement Impeccable).
5. Textes (avoid-ai-writing-fr) : « Le plat maison » → « Plat du jour maison » (même nom que sur la carte) ; « Huit trappistes alignées sur la photo de la maison » (décrivait la photo, pas l'offre) → « Orval, Chimay, Rochefort, Westmalle et d'autres, plus des bières de la région » (noms de la carte d'origine) ; titre de pied « Ailleurs » → « Pages et réseaux » ; colophon technique (polices, Astro, GSAP, Lenis) retiré du pied ; « posés à Dave » → « à Dave ».

## Delivery Gate (rapport complet)

### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret cadratin dans le texte rendu et dans `src/`.
- R-03 PASS : 390 px, `scrollWidth` = 390 ; cibles de 2,75 rem minimum.
- R-17 PASS : aucun chiffre ajouté ; « aucun prix publié » dit tel quel.
- R-18 PASS : aucun témoignage.
- R-23 PASS : aucun visuel créé (parasol CSS et photos d'origine).
- R-24 PASS : 3 entrées de nav + marque, toutes vers des pages existantes.
- R-25 PASS : Impeccable après : 0 `low-contrast` ; palette d'origine vérifiée (encre sur ciel > 12:1).
- R-26 PASS : liens et boutons `tel:`, `mailto:`, pages ; aucun contrôle mort.
- R-27 PASS (sans objet) : pas de vue de données ; saison terminée affichée.
- R-28 PASS : pas de FAQ.
- R-32 PASS : `:focus-visible` conservé sur nav, boutons et liens.
- R-33 PASS : retouches dans les sources.
- R-34 PASS (sans objet) : un thème.
- R-35 PASS : build OK ; Chromium : 4 pages, 10 liens internes à 200, 0 erreur console ; captures 1440 et 390.
- R-36 PASS, R-37 PASS (`DESIGN.md`), R-38 PASS (les noms de trappistes viennent de la carte d'origine).
- R-39 PASS : `prefers-reduced-motion` géré par le moteur d'origine ; aucune boucle infinie.
- R-40 PASS : photo du hero prioritaire, images dimensionnées. Performance non mesurée.

### Bloc 2 : Purpose-Gate
- R-01 PASS (aucun dégradé décoratif ; le soleil est un disque plein lié à l'heure). R-04 PASS (parasol = photo 01). R-06 PASS. R-07 PASS. R-08 PASS (aucune flèche). R-09 PASS. R-10 PASS (aucun flou). R-12 PASS (pas d'ombres). R-13 PASS. R-14 PASS (index à lignes, pas de cartes). R-19 PASS (une variable de mouvement, raison écrite). R-22 PASS.

### Bloc 3 : Liveliness
Dials déclarés et tenus (affiche, paire asymétrique, index, panorama plein cadre, section du soir) ; point focal = le titre sur l'horizon ; un accent rouge ; motif = la ligne d'horizon ; Design Read déclaré : PASS.

### Bloc 4 : Craftsmanship et Quality Locks
C-1 à C-5 PASS ; R-05, R-11 (rayon 0 partout, choix du concept), R-15, R-16, R-20, R-21, R-29, R-30, R-31 PASS.

**Gate : PASS.**

## Impeccable 4.13.20
Avant : 1 (quality, `tight-leading`). Après : 0.

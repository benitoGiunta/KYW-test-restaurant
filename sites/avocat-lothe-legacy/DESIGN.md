# DESIGN · Pierre Lothe, avocat (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et routes gardés, système et composition changés.
- **Before** · 92 FAIL, 89 REFLEX (AUDIT.md).
- **Keeps** · accueil, à propos, matières (6 pages), aide juridique, honoraires, contact ; mailto ; itinéraire.
- **Files** · src/{pages,layouts,components,data,styles}, public/photos.
- **Shape** · gardée (accueil avec matières, puis pages). Tirage 322635 « Narrative Workflow » refusé : la matière n'a pas de processus à raconter.
- **Theme** · Editorial, dealt 3/3, seed law-firm-namur-solo-e2ed·26ef0be0·2026-12-23·r0 ; accent vert remplacé par le bleu du logo. Écartés : Grid (rouge suisse, affiche), Almanac (magenta, registre de données). Choix fait sur les descriptions, images non ouvertes.
- **Chrome** · nav bandeau (6 liens, visibles au téléphone) · pied « letter close ».
- **Hero** · Index : titre et action en colonnes 1 à 5, matières en 6 à 12.
- **Signature** · l'index des matières en lignes réglées au premier écran.
- **Sections** · héros, présentation (portrait), vue de Namur, aide / honoraires / contact, clôture.
- **Material** · réel : textes, parcours, tarif publié, portrait, vue aérienne. Absent : téléphone (conflit), langues, accès.
- **Comp** · 2, c1 (comp.md).
- **Sweep** · phase 3.

## Approche
Multi-pages conservé, site calme, aucune animation de scroll. Dérogations : carrousel de tuiles remplacé par des lignes (18, 8), tuiles photo clichées et icônes retirées (3, 83), matières en liste. Test miroir : l'index éditorial en héros distingue d'un gabarit héros-image.

## Tokens (src/styles/tokens.css)
Papier oklch(97% .007 86), encre oklch(16% .012 280), accent oklch(34% .08 253), filets 1px et 4px, rayon 0, Bricolage Grotesque 800 et Source Serif 4, corps 17px.

## Composants
Matières : lignes (components/Index.astro). Parcours et mentions : dl à filets. Formulaire : mailto composé côté navigateur, mise en garde avant le bouton. Portrait à taille native (255px).

## Sur-utilisation
- [x] 1. Audit avant refonte · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. Deal et draw avec journal partagé · preuve : src/styles/page.css:1
- [x] 3. Scaffold du thème · preuve : src/styles/tokens.css, base.css
- [x] 4. Deux comps, une choisie · preuve : comp.md
- [x] 5. sloplint statique · preuve : phase 1, les FAIL 34 et 50 sur src/ sont revus sur dist/ ; rendu en phase 2

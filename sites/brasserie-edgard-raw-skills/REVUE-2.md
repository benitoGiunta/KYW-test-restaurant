# Revue raw-skills · Brasserie Edgard · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 11 F3)

Lecture en une ligne de l'idée du site : le bois sculpté de la salle sert de fil graphique autour d'une carte longue, exacte et lisible.

Base : `QA-revue2.md` et ses planches (build exit 0), plus des mesures ciblées : 5 pages à 360, 390, 768, 1024 et 1440 px (axe complet, console, débordement), héros à 8 tailles, filtres, ancres, sans JS, mouvement réduit, LCP/CLS sous CPU x4 et réseau lent. Preuves dans `.shots-brasserie-edgard-raw-skills-revue2/preuves/` (`pl.png`, `i1024z.png`, `anc390.png`, `ph.png`).

## Corrections annoncées par REVISION-1.md

| Finding | État | Preuve |
|---|---|---|
| F0-1 Al Giuseppe | vérifié | « Trois assiettes en photo » sans nom ni prix ; légende et alt « Escalope panée, aubergines grillées… » conformes à la photo 24 (`ph.png`) |
| F1-1 Burger | vérifié | « Burger et frites », alt « bacon, cheddar et tomate » conforme à la photo 26 |
| F1-2 bar et muret | vérifié | bar « en lattes de bois », muret « sculpté » (textes et alt de dist, photos 03 et 05) |
| F1-3 enseigne | vérifié | enseigne entière à 390, 768, 900, 1023, 1024, 1280, 1440 et 1920 ; effet de bord F3-1 |
| F1-4 nav mobile | vérifié | 4 liens sur une ligne, 20 à 340 px à 360 et 20 à 370 px à 390 |
| F1-5 axe bande | vérifié | axe : 0 violation sur 5 pages x 5 largeurs ; reste F3-3 |
| F2-1 filtre et index | vérifié | 3 filtres à 390 et 1440 : 0 lien d'index sans cible |
| F2-2 ancre mobile | vérifié | 7 rubriques ouvertes au clic ; index à 96 px sous l'en-tête de 96 px ; titre visible |
| F2-3 affirmations | vérifié | phrase sur les prix absente, « Six plats de la carte » |
| F2-4 moules | vérifié | lien `#ardoise` fonctionnel à 390 et 1440, « Suggestions et prix varient avec la saison » |

## Scores /10

- Design : 7,5. Identité tirée du lieu et enseigne désormais lisible, mais le titre d'Infos mord sur la photo à 1024 px (`i1024z.png`).
- Usabilité : 8. Nav mobile, filtre et ancres réparés, 0 lien interne mort (236 références).
- Créativité : 7. Volets en passe-plat, cernes et 404 « perdue dans le bois », inchangés.
- Contenu : 8. 81 lignes (71 plats et 10 suggestions) : 0 nom, prix ou description en écart avec `donnees.json` ; alt conformes aux photos.
- Technique : 9. 0 erreur console, 0 violation axe, CLS 0, LCP mobile 0,94 à 1,02 s (2 passes x 4 pages).

## Findings

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur

**F2-1 · Le titre de la page Infos chevauche la photo à 1024 px.** `styles/global.css:264` (`.ouverture .titre-page { font-size: 5rem }`), `infos.astro:13`. À 1024 × 768 le h1 mesure 589 px dans une colonne de 518 px ; l'encre finit à 630 px et la photo commence à 600 px : « DE WATERLOO, » passe sur la terrasse (`i1024z.png`). Plus de recouvrement dès 1100 px. Non signalé en passe 1. Correction : corps fluide (`clamp(3rem, 6.5vw, 5rem)`) ou `min-width: 0` avec colonne de texte élargie ; vérifier à 1024 et 1060.

### F3 finition

- F3-1 · Héros à 1024 px : « CHAUSSÉE DE WATERLOO 473 · SAINT- / SERVAIS », la commune est coupée (effet de bord de F1-3, `pl.png`). Insécable sur « Saint-Servais » (U+2011 ou `white-space: nowrap`).
- F3-2 · Adresse directe `/carte/#desserts` à 390 px : la rubrique reste fermée (le script de `Base.astro` ne traite que les clics de l'index).
- F3-3 · `.planche__liste` garde `tabindex="0"` au bureau, où elle ne défile pas (1325 px sur 1325) : arrêt clavier inutile.
- F3-4 · `404.html` : `canonical` et `og:url` pointent vers `/raw-skills/404/`, qui n'existe pas dans `dist/`.
- F3-5 · Héros de 900 × 800 et 1023 × 768 : le premier écran ne montre que la photo, titre sous la ligne de flottaison (le bouton « Réserver » de l'en-tête reste visible).
- F3-6 à F3-11 · Restes de la passe 1, non traités comme annoncé : numéros 01/02/03 sur les espaces ; casse « plat + dessert », « entrée, plat, dessert » ; liens de pied de page hauts de 16 px ; plan stylisé sans repère ; volets rejoués à chaque retour ; formules « Les petites choses de la salle », « on retrouve vite son chemin ».

Non retenus : la violation de contraste du QA porte sur la 404 racine servie par `serve.mjs` (`404.html` du site : 0) ; `scrollWidth` du h1 d'accueil supérieur de 3 à 4 px à sa boîte, sans effet visible ; `robots.txt` hors périmètre sous `base`.

## Contrôles passés

Build exit 0 ; 0 erreur console et 0 réponse 4xx ; 0 débordement horizontal de page ; un `h1` par page ; `noindex`, mention et logo KYW sur les 5 pages ; JSON-LD avec adresse et horaires 10:00-22:30 ; mouvement réduit : aucun texte caché ; contour de focus présent sur les 14 premiers arrêts.

## Ce qui est bien

1. La carte complète et exacte, avec filtre et index désormais cohérents.
2. Le héros bureau : panneau et façade côte à côte, enseigne entière.
3. La page Infos sur mobile : téléphone en grand et avertissement sur les réservations par e-mail.

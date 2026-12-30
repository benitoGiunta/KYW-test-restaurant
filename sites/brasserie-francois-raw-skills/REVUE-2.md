# Revue raw-skills · Brasserie François · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 2 F2, 9 F3)
Lecture en une ligne : la brasserie « noir et or » bâtie sur son logo (anneaux d'or, ruban NAMUR, sous-main de la carte) ; le ruban retrouve ses encoches.

Scores /10 :
- design 7 : ruban restauré, page étage rééquilibrée, vrai plan des abords ; la photo de salle dépasse sa source.
- usabilité 8 : « boeuf » et « bœuf » donnent 5 plats, vins légendés, 4 liens entiers à 360 px ; débordement des infos à 320 px.
- créativité 6 : trois motifs propres au restaurant, répétés sans second moment fort.
- contenu 8 : brunch sur l'accueil, bloc Pratique conforme au dossier ; une faute dans la meta de la carte.
- technique 8 : 0 erreur console, 0 violation axe sur les 5 pages à 1440 et 390 (vraie 404.html comprise), 22 liens internes et ancres OK, CLS 0 et LCP mobile 1,15 s (QA).

Preuves : planches de `QA-revue2.md` ; Playwright ciblé sur les 5 pages à 320, 360, 390 et 1440 px (largeurs 700 à 1920 pour le débordement), recherche à 390 et 1440.
La violation de contraste « 404 » du QA vient de la réponse brute de `serve.mjs` : non retenue (axe propre sur `404.html`).

## Corrections annoncées (REVISION-1.md)

| id | état | preuve de la passe 2 |
|---|---|---|
| R1 | tenu | « boeuf », « bœuf », « BOEUF » : 5 plats |
| R2 | tenu | les 8 vins légendés (verre ou coupe, bouteille, 75 cl), conformes à `donnees.json` |
| R3 | tenu | rubans en polygone à 6 points, encoches visibles |
| R4 | tenu | liste de navigation : scrollWidth = clientWidth à 390 (350) et 360 (320) ; dernier lien à 302 px |
| R5 | tenu | bloc brunch sur l'accueil (horaire, saison, prix, lien étage) |
| R6 | tenu | PMR, terrasse et cabanons, WiFi, paiements |
| R7 | tenu, avec régression | « plats / vins / boissons » ; aucun « lignes » ; voir N2 |
| R8 | tenu de 360 à 1920, avec régression | « Saint-Aubain, 3 » entier ; voir N1 |
| R9 | tenu | « XIXᵉ » avec e minuscule |
| R10 | tenu | tracé des abords, cathédrale, repère BF, attribution OpenStreetMap |
| R11 | tenu | « ouvre tous les jours dès 10 h, avec une cuisine midi et soir » |
| R12 | tenu | ruban « Namur », h1 « La carte », légende retirée |
| R13 | tenu | 80 € et 55 € en principal, tarifs 2026 datés en note |
| R14 | tenu, avec réserve | h1 sur 2 lignes à 1440, grande photo, deux colonnes ; voir N3 |

## Findings

### F2 mineur
- **N1 · Débordement horizontal des infos à 320 px** (régression de R8) · `src/styles/global.css` (`.insecable`, `.ouverture--infos .titre-page`). Mesure : `scrollWidth` 335 pour 320, h1 jusqu'à 335 px ; les 4 autres pages restent à 320. Correction : `@media (max-width: 359px) { .ouverture--infos .titre-page { font-size: 2.5rem; } }`, puis revérifier.
- **N2 · Faute dans la meta description de la carte** (régression de R7) · `src/pages/carte.astro:20`. Extrait du `dist/` : « coin du boucher, boissons , avec les prix. ». Correction : « coin du boucher et boissons, avec les prix. ».

### F3 finition
- **N3** · `etage.astro` : la photo de salle est affichée sur 1040 px pour une source de 900 × 360 (floue en écran dense) et centrée alors que le texte est aligné à gauche (bord à 200 px contre 100 px à 1440). Correction : `.etage__photo { max-width: 900px; margin-inline: 0; }`.
- **N4** · accueil, bloc brunch : sous le titre, la ligne commence en minuscule (« de 11 h à 15 h… »). Écrire « De 11 h à 15 h… ».
- **N5** · infos, paiements : « Mister Cash » (repris des logos du site actuel) est l'ancien nom de Bancontact. Écrire « Bancontact ».
- **R15** (passe 1, non traité) : le lien `tel:` « Réceptions et réunions » ressemble à une étiquette.
- **R16** (non traité) : « banquettes de cuir, tables vernies » ne figure pas au dossier.
- **R17** (non traité) : « monument classé » (étage) est plus affirmatif que la source ; écrire « une salle classée ».
- **R18** (non traité) : en-tête mobile collant de 101 px, plus l'index de la carte.
- **R19** (non traité) : 404, bouton et lien séparés de 5 px à 1440, de 1 px à la verticale à 320.
- **R20** (en partie) : « Brunch de 11 h à 15 h » reste sans « de septembre à juin » dans le tableau des horaires.

## Ce qui est bien (à ne pas casser)
1. Carte et filtre : légendes des vins, état annoncé, ligatures gérées.
2. Héros de l'accueil et ruban à encoches : identité reconnaissable au premier écran.
3. Socle : 0 erreur, 0 violation axe, 0 lien mort, noindex, mention et pied KYW sur les 5 pages.

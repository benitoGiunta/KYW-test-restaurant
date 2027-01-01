# Revue raw-skills · L'Atelier de Bossimé · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 9 F3)

Les trois corrections de REVISION-2 tiennent, à toutes les largeurs testées et sur les 5 pages.

Lecture en une ligne de l'idée du site : les trois accents du logo comptent les « moments » du repas, et leur pente découpe les photos et les sections d'une ferme gastronomique en aubergine, lin et brique.

## Scores /10
- Design : 8. Titre net et hors de la photo, en-tête lisible sur une ou deux rangées (`home/planche.png`, captures d'en-tête 320 à 640 px).
- Usabilité : 8. Aucun chevauchement de 320 à 1440 px ; sous 400 px l'en-tête collant prend 101 px (18 % d'un écran de 320 × 568).
- Créativité : 7. Le compteur d'accents reste propre au lieu ; même constat qu'en passe 2.
- Contenu : 8. Texte inchangé depuis la passe 2 (la révision ne touche que l'en-tête et le CSS) ; trois formulations F3 restent.
- Technique : 9. 0 erreur console, 0 requête en échec, 6 liens internes en 200, 0 débordement, CLS 0, LCP mobile 1,2 s au plus (QA) ; une violation axe « moderate ».

## Vérification des corrections de REVISION-2

Mesures sur les 5 pages (`404.html` du site comprise) à 320, 340, 359, 360, 375, 390, 399, 400, 480, 640, 641, 768, 900, 1024 et 1440 px ; axe complet à 320, 390 et 1440 px.

| id | état | preuve |
|---|---|---|
| F1-A en-tête mobile superposé | tenu | boîtes logo, liens et bouton comparées deux à deux : 0 chevauchement ; écart minimal sur une rangée 10 px (400 à 640 px) |
| F2-A débordement à 320 px | tenu | `scrollWidth` = largeur partout ; h1 d'accueil à droite à 294 px sur 320 ; tableau des horaires à 300 px sur 320, colonne Soir entière |
| F2-B logo mobile 64 × 21 px | tenu | lien 112 × 44 sous 400 px, 96 × 44 de 400 à 640 px ; logo court sans sous-lignes ; logo complet dès 641 px |
| Hauteur annoncée | exacte | 101 px sous 400 px, 57 px de 400 à 640 px, 65 px au-delà |

Aucune cible d'en-tête sous 24 px, aucun mot coupé dans les titres et le tableau. Un `h1` par page, `noindex`, mention et logo KYW présents partout.

## Findings

Aucun F0, F1 ni F2.

### F3 (finitions)
- **F3-9 (nouveau)** · `src/styles/global.css:23` : `scroll-padding-top: 88px` reste inférieur à l'en-tête de 101 px sous 400 px. À 320 px, en remontant au clavier (Maj + Tab), « Accueil » du pied (13 px sur 45) et la ligne « Menu 3 Moments » (13 px sur 97) passent en partie sous l'en-tête. Correction : `@media (max-width: 399px) { html { scroll-padding-top: 112px; } }`.
- **F3-1** · axe « moderate » `landmark-no-duplicate-contentinfo` sur les 5 pages (relevé de nouveau).
- **F3-2** · « Emploi de qualité et talents » (`src/data.js:62`) : jargon recopié.
- **F3-3** · « Il a grandi avec elle » (`src/pages/la-ferme/index.astro:21`) : remplissage.
- **F3-4** · Citation d'accueil alignée à droite sur mobile (reprise de la passe 2).
- **F3-5** · Images OG en serif de repli (reprise de la passe 1, non revérifiée).
- **F3-6** · Le grand « E » n'a pas l'accent du « é » du logo (reprise de la passe 2).
- **F3-7** · Photos de la carte agrandies à 390 px en DPR 3, limite des sources (reprise de la passe 2, non remesurée).
- **F3-8** · « 120 en dînatoire debout » (`src/pages/infos/index.astro:60`). Proposition : « 120 debout en formule dînatoire ».

## Ce qui est bien (à ne pas casser)
1. L'en-tête mobile : logo court lisible, bouton Réserver toujours visible, navigation sans menu à ouvrir.
2. La page « Venir » : tableau midi et soir qui tient à 320 px, téléphone en grand, « Bon à savoir ».
3. La 404 du site : le grand « E » accentué, le titre « égarée dans les champs » et les deux sorties.

## Hypothèses et limites
- `DESIGN.md` non lu. QA-revue3 et ses planches réutilisées (captures postérieures au build) ; LCP, CLS, survols et mouvement réduit repris de QA, non remesurés.
- La « 404 » de QA-revue3 (violation de contraste, cible de 128 × 20 px) est la 404 racine servie à une adresse inexistante, pas le `404.html` du site : non retenue.
- La confrontation complète du texte à `donnees.json` date des passes 1 et 2 ; non refaite.

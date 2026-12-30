# Revue raw-skills · Parfums d'Asie · passe 3

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 6 F3)

Lecture en une ligne de l'idée du site : une carte qu'on commande au numéro, sous les lanternes rouges de la salle, chaque bloc pendu à un cordon.

## Scores /10

- Design : 8. Le premier écran bureau montre lanternes, vases, banquettes et tables, titre à côté (captures 900, 1280, 1440, 1920).
- Usabilité : 8. Les 10 ancres de la carte ouvrent leur volet à 1440 et 390 ; « boeuf » et « oeuf » 16 plats, « 62a » 1 plat.
- Créativité : 7. Médaillon numéroté et cordon tenus, propres à ce restaurant.
- Contenu : 8. Le paragraphe d'accueil s'adresse au client ; restent quelques phrases de remplissage (R6).
- Technique : 9. Axe 0 violation, 0 erreur console, 0 débordement sur 5 pages x 5 largeurs ; CLS carte sous 0,005.

Base des preuves : `QA-revue3.md` et ses planches, build relancé (5 pages, `dist/` inchangé), mesures Playwright (axe, débordement, console, `noindex`, mention, liens, ancres, recherche, CLS avec polices retardées de 0, 800 et 3000 ms).

## Vérification des corrections de REVISION-2

| id | état | preuve |
|----|------|--------|
| R1 | confirmé | cadre carré à droite au-delà de 860 px ; lanternes, vases, banquettes et tables visibles ; la zone floutée est au bord gauche du cadre, peu visible ; 0 débordement |
| R2 | confirmé | « cite le canard » absent du `dist/` ; nouveau texte présent sur l'accueil |
| R3 | confirmé | Switzer 400 et 600 préchargés, `font-display: optional` ; CLS carte sous 0,005 (1440 et 390) ; accueil 390 : 0,023 au plus ; salle 1440 : 0,012 |

Non retenu depuis le QA : le contraste signalé sur la « 404 » vient de la 404 brute de `serve.mjs` ; `404.html` du site : 0 violation axe aux 5 largeurs.

## Findings (F3, non bloquants)

- **R4** (reste) Pied de page : « le mardi le soir seulement », sans « sauf jour férié » (`Pied.astro`, toutes les pages) ; la page Infos le précise.
- **R5** (reste) Carte à 390 px : photo de tête sur les deux tiers de la largeur ; « 5 plats » coupé sur deux lignes (planche carte, `m-01`, `m-03`).
- **R6** (reste) « Deux autres vues, côté comptoir et côté mur. » (salle) et « Trouver la lanterne » (infos).
- **R7** (reste) « Lunch à emporter 8,00 € par personne » (accueil et carte) : « par personne » à retirer.
- **R8** (reste) Accueil bureau : le bouton « Réserver » masqué de l'en-tête garde sa place, la navigation flotte loin du bord droit.
- **R9** (nouveau, effet de R1) Accueil à 900x700 : « Réserver une table » passe sur deux lignes dans la colonne étroite (`.scene__actions`, `global.css`). Correction : masquer le numéro dans le bouton sous 1000 px, ou élargir la colonne du titre.

## Ce qui est bien (à ne pas casser)

1. La carte : numéro, nom et prix lisibles, ancres de familles et recherche fiables.
2. L'ouverture : lanternes et tables visibles sur bureau et mobile, actions dans le premier écran aux largeurs mesurées (mobile compris).
3. Base technique : liens internes en 200, `noindex`, mention et logo KYW, JSON-LD présent.

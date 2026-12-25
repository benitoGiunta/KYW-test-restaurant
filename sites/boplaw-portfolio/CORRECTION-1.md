Anti-slop : avant 4/1 → après 4/1 (Impeccable 4.13.20) ; aucune modification, les 4 signalements sont le `gray-on-color` gardé par ANTISLOP.md.

# CORRECTION-1 · boplaw portfolio (24/12/2026)

Aucun problème avéré, aucune modification du code ni du `dist/`. Aucune correction visuelle, donc pas de capture après correction.

| id | catégorie | décision corrige/refuse/impossible | changement | preuve |
|---|---|---|---|---|
| — | — | — | aucun | `data/review/boplaw/portfolio.json` |

## Contrôles
- Secret professionnel : 10 fichiers de `photos/` et `og.jpg`. Les 6 grandes images et `og.jpg` ont été lues à pleine taille ; les 4 vignettes de 192 px reprennent les portraits. La pile de dossiers de `bureau.webp` et le reflet derrière O. Lambert, agrandis 3 à 4 fois, ne montrent aucun nom ni écriture lisible.
- Honoraires : 50, 65, 90 et 110-150 € n'apparaissent que sur la page Honoraires, avec leurs conditions publiées (sans ouverture de dossier, selon l'intervenant, encodage à la minute, états de frais, provisions, critères).
- Contrôle métier : aucune ALERTE. Scan brouillon : 1 faux positif (« administrateur provisoire »).
- Contrôle des bords : faux positifs. Les liens sont ceux du menu fermé (menu ouvert à 320 et 390 px : liens dans l'écran, 55 px de haut) ; le `span.sr` est réservé aux lecteurs d'écran.
- Téléphone et adresse au premier écran (320, 390, 1000 px), pas de débordement, aucun texte sous 17 px sur 8 pages, formulaire sans envoi sans JavaScript (bouton `disabled`), aucun stockage navigateur.

## a_verifier (valeurs gardées, présentes dans la source)
- Tarifs : TVA (HTVA ou TVAC), frais de bureau et date du barème non publiés ; « heure » déduit du contexte.
- Barreau : « Namur » sur le site du cabinet, « Namur-Dinant » à l'annuaire.
- Dassonville et le droit pénal, aide juridique de Me Étienne : source annuaire.
- Cabinet à prévenir : son site actuel montre des noms de clients sur des dossiers (non repris ici).

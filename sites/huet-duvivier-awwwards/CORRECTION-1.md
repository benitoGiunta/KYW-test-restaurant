# Correction 1 : huet-duvivier awwwards (25/12/2026, avocat v3)

Anti-slop : avant 9/4 → après 9/4 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| HD-AW-01 | deontologie (bloquant) | corrige | Responsabilité médicale retirée de la fiche de Me Huet ; phrase de la page Matières scindée par avocate (`data/site.ts`, `pages/cabinet.astro`, `pages/matieres.astro`) | `.shots-a4-apres-huet-duvivier-awwwards/` (planche regardée, puis supprimée) ; listes relues dans dist : 5 matières pour Me Duvivier, 4 pour Me Huet |

## Contrôles
- Build réussi ; scan brouillon 0 ; lien du code et aide juridique en 200.
- ALERTE « préférentiel » : faux positif, la fiche annuaire de Me Duvivier emploie « Matière préférentielle » pour les deux libellés affichés.
- Grep § 9 « expert » : « expertises » (libellé de la matière du cabinet), faux positif.
- Palais de justice (rendez-vous) : photo du site du cabinet, conseillée par `photos/index.json`, légendée comme lieu ; gardée.

## À vérifier
- Responsabilité médicale pour Me Huet (méta description de l'ancien site seule) ; `donnees.json` la liste encore.
- « Collaboratrice » (site) alors que l'annuaire et la BCE montrent un cabinet à son nom.
- Barreau : « Namur » (site, 1998) et « Namur-Dinant » (annuaire).

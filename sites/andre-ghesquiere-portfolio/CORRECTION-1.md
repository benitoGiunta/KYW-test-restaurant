Anti-slop : avant 13/3 → après 13/3 (Impeccable 4.13.20)

# Correction 1 · andre-ghesquiere · portfolio (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | fonctionnel | corrige | `src/styles/base.css` : le h1 `.sr-only` (invisible, faux positif du contrôle) est placé à 1,5 rem du bord ; aucun changement visible | `controle-bords.mjs` : 0 violation sur 5 pages à 1440 et 390 |
| P2 | langue | corrige | `src/data/site.ts` : apostrophes typographiques (« d’avocats », « d’assurer », « l’écoute ») | `.shots-a4-apres-andre-ghesquiere-portfolio/planche.png` (accueil, mentions, bureau et téléphone ; supprimée après lecture) |

## À vérifier (valeurs gardées)
- Adresse : 343 boîte 4 (BCE, annuaire) contre 317 (site du cabinet).
- Agrément de médiation : matière familiale seule reprise (annuaire) ; le site ajoute civile et commerciale.
- GSM de Me Ghesquiere : 0475 (site) contre 0495 (BCE).
- TVA BE 0817.612.901 affichée pour Julie André seule (numéro publié au pied du site du cabinet).

## Contrôles
Build OK ; scan brouillon 0 ; contrôle métier sans ALERTE ; aucun texte sous 17 px ni débordement de 320 à 1440 px.

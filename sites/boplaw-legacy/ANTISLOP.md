# ANTISLOP · boplaw-legacy · 24/12/2026

## Mesures Impeccable 4.13.20 (`dist/boplaw/legacy/`)

| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 0 | 0 | 0 | 0 |
| Après | 0 | 0 | 0 | 0 |

## Changements (texte seulement, passe manuelle)
- Accueil : « Découvrir le cabinet » devient « Lire la présentation du cabinet » (CTA vague).
- Cookies : « Une question ? Écrivez à » devient « Pour toute question, écrivez à » (question rhétorique).
- Honoraires, protection juridique : la chute à deux-points « : vérifiez le vôtre » devient deux phrases.
- Le cabinet : la phrase annonçait les collaboratrices et stagiaires puis listait les associés ; elle annonce désormais les associés (mêmes faits, `donnees.json`).

UI, faux contenu, qualité : rien à changer. Aucun fait ajouté ni retiré.

## Boucles et mouvement
`ticker`, `repeat: -1`, `wrap(`, `setInterval`, `requestAnimationFrame`, `infinite`, flèches : aucune occurrence dans `src/`. Une entrée CSS unique (photo des associés) et le menu, coupés en mouvement réduit.

## Contrôles
Contrôle métier sans ALERTE (3 montants, tous dans le bloc « Les tarifs »). Accueil, honoraires et cabinet capturés à 1440 et 390 : aucun débordement, aucune erreur de script.

## Gardé
- Mot « Boplaw Avocats » en grand au pied (mast du gabarit, DESIGN.md).
- Définitions générales des matières et listes de trois éléments : texte repris du site du cabinet (R-37).
- `og.jpg` inchangé : le texte du premier écran n'a pas changé.

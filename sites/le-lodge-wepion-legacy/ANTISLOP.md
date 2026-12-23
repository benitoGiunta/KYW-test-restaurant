# Anti-slop : le-lodge-wepion legacy (23/12/2026)

Impeccable 4.13.20 (total / slop / distincts) : avant 11 / 3 / 4, après 6 / 3 / 2.

## Changements
- Texte (3) : tea-room sans chute à deux-points ; 404 « Aucune page n’existe à cette adresse. » ; page cookies plus directe.
- UI : ombre dure 10 px retirée de la plaque du héros et de l'encart Erpent (bordure et filet or gardés) ; jeton `--shadow-card` supprimé
  (le DESIGN.md le cite encore dans « Tokens »).
- Qualité : survol de « Réserver une table » dans le menu mobile (texte clair sur fond clair, 1,3:1) passé en encre.
- Qualité : bouton compact de la barre porté de 40 à 44 px de haut.
- Faux contenu : aucun trouvé.

## Gardés
- `cream-palette` (3) : palette protégée (thème Solstice, DESIGN.md).
- `cramped-padding` sur `.bar` (3) : faux positif, contenu centré dans 72 px de haut (vu en capture).

## Faits
- Aucun corrigé ; prix du tableau des produits comparés à `src/data/carte.json`.

## Vérification
- Build OK ; captures 1440 et 390 (accueil, cookies) : site inchangé d'aspect, débordement 0.

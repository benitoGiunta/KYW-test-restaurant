# Anti-slop : yayami, awwwards (23/12/2026)

## Mesures (impeccable 4.13.20, dist/yayami/awwwards/)
- Avant : 1 signalement, 1 slop, 1 distinct (`bounce-easing`). Après : 0, 0, 0.

## Changements
- Texte (7) : accroche (triade), phrase « par paires » (chute à deux-points), note Nigiri, intro Commander,
  deux phrases de La maison (« mais aussi », deux-points), texte de la 404.
- UI : intertitres du pied en casse de phrase (sans capitales espacées) ; rebond du disque au survol de l'index
  remplacé par un ease-out ; rotation et respiration du jumeau au repos arrêtées après 5 s (plus de boucle infinie).
- Faux contenu : aucun trouvé.
- DA (palette, polices, mise en page, concept) inchangée.

## Gardés
- Ressort du sceau à l'intro (`ease.spring`) : recette de la signature déclarée dans DESIGN.md, jouée une fois.
- « Deux pièces. » avec point rouge, sceau 4,50 €, jumeau pointillé, volets rouges : signatures.
- Penchement du jumeau vers le pointeur : réponse à une action, pas une boucle.

## À noter
- DESIGN.md (phase 2, « Repos ») décrit encore une rotation continue : un contrôle `idleMotion` fait après 5 s
  sur la page immobile la trouvera fixe.
- Faits : aucun corrigé (horaires, seuil, remise, codes postaux, prix nigiri cohérents avec les données).
- Captures 1440 et 390 (accueil, carte) : pas de débordement, pas d'erreur JS.

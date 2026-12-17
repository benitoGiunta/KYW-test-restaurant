# RAPPORT : zorba-jambes / portfolio (phase 3, QA, 17/12/2026)
Gabarit : guinguette. Build final : OK (7 pages, `dist/zorba-jambes/portfolio/`).

## QA
- Corrigé : contraste `.formule__prix` (carte) 4,44:1 : fond éclairci (corail 88 % + blanc), encre #1f1a17. Vérifié par shoot ciblé de la carte : axe 0 violation.
- 404 : le défaut axe (pied de page 4,36:1, cible 128x20, survol) venait de la réponse brute de `serve.mjs`, pas de la page. Le vrai `404.html` : axe 0 violation.
- Faux positifs non corrigés : `skipLinkFirst: false` (1er arrêt = « Aller au contenu »), WARN robots/sitemap, WARN phrases répétées (horaires/marquee).
- Non tranchés : contrastes « à vérifier » d'axe (accueil 22, carte 12), survol à couleur seule sur 1 cible de la carte. Pas de capture complète refaite (rôle de l'agent captures).
- Autres mesures de la passe captures : 0 erreur console, pas de débordement, CLS < 0,02, LCP mobile accueil 2,85 s (image), focus visible partout.

## Placeholders
Avis d'exemple (3 cartes, `placeholder: true`), terrasse (à confirmer), horaires et règles de table (à confirmer). Aucun plat, prix, récompense ou citation inventé.

## Points ouverts
Doublons visuels possibles parmi les 12 tirages (9 sources) ; bulle `.cri` sous le bord haut en 1440 si l'objet est à moins de 140 px du haut ; `gabarits/UTILISATION.md` (ligne guinguette | zorba-jambes) à ajouter par la session mère.

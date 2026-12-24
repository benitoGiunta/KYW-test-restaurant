# Anti-slop · Wallaw portfolio (24/12/2026)

## Mesures Impeccable 4.13.20
| | total | slop | qualité | défauts distincts |
|---|---|---|---|---|
| avant | 21 | 17 | 4 | 4 |
| après | 21 | 17 | 4 | 4 |

Tous les signalements sont gardés (ci-dessous) ; la passe porte sur ce que le détecteur ne voit pas.

## Texte (12 retouches)
- Présentation : « s'inscrit au cœur de la capitale wallonne », « et privilégiée », « sans cesse : … importance capitale » réécrits.
- Charte : retour aux temps du cabinet (« sera empreinte », « privilégiera », « informera » ; `site-actuel/textes/charte.txt`).
- Page Cabinet : chute à deux-points remplacée ; méta-descriptions Cabinet, Avocats et Contact sans « : ».
- Honoraires : la phrase sur le pourcentage a un verbe, condition « En complément d'honoraires de base » gardée.
- En-tête : « Appeler » devient « Joindre » (le bouton mène aux coordonnées, il n'appelle pas).

## UI, faux contenu, qualité
- Aucun eyebrow, numéro décoratif, flèche, dégradé de texte, lueur ni faux contenu trouvé.
- Aucune boucle (`repeat: -1`, `wrap`, `setInterval` absents) ; `gsap.ticker` ne sert qu'à Lenis et au chargeur, qui s'arrête.
  0 animation en cours au repos (accueil, Cabinet, Honoraires, Matières ; 1440, 390, 320).
- Contrôle métier après build : 0 ALERTE. 0 débordement et 0 erreur JS sur les vues contrôlées.

## Signalements gardés
- `overused-font` (Instrument Serif) et `cream-palette` (sable) : polices et palette protégées (DESIGN.md).
- `cramped-padding` sur les listes de Matières : faux positif, `padding-top` calculé à 16 px au navigateur.
- Verbes en capitales et trame sur les portraits : signature et traitement du gabarit.
- Phrases « Nous écoutons… » et « Nous cherchons, ensemble… » : voix du cabinet.
- Interligne vide des titres « Les / avocats » (F3-1 de la revue) : mise en page, hors de cette passe.

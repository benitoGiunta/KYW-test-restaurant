# Révision 2 · avocat-boudry awwwards (revue 2)

2 corrigés (1 F1, 1 F2), 0 refusé, 0 impossible. Aucun F0 dans la revue. F3 hors périmètre de la révision ciblée.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-aide-grille | corrigé | les deux paragraphes dans un `div` (`honoraires.astro`), écart `.registre p + p` (`site.css`) | mêmes x et largeur pour les deux paragraphes à 1920, 1440, 1024, 768, 721, 390, 320 ; captures 1440 et 390 |
| F2-liens-mentions | corrigé | classe `lien` (soulignée) sur les cinq liens ; les deux liens de « Règles professionnelles » sur deux lignes, second libellé « Site du barreau de Namur » (`mentions.astro`) | 5 liens `underline`, une seule boîte chacun, 46 à 49 px de haut, 0 débordement aux 7 mêmes largeurs ; captures 1440 et 390 |

Build : `pnpm build:site sites/avocat-boudry-awwwards` (exit 0, 7 pages).

## Reste avant envoi (F3-3, inchangé)
Les maximums cumulés du barème publié par le cabinet ne s'additionnent pas (voir REVISION-1.md) : à confirmer avec lui.

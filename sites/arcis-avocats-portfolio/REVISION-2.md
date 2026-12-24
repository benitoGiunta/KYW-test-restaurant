# Révision 2 · Arcis Avocats · portfolio

5 findings traités (F1-a, F2-a à F2-d), 5 corrigés, 0 refusé, 0 impossible. F3 hors périmètre.

| id | décision | changement (fichier) | preuve (dist/, port 4935) |
|---|---|---|---|
| F1-a | corrigé | Sous 900 px : `scroll-padding-top` ; marge des ancres remise à 0 (pas de double décalage) ; marge négative sur les éléments de l'en-tête pour que leur focus ne fasse pas défiler (`base.css`) ; `recalerAncre` retranche le padding (`scroll.ts`) | Maj+Tab à 390 sur 7 pages : 0 lien sous l'en-tête ; ancre à 8 px sous l'en-tête (390), 28 px (1440) ; focus en-tête : déplacement 0 |
| F2-a | corrigé | Retour/avant : pas de remise en haut, position reposée après recomposition des pavés (`astro.ts`, `index.ts`, `scroll.ts`) | 2000 px avant, 2000 après, à 1440 et 390 |
| F2-b | corrigé | Point de rupture du nom plein porté de 1099 à 1199 px (`base.css`) | 1100, 1150, 1199, 1200 : une rangée, 0 débordement |
| F2-c | corrigé | Sans matière dans la mosaïque, « Publications » prend toute sa rangée (`base.css`, `index.astro`) | capture 1440 en mouvement réduit : aucun vide |
| F2-d | corrigé | Pied KYW à 17 px, surcharge locale (`base.css`) | 8 pages à 320, 390, 1440 : 0 élément sous 17 px, 0 débordement |

Build réussi ; contrôle métier : 0 ALERTE ; 0 erreur console. Texte du premier écran inchangé : image OG conservée.

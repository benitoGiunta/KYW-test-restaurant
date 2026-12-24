# Anti-slop : Parfums d'Asie, portfolio (23/12/2026)

Impeccable 4.13.20 sur dist/ : avant 26 (14 slop, 13 distincts) ; après 4 (0 slop, 3 distincts).

## Changements
- Texte : surtitres retirés au-dessus des titres, titres et liens en clair, « lus en un coup d'œil » et « entre amis » retirés, 404 et page de réservation réécrites.
- UI : barre d'état fixe (plus de bandeau en boucle), libellés en casse de phrase, texte à 13 px minimum (hors pied KYW), flèches retirées.
- Défauts : image vide de l'aperçu (sans photo de plat) retirée de la carte ; prix des menus qui se chevauchaient sur l'accueil ;
  champ de recherche à l'invite raccourcie ; `min-width: 0` dans la grille de réservation.

## Faits corrigés
- « midi ou le soir, tous les jours » et « Midi (pas le mardi) » : mardi midi fermé sauf jour férié (donnees.json, horaires).
- Carte : prix annoncés par le site de la maison pour les plats à emporter (donnees.json, site_actuel_analyse.points_faibles).

## Gardés
- 4 `cramped-padding` sur les sections pleine largeur `.clair`, `.section`, `.salle` : faux positifs (marges portées par `.wrap`, vu en capture).
- DA : palette, polices, titres en capitales, mots géants, onglets, numéros de plats, loader (compteur).
- Pied KYW (`.kyw-footer__note` sous 13 px) : packages/, hors périmètre.

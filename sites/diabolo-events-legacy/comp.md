# Comp du premier écran · La Piste Mettet

Fichiers : `.hallmark/comps/c1.html` (capture `c1.png`), `c2.html` (`c2.png`), avec `tokens.css` et `base.css`. Axe qui varie : poids gauche ou droite (texte 7/12 et photo 5/12, contre photo 5/12 à gauche).
Choix : **c1**, texte à gauche et photo à droite. Raison : c'est la lecture du site d'origine (titre d'abord, photo ensuite), le titre en trois lignes gagne la place qu'il réclame, et la photo portrait de la table reste collée au bord droit de la grille.
Pas de clé d'image (`TOGETHER_API_KEY` absent) : stamp `comp: 2 built, no key · c1 chosen`.

## Inventaire des médiums
| Région | Médium | Source |
| --- | --- | --- |
| Hero, photo | raster | `photos/01-raclette-table-vertical.webp` (client) |
| Pleine largeur | raster | `photos/03-table-trinquer-vue-dessus.webp` (client) |
| Page entreprises, hero | raster | `photos/02-raclette-table-charcuteries.webp` (client) |
| Logo | raster | `photos/logo.png` (client, gris foncé et rouge : posé sur fond clair) |
| Tableau de bord, formules, carte, horaires | code | données `site.ts` |
| Podium, Qualifs | code (aplat de champ cobalt) | copie du client |
Aucune région sans soutien : pas de photo d'équipe, de salle ni de plat seul (non fournies), donc pas de slot vide. Les trois questions de reproduction viennent en phase 2.

## Reproduction (phase 2, capture 1280x800 côte à côte : `.hallmark/shots/c2-hero.png`)
- **Masse** : comp c1 = titre en trois lignes à gauche, photo en carré gris de 37 % de la largeur à droite. Construit : même titre, mais la photo réelle tient environ 52 % de la largeur et 73 % de la hauteur de l'écran ; la masse est plus équilibrée et ne flotte plus.
- **Intervalle** : comp c1 = photo plus étroite, détachée du texte par un grand vide. Construit : photo élargie sur les colonnes 6 à 12, vide réduit, photo alignée sur la grille (colonne 12).
- **Entrée** : comp c1 = barre cobalt pleine en haut, sans bouton. Construit : bandeau d'encre fin (état du jour, téléphone) puis barre papier avec quatre liens et un bouton plein cobalt ; le cobalt est gardé pour l'action, pas pour l'aplat de barre (thème : cobalt sur primaire, champ, figures).
- **Plus grand écart** : la barre cobalt de la comp. Choix : barre papier (nav lisible, logo gris et rouge non posé sur cobalt, un seul aplat cobalt par écran).
- stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`

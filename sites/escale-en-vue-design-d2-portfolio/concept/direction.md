# Direction D2 — L'Escale en Vue (Refero, références embarquées)

Le MCP Refero n'est pas branché dans cette session : recherche menée avec les références
embarquées de la skill (`anti-ai-slop`, `typography`, `color`, `motion`, `craft-details`) et
avec la matière visuelle réelle du lieu (dossier `photos/`), selon la même méthode
(brief → références → verrou → registre de décisions).

## Brief
Concevoir le site vitrine (4 pages) d'une guinguette-terrasse saisonnière sur les hauteurs
de Dave (Namur), pour des Namurois et promeneurs qui cherchent où prendre l'apéro face à la vallée.
But : savoir quand c'est ouvert, ce qu'on y sert, comment venir, réserver le plat par téléphone.
Ton : simple, dessiné à la main, au grand air. Risque : site « resto de campagne » générique
(crème + serif + terracotta). À retenir : **l'affiche dessinée au trait vert, l'arche, la vue**.
Contraintes : aucune carte chiffrée publiée, saison 2026 terminée, réservation par téléphone.

## Références étudiées
1. **L'affiche du lieu** (photo `05-terrasse-mur-pierre.jpg`) — feuille blanche, dessin au trait
   vert dans une arche (arbre, famille, maison), petites capitales manuscrites. *Source primaire.*
2. **Le logo** (`12-logo.png`) — même dessin, trait vert unique, sans aplat.
3. **Tables d'orientation des belvédères** (émail, panorama gradué en degrés, noms de lieux
   posés sur la ligne d'horizon) — référence culturelle pour « en vue » : graduations, demi-cercle,
   légendes minuscules alignées sur un arc.
4. **Signalétique de sentier routée dans le bois** (d'où la police National Park, dessinée
   d'après les panneaux des parcs nationaux) — lettre lisible au grand air, un peu brute.
5. Craft Refero : `anti-ai-slop` (#2 cartes, #4 calm editorial), `typography` (échelle Major Third
   pour éditorial/marketing), `motion` (survol signé, rien de décoratif en boucle).

## Verrou de référence
- **Primaire** : l'affiche (1) — fond blanc papier, encre verte au trait, arche comme fenêtre.
- **Préserver** : (a) fond blanc franc, pas crème ; (b) un seul trait vert fin pour tout le dessin
  (filets, arches, graduations), jamais d'aplat vert en fond ; (c) les photos cadrées en arche ;
  (d) petites capitales pour les légendes ; (e) beaucoup d'air, mais une grille stricte.
- **Emprunter seulement** : à (3) les graduations en degrés et les légendes posées sur un arc
  (héros + séparateurs) ; à (4) la police de titrage.
- **Rôles** : rouge parasol = action (appeler, réserver) uniquement ; bleu ciel = jamais en aplat,
  seulement dans les photos et un filet d'état « fermé/ouvert » ; jaune transat = surlignage de
  la journée en cours dans les horaires, rien d'autre.
- **Médias** : vraies photos, traitement fixé (voir DESIGN.md) ; aucune illustration inventée hors
  du logo et des primitives au trait (arcs, graduations).
- **Rejeter** : crème + serif italique + terracotta ; cartes à ombre ; héros plein écran sombre
  avec texte blanc ; grille « features » à 3 icônes ; dégradés.
- **Tokens** : fond papier blanc, encre forêt, trait vert du logo, rouge parasol (10 %),
  rayon 0 sauf l'arche (rayon plein en haut), filets 1,5 px.

## Registre de décisions
| Décision | Source | Rôle préservé | Pourquoi |
|---|---|---|---|
| Fond blanc papier | Affiche (1) | surface | La feuille de l'affiche est blanche ; évite le crème générique |
| Photos en arche | Affiche (1) | média | L'arche de l'affiche est la fenêtre sur la vue |
| Graduations / arc | Table d'orientation (3) | décor de structure | Traduit « en vue » sans illustration inventée |
| National Park (titres) | Signalétique (4) | titrage | Lettre de panneau de promenade, lisible dehors |
| Arsenal SC (légendes) | Lettrage de l'affiche (1) | légendes, sur-titres | Petites capitales comme « TERRASSE ET PETITE RESTAURATION » |
| Rouge parasol = action | Photo 01 | CTA | Seul accent chaud, 10 % |
| Jaune transat = « aujourd'hui » | Photo 07 | état | Surligneur, usage unique |
| Pas de cartes | anti-ai-slop #2 | — | Listes à filets pour la carte et les horaires |
| Carte sans prix | donnees.json | contenu | Aucun prix publié : « Prix affichés sur place » |

# Révision 1 · Phở Bo (raw-skills)

F0 : aucun. F1 (3) et F2 (8) : tous corrigés. F3 non traités (hors périmètre).

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 | corrigé | place réservée sous le pied : `body.a-note` reçoit la hauteur réelle de la note (ResizeObserver) ; codes sur une rangée défilante en mobile (`carte.astro`) | 38 codes cochés, bas de page à 390, 1024, 1440 : 0 élément KYW couvert ; à 390, note 249 px = padding 249 px |
| F1-2 | corrigé | mention « Aide-mémoire : rien n'est envoyé d'ici », bouton « Ouvrir la boutique », sélection gardée en `sessionStorage`, libellés des boutons (`carte.astro`) | carte → La boîte → carte : 38 codes toujours cochés, note visible |
| F1-3 | corrigé | codes présentés comme numéros de carte (`carte`, `index`, `la-boite`) | grep dist : 0 « sur la boîte », « bon de commande », « on note » |
| F2-1 | corrigé | h1 borné par la hauteur, couvercle mobile borné ; barre collante masquée seulement si un bouton est visible à 99 % (`index`, `Base`) | bas du bouton : 667/768, 641/720, 749/900 ; 390x667 et 320x568 : barre visible |
| F2-2 | corrigé | accords et virgules (`site.ts`) ; « oignons immergés » conservé (source, non vérifiable) | grep dist : 0 occurrence des formes fautives |
| F2-3 | corrigé | « Phobo spécial » partout (nom de la carte du client, plutôt que « Phở spécial ») ; « Loc-lac de bœuf, riz et crudités » ; Bobun N1 aligné sur l'accueil | grep dist : 0 ancien libellé |
| F2-4 | corrigé | lettre « E » pour Extras (`carte.astro`) | index lu : E |
| F2-5 | corrigé | « Pas de livraison » retiré du corps de l'accueil ; titre de la section rouge « Deux cuisines : vietnamienne et thaïe » (`index.astro`) | hors pied : au plus 1 mention par page |
| F2-6 | corrigé | `align-items: start` sur `.rubriques` | Maison 286 px, sa voisine Rolls 833 px : plus d'étirement |
| F2-7 | corrigé | marges transparentes des 11 PNG de couvercle rognées (`sharp.trim()`) | capture La boîte : les plats remplissent le couvercle |
| F2-8 | corrigé | légende visible « Plan schématique » (`infos.astro`) | capture infos |

Build : `pnpm build:site` OK. 0 erreur JS pendant les mesures. Pas de QA complète (revue suivante).

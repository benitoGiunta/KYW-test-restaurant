# Révision 1 · L'Atelier Terroirs · raw-skills (traite REVUE-1.md, F0 à F2)

| finding | décision | changement | preuve |
|---|---|---|---|
| F0-1 | corrigé | h1 « La mascotte est un moulin à poivre », chapeau sans « chaque table » ni « en bois » (`atelier.astro`) | grep `dist/` : 0 occurrence |
| F1-1 | corrigé | tête, bague et image du fût mesurées en `cqi` sur le fût, bague au-dessus de l'image (`global.css`) | image à -1/-2 px de la bague, 4 pages × 8 largeurs (360 à 1920) |
| F1-2 | corrigé | aplats et chevauchement supprimés, h1 dimensionné sur sa colonne | texte à gauche de la photo de 768+ : écart 45 à 118 px de 900 à 1920 |
| F1-3 | corrigé | plan fictif retiré, photo du bar dans un fût ; adresse et lien Maps gardés (`infos.astro`) | grep, capture |
| F1-4 | corrigé | section « Salles » : 3 salles, capacités, tarifs HTVA, PMR, e-mail, téléphone (`atelier.astro`, `site.ts`, source : capture de la page salles) | capture 390 et 1440 |
| F2-1 | corrigé | « Envie de passer à table ? » | grep |
| F2-2 | corrigé | menu périmé : formules et prix sans liste datée ; à emporter périmé : fourchette de prix | grep « Exemple : » 0 |
| F2-3 | corrigé | trois formules réécrites (carte, accueil, atelier) | grep |
| F2-4 | corrigé | quatre domaines nommés ; lien carte-cadeau réel (`/shop/carte-cadeau-23`, relevé dans `infos.json`) | grep ; URL non appelée |
| F2-5 | corrigé | accueil en une colonne sous 56 rem | mesure et capture à 768 |
| F2-6 | corrigé | sous 48 rem, en-tête non collant sur la carte, sommaire collant à 0 | à 390, après défilement : en-tête hors écran, sommaire à y = 0 |

Contrôles : build OK ; 390 et 1440, 4 pages : 0 image cassée, 0 erreur, 0 violation axe sérieuse ; débordement horizontal 0 aux 8 largeurs.

F3 non traités (hors périmètre).

Hypothèses et questions client :
- Salle Poivre : la page du site donne aussi 300 € la journée (le dossier ne donne que la demi-journée) ; capacités et tarifs à confirmer.
- En-tête de carte non collant sur mobile : le bouton « Réserver » n'y suit plus le défilement.
- Vérification du dossier du 01/01/2027 : les suggestions du site actuel ne comptent plus que porcelet et baba, déjà conforme à la page.

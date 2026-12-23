# Gabarit « La fourche » (avocats d14)

![Aperçu](apercu.png)

**Pitch.** « Comment divorcer ? » : une route verte se divise en deux voies ; le visiteur en choisit une et le nom de la
voie vole jusqu'au titre de son détail. Les autres dossiers se lisent comme des chemins (créance, bail).

## Pour qui

- Segments : cabinets généralistes ou familiaux dont une question client a des réponses alternatives (divorce,
  créance, bail) et qui publient déjà des réponses écrites.
- Gamme : milieu de gamme, ton calme et pédagogique. Moins adapté à un cabinet d'affaires ou sans FAQ.
- Parcours : question, voie, étapes, puis rendez-vous (prérempli par `?matiere=&voie=`) ou « Exposer ma situation ».

## Pages et sections

| Page | Contenu |
| --- | --- |
| Accueil | Fourche (deux voies), détail par voie, autres fils (onglets, liste déroulante en mobile), avocats, 9 matières, travail du cabinet, honoraires et zone |
| Matières (9) | Liste des matières, fourche, chemin, cas ou route selon la matière, questions et réponses, avocat |
| Mémos, Avocats, Honoraires, Rendez-vous, Contact (`#exposer`), Mentions, 404 | |

## Composants

`Fourche` (SVG en desktop, bandes à 390 px ; sans JS les deux chemins sont visibles), `Chemin` (nœuds allumés au
défilement), `Cas`, `Route` (en-tête à jalons), `Portrait`, `Header`, `Footer` (KYW).

## Limites

- La fourche demande exactement deux voies avec des noms courts ; les formes sont écrites par matière (`fils`).
- Aucun envoi serveur : les formulaires sont des maquettes à brancher.
- Pas de sous-menu de matières dans l'en-tête ; sur les fiches à 390 px, la liste des matières défile horizontalement.

## Données exigées

Matières avec résumé et FAQ, fils (forme et nœuds) dans `src/data/site.ts`, avocats (nom, portrait, matières),
horaires (format « 08h30 à 17h30 »), téléphone, e-mail, adresse, honoraires, mémos.

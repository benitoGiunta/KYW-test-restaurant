# Fiche : d02 · Questions franches

## Pour qui
- Segments : extension, clé sur porte, rénovation énergétique, rénovation globale.
- Gamme : G3.
- Parcours : principal V2 ; secondaires V1 et V3 (devis et téléphone en un clic depuis chaque page).
- Convient à une entreprise dont les clients hésitent avant d'appeler (prix, délais, permis, suivi) et qui accepte d'y répondre.

## Signature
Six questions posées à la place du visiteur. Sur desktop, une colonne fixe garde le début de la question, la fin roule
quand la réponse atteint le milieu de l'écran, et le fond suit la lumière d'une journée de chantier. Sous 900 px,
chaque question s'affiche au-dessus de sa réponse.

## Pages et sections
- `/` : question courante et index, six réponses, deux bandes de réalisation, services, « On en parle ? ».
- `/questions/` : réponses détaillées par thème, TVA comprise.
- `/services/` : familles de travaux, équipe, zone, engagements.
- `/realisations/` : une fiche par chantier (ancre par fiche).
- `/devis/` : formulaire de démonstration (prépare un e-mail), coordonnées, questions rapides.
- 404.

## Composants
`Header`, `Footer` (suivi de KywFooter), `Photo` (duotone teinté par l'heure), `motion/refrain.ts` (roulement),
tokens d'heure (`.h-aube`, `.h-midi`, `.h-mousse`, `.h-soir`). Tout le contenu est dans `src/data/site.ts`.

## Limites
- La signature tient avec six questions courtes : une fin de question longue est à vérifier à 1280x720 et 900 px.
- La grille de l'accueil compte les lignes (`span 9` dans `base.css`) : ajouter un bloc impose de l'ajuster.
- Aucun mouvement au repos (décision du cahier).
- Formulaire sans serveur.

## Données exigées
- Six questions et réponses, chacune avec ce qui dépend de la visite (aucun prix ni durée inventés).
- Services par famille, zone, coordonnées, horaires, numéro de TVA.
- Au moins deux réalisations avec photos (idéalement 1600 px de large, sans cadre blanc).

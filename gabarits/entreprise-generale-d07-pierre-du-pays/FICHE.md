# Gabarit d07 : Pierre du pays

## Pour qui
- Entreprise générale résidentielle qui travaille des matériaux visibles (brique, pierre, bois) et dispose de gros plans de finition.
- Ambiance sobre et artisanale ; construction neuve, rénovation, extension.
- Parcours principal : rendez-vous sur place (en un clic depuis chaque page), appel en secondaire.

## Pages et sections
- Accueil : façade plein écran, bande de trois matières, réalisation mise en avant, visite.
- Réalisations (liste et 7 fiches), Savoir-faire (triptyque et 3 sections), Entreprise, Rendez-vous, 404.

## Composants
Bande de matières (dans `pages/index.astro`), Plein, Photo (variante 960 px), Visite, Exemple, Header, Footer.
Signature : le choix d'une matière fait fondre la façade (0,9 s) ; `/rendez-vous/?detail=brique|pierre-bleue|bois` présélectionne.

## Données exigées
- `src/data/site.ts` : entreprise (nom, adresse, téléphone, e-mail, horaires, TVA), réalisations avec photos, `matieres` (3 : phrase, détail, façade, réalisation liée, travaux), `matieresVues`, `textes`, `dimensions`.
- Par matière : une façade large (960 et 1600 px, `public/photos/plein/`) et un détail 4:5 (`public/photos/detail/`).
- Toute photo de `public/photos/` plus large que 960 px a une variante `<nom>-960.webp`.

## Limites
- Sans trois matières photographiées de près, le concept ne tient pas.
- Pas de mouvement au repos (choix). Formulaire sans serveur : il prépare un e-mail.

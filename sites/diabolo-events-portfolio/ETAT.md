# ETAT diabolo-events-portfolio, phase 1 sur 3 (construction-1)

## Fait
- Gabarit affiche copié, contenu entièrement remplacé (`src/data/site.ts`) depuis donnees.json / dossier.md.
- DESIGN.md (matrice, décisions). Pages : accueil, carte, la-piste, reservation, entreprises, 404. Build OK (`dist/diabolo-events/portfolio/`).
- Obligations : noindex, KywFooter + mention, lang fr, URLs via BASE_URL (gabarit conservé).
- Photos : 3 photos du dossier en WebP 1800 px + logo.png (non utilisé encore), OG depuis photo 03, favicon damier.
- Plat.astro redessiné (pile de raclette) ; driver `ouvert` adapté (fin de service inconnue, saison).

## Reste (phases 2 et 3)
- QA navigateur : shoot, audit, clics réels d'en-tête, bas de page 1440, mobile (galerie épinglée à 3 cartes : vérifier largeur de piste), débordements des titres (« LA GRILLE DE DÉPART », « TROIS FAÇONS DE COURIR », « FORMULES ÉCURIE » en mobile).
- Animations : vérifier `data-empile` avec les nouvelles couches, galerie, loader (nom en 2 mots).
- Logo `public/photos/logo.png` à intégrer (header ou colophon) ou à supprimer ; l'en-tête est textuel.
- Photos libres complémentaires (3 seulement) via photos.mjs, marquées `placeholder: true` + crédit colophon.
- RAPPORT.md (placeholders, audit) ; mise à jour de gabarits/UTILISATION.md (non touchée : gabarits/ protégé).
- Ajouter une mention « plan illustratif » visible sous le plan de l'accueil.

## Décisions / hypothèses
- Nom public La Piste Mettet ; lieu Mettet (hors Namur), signalé par la recherche.
- Horaires : « dès 18 h » du jeudi au dimanche, sans heure de fin (inconnue) ; fermeture `''`.
- Formats entreprises (3) illustratifs (`formatsPlaceholder: true`) ; capacité 30 à 75 réelle.
- Aucun avis, équipe ni chef (2020, non confirmé), géo `null`. Fournisseurs : nom, lieu et produit du dossier.
- Formulaire d'inscription = démonstration sans backend, ouvre lapiste-bistro.be/#inscription.
- Route `/reservation/` conservée pour l'inscription (libellé « La grille de départ »).
- Placeholders : formats entreprises, plan schématique.

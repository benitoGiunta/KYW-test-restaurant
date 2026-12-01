# ETAT : six-boulettes-portfolio (phase 1 sur 3, construction-1)

## Fait
- Gabarit **affiche** choisi (matrice et décision dans DESIGN.md), copié sans `dist/` ni `node_modules/`, `name` du package renommé.
- `src/data/site.ts` entièrement réécrit depuis `data/restaurants/six-boulettes/` (carte complète, horaires lun-ven 11:45-14:00 / 17:45-20:00, coordonnées, 7 bols, sous vide, groupes, livraison, paiements). Pas de `geo`, pas de réservation en ligne, pas d'avis, pas d'équipe.
- 40 photos converties (WebP, 1600 px max) dans `public/photos/`, `og.jpg` et `favicon.svg` refaits.
- 6 pages construites en statique : `/` (hero, définition, « Ça s'empile », bento des 7 bols, horaires, comment ça marche, galerie, visite), `/carte/`, `/histoire/` (« Les frères »), `/commander/`, `/a-la-maison/`, `404`.
- `Plat.astro` redessiné (bol en 5 couches), `Bento` (étiquette « inclus »), Header/Footer/Base adaptés.
- Build OK : `scripts/q.sh sb-build node scripts/build-site.mjs sites/six-boulettes-portfolio` (6 pages, `dist/six-boulettes/portfolio/` 3,8 Mo). Contrôle texte : noindex, mention maquette, KywFooter et `lang="fr"` présents sur les 6 pages, aucun tiret cadratin.

## Reste (phases 2 et 3)
- Aucune QA navigateur faite : shoot, audit, mesures de débordement (1440/1280/1024/390, scrollWidth 320/360/390), contraste, clics réels dans l'en-tête, capture du pied de page.
- Vérifier la scène « Ça s'empile » avec le nouveau `Plat` (lisibilité des 5 couches, ordre d'apparition) et le hero (« 6 » + « Boulettes » en `data-split="chars"`).
- Pastille « Ouvert / Ouvre à » (`motion/drivers.ts`) lit l'heure locale du navigateur, pas Europe/Brussels : à corriger et tester avec `page.clock` ; le tour de 7 jours gère déjà samedi et dimanche fermés.
- Photos carrées : cadrage du hero et de la galerie inclinée (ratio du gabarit 4:5) à contrôler ; vérifier que les `srcset` ne dépassent pas la source (non utilisés ici : `<img>` simples, poids à auditer en LCP).
- Animations avancées éventuelles, RAPPORT.md (placeholders, audit), commit des `dist/` et `pnpm index`.

## Décisions et hypothèses
- Palette du gabarit gardée (rouge sauce tomate, jaune, vert, crème) ; le noir et or du site actuel est écarté.
- Définition du mot « boulette » : texte illustratif (`placeholder: true`, mention affichée).
- Compositions des 7 bols lues sur les photos (le site n'a pas de texte de carte) ; chapeau de carte le signale. Sauce « liégeoise » décrite « sauce brune » d'après la photo Manneken : à confirmer.
- Visuels 03, 39, 40 (portrait, retrait, comptoir mobile) flaggés `placeholder`, légendés « visuel illustratif ».
- Notes Uber Eats 4,9 / Bottin 5,0 / Facebook 100 % non publiées (plateformes tierces non vérifiées) : section avis retirée.
- Téléphone : `+32 496 49 07 89` (donnees.json et dossier ; restaurants.json porte `+32496490789`, un écart à signaler à la revue).
- `gabarits/UTILISATION.md` non mis à jour (gabarits/ interdit en phase de test) : ajouter « six-boulettes » à la ligne affiche.
- Pas d'ajout de HTML hors de `sites/six-boulettes-portfolio/`, `dist/six-boulettes/` ; aucun serveur lancé.

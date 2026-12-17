# ETAT le-mechoui · portfolio · construction-1 (phase 1/3), 17/12/2026

## Fait
- Gabarit retenu : guinguette (matrice dans DESIGN.md). Copie dans sites/le-mechoui-portfolio, package renommé site-le-mechoui-portfolio.
- Contenu : src/data/site.ts (+ src/data/carte.json généré depuis donnees.json : 59 plats, prix, noms de boissons nettoyés, « bœuf » et « méchoui » corrigés). Avis : 4 extraits Takeaway réels. Notes Takeaway et Tripadvisor.
- Pages : accueil, carte, histoire (« La maison »), commander (remplace réservation), 404. Retirées : terrasse, emporter, réservation.
- Direction artistique : palette terre cuite / majorelle / safran, 6 objets au trait redessinés, composant .motif (cartes-plats sans photo), favicon et og.jpg refaits (og.jpg : SVG rendu par sharp, texte seulement).
- Build : `pnpm build:site sites/le-mechoui-portfolio` passe (5 pages) ; noindex, mention Maquette KYW, lang fr, 0 tiret cadratin, 1 h1 par page vérifiés par script sur dist/.

## Reste (phases 2 et 3)
- Phase 2 : motion (déjà fourni par le gabarit, à vérifier : table saisissable, avis, marquee), QA navigateur (desktop, mobile 390, reduced motion, clavier), clics réels sur l'en-tête, bas de page visible (leçon variante-portfolio), contrastes des nouveaux tokens (corail-ink sur lin, lin sur majorelle), alt/aria des cartes-plats.
- Phase 3 : audit axe, LCP, RAPPORT.md (placeholders), `pnpm index`, commit dist.
- Photos : aucune photo du restaurant (bandeau Takeaway illustratif non utilisé). Option : `.claude/skills/awwwards/scripts/photos.mjs` pour 4 photos libres de plats marocains, marquées placeholder, crédit en colophon.
- Le CSS contient encore des classes inutilisées du gabarit (.grille-photos, .membre, etc.), sans effet.

## Décisions et hypothèses
- Pas de réservation de table : le CTA principal est « Commander » vers https://www.le-mechoui.be (page Takeaway). Hypothèse : c'est l'unique canal documenté.
- Horaires : tous « à confirmer » (aucun créneau inventé) ; le marquee affiche « Horaires à confirmer » et ne calcule plus ouvert/fermé. JSON-LD sans horaires.
- Téléphone principal +32 494 48 83 89 ; fixe 081 73 96 06 affiché « à confirmer ».
- Les cartes de « La table » reprennent des plats et prix réels ; les objets associés sont décoratifs, pas des illustrations exactes du plat.
- `gabarits/UTILISATION.md` non mis à jour (consigne harness : ne pas toucher à gabarits/) : à ajouter par la session mère : « guinguette | le-mechoui ».
- Aucun fichier de agents/ modifié. `pnpm index` non lancé (fichier partagé dist/index.html, phase 3).

## Pièges
- Lire un fichier de plus de 80 lignes par Read avec limit ; le hook refuse cat et sed -n au-delà.
- ObjetId est un type fermé dans site.ts : tout nouvel objet doit être ajouté dans Objet.astro et dans le type.

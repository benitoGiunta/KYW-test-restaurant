# ETAT — pizzeria-de-boninne · portfolio · construction phase 1 sur 3 (30/11/2026)

## Fait
- Gabarit **guinguette** copié (sans node_modules, dist, revues) et adapté ; DESIGN.md avec matrice de choix.
- `src/data/site.ts` (nom, baseline, adresse, tél., horaires, histoire, valeurs, photos, tirages, objets, avis d'exemple) et `src/data/carte.json` (86 plats réels, script depuis donnees.json).
- 7 pages : accueil, carte, la maison (`/histoire/`), terrasse, à emporter, réserver, 404. Footer KYW, noindex, mention maquette présents sur chaque page (contrôlés par grep sur dist).
- Palette noir et or du logo, objets pizza et tomate redessinés, favicon, OG.
- `scripts/q.sh build node scripts/build-site.mjs sites/pizzeria-de-boninne-portfolio` : OK, 7 pages, dist 960 Ko.

## Reste (phases 2 et 3)
- QA navigateur : hero (titre « La Dolce Vita, » + « à Boninne » en Zodiak mega : vérifier débordement à 320 à 1440), objets saisissables, 6 tirages sur la scène et le rail mobile, header cliquable (mini-script Playwright de la leçon), bas de page avec footer KYW.
- Mesure `scrollWidth` à 320/360/390, contrastes axe, `loading` et `srcset` des tirages.
- Photos : une seule source (histoire.jpg 800x534, probablement du stock) ; tirer des photos libres (`photos.mjs`) si la phase 2 le décide.
- Animations avancées (non touchées : moteur et motion du gabarit inchangés).
- `pnpm index` puis publication par la session de correction.

## Décisions et hypothèses
- forno écarté : déjà attribué à dolce-vita-wepion (même enseigne). `gabarits/UTILISATION.md` NON mis à jour (gabarits/ protégé) : ajouter « guinguette | pizzeria-de-boninne ».
- Pas de tirage libre en phase 1 (picsum générique, peu de sens pour de la nourriture) : 5 recadrages de la photo du four + logo sur fond noir, tous marqués « illustratif » sauf le logo.
- « Depuis 12 ans » : constante `anciennete` (site actuel, à confirmer).
- Réservation : pas d'outil ; boutons vers le formulaire du site actuel (`#contact`) et téléphone.
- Avis : aucun réel affiché (null) ; 4 cartes « Exemple d'avis » paraphrasant la tonalité du dossier.
- Terrasse : mention tierce (Wanderlog), page entière marquée illustrative.

## Placeholders
photo du four et ses 5 recadrages (illustratif), 4 avis d'exemple, page terrasse (points avec *), e-mail (non affiché), GPS (aucun lien carte précis : recherche OSM par adresse), livraison (zone et frais non précisés).

## Pièges
- Tirages déjà en `/photos/s/` : `petite()` des pages normalise le chemin (pas de `/s/s/`).
- Gabarit protégé : aucune correction reportée dedans ; `geo` rendu optionnel côté site seulement.

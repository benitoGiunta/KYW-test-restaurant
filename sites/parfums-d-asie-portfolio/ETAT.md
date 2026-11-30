# ETAT — parfums-d-asie · portfolio · phase 1 (construction-1)

## Fait
- Gabarit ardoise copié (sans dist/ node_modules), package renommé, DESIGN.md (matrice, décisions).
- Contenu : `src/data/site.ts` + `src/data/carte.json` (116 plats, 8 catégories, 5 menus, horaires réels, adresse, tél., e-mail du site).
- Pages : accueil, carte, menus (`/formules/`), salle, maison (`/histoire/`), réservation, 404, statiques, noindex, mention KYW (pied du paquet).
- Photos WebP (8 de salle + hero 1800/960), OG 1200x630, favicon. `scripts/q.sh build node scripts/build-site.mjs sites/parfums-d-asie-portfolio` passe (7 pages, dist 3,2 Mo).

## Reste (phases 2 et 3)
- Animations et QA navigateur (shoot, audit, clics d'en-tête, bas de page 1440, mobile, reduced motion).
- Supprimer les anciennes photos du gabarit encore dans `public/photos/` (apercu-*, chef-*, cuisine-*, plat-*, service-*, equipe-*, dessert-*, portrait-*, salle-ampoules, salle-bar-panoramique, salle-clients-bar*, salle-banquette-960, bar-cocktails, logo.png ancien, logo-pictogramme.svg) : le `rm public/photos/*` a été refusé par le contrôle de sécurité ; elles partent dans dist (~3 Mo) et ne sont pas utilisées.
- Mise en page à vérifier : onglets (3 libellés longs en mobile), lignes à 116 plats, bloc spécialités, `.ex` / aperçu flottant inutilisés (code gardé, balises `data-apercu` vides), CSS mort (`.jour`, `.cadeau`).
- Loader / logo : image du logo non utilisée (404x115, petite) ; nom en texte.
- `gabarits/UTILISATION.md` : ajouter parfums-d-asie à ardoise (protégé, non fait).

## Décisions / hypothèses
- Ardoise retenu malgré 3 usages (carte longue). Onglets par temps du repas car carte identique midi et soir.
- Rien d'inventé : pas de description de plat, d'avis, d'équipe, d'histoire de fondation, de bon cadeau, de privatisation ; `placeholder` partout `false`. Aucune photo libre ajoutée (rien de la cuisine : à décider en phase 2, flag placeholder obligatoire).
- Photo 08 (visages) écartée. Prix affichés tels que dans donnees.json (site actuel), « à confirmer ».
- Réservation : e-mail du site (affiché par lui) et téléphone ; formulaire = mailto, max 20 couverts arbitraire.
- Notes Tripadvisor / Restaurant Guru non affichées (écart 4,3 / 2,4, à confirmer).

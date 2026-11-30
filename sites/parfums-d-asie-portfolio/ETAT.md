# ETAT — parfums-d-asie · portfolio · phase 3 (QA) faite

Phase 3 : axe label-content-name-mismatch corrigé (a.spec sans aria-label), rebuild OK, RAPPORT.md écrit. Reste : voir RAPPORT.md (points ouverts).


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

## Phase 2 (construction-2) — fait
- Signature « la carte se réécrit » : champ « Un numéro, un plat » au-dessus des onglets (JS seul, `hidden` retiré au chargement). Chaque frappe efface puis réécrit les lignes restantes (clip-path, 24 premières, stagger 0,025) ; recherche par numéro (préfixe) ou mots (sans accents) ; compteur « N plats sur 116 » en `aria-live` ; état vide explicite ; bouton Effacer et Échap ; onglets masqués pendant la recherche, tous les panneaux ouverts ; sans JS le champ n'apparaît pas et toute la carte est visible.
- Chaque ligne porte `id="plat-NN"` ; les 4 spécialités de l'accueil sont des liens : ouvrent le bon onglet, défilent (smooth, `auto` en reduced motion) et surlignent la ligne 2,6 s ; `#plat-62A` dans l'URL fait de même (hashchange).
- Onglets : titres plus petits, alignés à gauche, `text-wrap: balance` (3 lignes de 100 px en 1440 avant, 1 à 2 maintenant) ; ligne de plat à retrait suspendu (le texte qui passe à la ligne s'aligne sous le nom, pas sous le numéro) ; colonne de numéro fixe dans les spécialités.
- Mobile : en-tête sans débordement à 360 px (scrollWidth 366 → 360) ; onglets 0,95 à 1,25 rem ; champ de recherche adapté. Vérifié 1440, 390, 360 : `scrollWidth` = largeur sur les 6 pages.
- Reduced motion : mêmes fonctionnalités sans animation (lignes sans clip, scroll `auto`, pas de marquee animé) ; aucun texte à opacité 0 sur les 6 pages.
- Réservation : message d'état `aria-live` après envoi (messagerie qui s'ouvre, rien d'envoyé, repli par téléphone), bordure rouge sur `:user-invalid`, focus visible.
- Finitions : 33 anciennes photos du gabarit (apercu-*, chef-*, cuisine-*, plat-*, service-*, equipe-*…) supprimées de `public/photos/` (dist 3,2 → 1,4 Mo) ; CSS mort `.jour*` et `.cadeau` retiré.
- Contrôles (Playwright maison, 1440 / 390 / 360, normal et reduced) : 0 erreur console, 6 pages ; clics réels sur chaque lien d'en-tête (URL change, `elementFromPoint` = `<a>`) ; bas de page à la molette : mention « Maquette KYW… » et pied KYW visibles ; recherche (40 → 1 plat, canard → 14, zzzz → vide), effacement, clic de spécialité (62A : onglet « Les plats », ligne visible, surlignée).

## Reste (phase 3 / captures)
- Shoot et audit complets non faits (agent captures) : LCP, axe, clavier complet, hover, 404.
- Hero de l'accueil : à droite du nom, ~55 % du 1440 reste vide (pas de photo de plat) ; un élément visuel serait un plus (hors budget, photo libre = placeholder obligatoire).
- Message de validation natif du navigateur (langue du navigateur) ; `pnpm index` et `gabarits/UTILISATION.md` non faits (index partagé, gabarits protégés).
- Onglets en mobile : le 3e titre passe sur 3 lignes à 390 px (barre collante ~100 px) ; acceptable, à réduire si la revue le note.

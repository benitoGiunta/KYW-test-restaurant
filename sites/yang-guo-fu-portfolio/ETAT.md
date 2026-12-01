# ETAT : yang-guo-fu-portfolio, phase 1 sur 3 (construction-1, 01/12/2026)

## Fait
- Gabarit « affiche » copié et adapté ; matrice et décision dans DESIGN.md.
- `src/data/site.ts` réécrit depuis le dossier ; aucune donnée inventée (e-mail, GPS, réseaux, avis, histoire, équipe : null ou retirés).
- Pages : accueil, carte, le-malatang, venir, 404 (histoire / réservation / à emporter du gabarit supprimées).
- Photos : 8 visuels WebP (max 1800 px, sans agrandissement) dans `public/photos/`, OG image, favicon orange.
- `Plat.astro` redessiné (bol, ingrédients, bouillon, sauce, piment) ; jeton `--rouge` = #e04a00.
- Build OK : `scripts/q.sh ygf-build node scripts/build-site.mjs sites/yang-guo-fu-portfolio` (5 pages, dist 1,4 Mo).
- `noindex, nofollow`, mention maquette et KywFooter présents (hérités du gabarit, vérifiés dans dist).

## Reste (phases 2 et 3)
- Animations : valider le driver « empile » avec 5 couches, marquee, galerie épinglée, pastille ouvert/fermé (dimanche sans créneau, vérifier le libellé).
- QA navigateur : mesures de largeur (h1 « Yangguofu » à 390 px), débordements, contraste noir sur #e04a00 et crème sur vert, clics d'en-tête réels, capture du bas de page.
- Vérifier `srcset`/tailles des photos de 645 px en galerie (cartes larges), alt, liens externes (online_order).
- Vérifier la pastille d'en-tête : elle lit `site.horaires` ; texte de repli « Lun. à sam. · midi et soir ».
- Rédiger RAPPORT.md (placeholders : aucun ; liste des champs `null`).

## Décisions / hypothèses
- Aucune réservation de table : bouton « Commande en ligne » (url du site actuel `/online_order/`, contenu non vérifié).
- Dimanche : « non communiqué » (pas de créneau) ; téléphone du site (081 60 08 89) retenu, pas le numéro de restaurants.json.
- Prix : seulement 3,49 € les 100 g, minimum 400 g ; bouillons et sauces numérotés.
- Plan de la section « Venir » : schéma illustratif sans repère géographique (pas de GPS).
- `gabarits/UTILISATION.md` non mis à jour (gabarits/ protégé) : ajouter « affiche : makimono, yang-guo-fu ».
- Piège : `rm public/photos/*` est refusé ; dossier recréé par tar avec exclusions.

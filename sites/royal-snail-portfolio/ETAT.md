# ETAT — royal-snail · portfolio · phase 1 (construction-1)

## Fait
- Gabarit **velours** choisi (matrice dans DESIGN.md), copié, renommé `royal-snail-portfolio`, build OK (`dist/royal-snail/portfolio/`, 7 pages).
- Ground aubergine `#2b2033` / `#130e18`, cuivre conservé ; sigle « RS », favicon et og.jpg refaits.
- `src/data/site.ts` + `carte.json` : données du dossier (carte complète, 2 menus, horaires, adresse n° 23, tél. 81 57 00 23, hôtel et chambres).
- Pages : accueil, `/menu/`, `/carte/` (nouvelle mise en page de la carte), `/maison/`, `/hotel/`, `/reservation/`, 404.
- 12 photos converties WebP (`public/photos/`), galerie en N&B.

## Reste (phases 2 et 3)
- QA navigateur : shoot/audit, clics réels de l'en-tête, bas de page 1440 (leçon intégrée), mobile, reduced motion.
- Vérifier les recadrages `attention` (brigade-nb, chap-terrasse, facade-piscine en triptyque) et les galeries très larges (bar, mur végétal 900x338).
- Animations : le gabarit les apporte (rideau, compteurs, onglets) ; `data-allume` retiré de la citation (plus de mots à allumer, voulu).
- RAPPORT.md (placeholders, shoot/audit) ; mise à jour de `gabarits/UTILISATION.md` (royal-snail → velours), non faite car gabarits/ interdit dans cette tâche.

## Décisions et hypothèses
- Adresse : Avenue de la Plante 23 (le 22 du site non repris) ; adresse BCE et téléphone restaurants.json écartés (dossier).
- E-mail info@theroyalsnail.com affiché (site client). Dimanche « fermé (à confirmer) ».
- Aucune citation d'avis : section « La carte » (énoncé issu de la carte) + note Trouve Ton Resto 4,4/5 (16 avis, 4,375 arrondi).
- Chiffres : 4 services, 62, 30, 1 heure (tous prouvés). Chapitres « chefs » et « année » supprimés.
- Distinctions : Michelin et Visit Namur présentés comme simples fiches, pas comme récompense.
- Placeholders `placeholder: true` : aucun ; manques signalés : photos de plats, histoire, avis. Textes wellness/séminaire limités aux faits du dossier et des photos.
- Pas de dist/ dans le dossier du site ; `pnpm index` à relancer après la phase finale.

# ETAT — phase 3 (QA) terminée
- Corrections : dégradé « L'hôtel » (z-index photos + aubergine), scrim hero aubergine. Build OK, RAPPORT.md écrit.
- Reste : shoot/audit complet (axe, LCP, reduced motion) non fait ; `pnpm index` fait ici.

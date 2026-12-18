# ETAT — le-darville · portfolio · phase 1 sur 3 (construction-1)

## Fait
- Gabarit velours choisi (matrice dans DESIGN.md), copié dans `sites/le-darville-portfolio/`, UTILISATION.md mis à jour.
- `src/data/site.ts` entièrement remplacé (dossier + donnees.json) : carte complète avec prix, 3 menus, horaires, congés 2027, histoire, équipe, citation L'Avenir, distinction Michelin, offres Villa Barabas, chiffres prouvés (73, 5, 200, 20), 22 photos avec alt.
- 7 pages : accueil, `/menu/` (La carte), `/carte/` (Les menus), `/histoire/` (La maison), `/barabas/` (ex-privatisation), `/reservation/`, 404. En-tête et pied de page renommés ; pied de page : `<footer>` du site remplacé par `<div>` (un seul contentinfo, celui de KywFooter).
- Photos converties (public/photos/), favicon, og.jpg. Accent orange du monogramme.
- `pnpm build:site sites/le-darville-portfolio` passe (7 pages), noindex et mention Maquette KYW présents.

## Reste (phases 2 et 3)
- Aucune capture ni QA navigateur faite : vérifier le hero mobile 390 (« D'ARVILLE » ne tient peut-être pas : `base.css` ligne ~276 plafonne le nom pour « POTES »), la galerie N&B (hauteurs `haute/basse/moyenne` prévues pour d'autres ratios), `.menu__liste` avec 3 rubriques, filigrane « 20 » de La maison.
- Clics réels sur l'en-tête, capture du bas de page (lecon variante-portfolio), audit axe, RAPPORT.md.
- Le gabarit conserve `motion/setup.ts` et l'engine tels quels ; aucune animation ajoutée.
- Phase 2 : adapter la signature si besoin ; vérifier le contraste de l'orange sur les boutons.

## Décisions et hypothèses
- Horaires de services (12:00 à 14:00, 19:00 à 21:00) = illustratifs, signalés sur /reservation/ ; jours prouvés.
- Chapitre « 20 ans » cite l'affiche de février 2025, pas de date d'ouverture.
- Julien Bouillé : rôle `rolePlaceholder` (source secondaire). Traiteur de fêtes : texte `textePlaceholder` (procédure « à emporter » non prouvée, à reformuler en phase 2 si doute).
- Citation : titre d'article L'Avenir (07/06/2020), pas un avis. Aucun avis client, aucun Instagram.
- Chèque cadeau sans montants (inconnus). Bon Plan 45 € = décembre 2026 uniquement.
- Michelin Plate / 3 radis non utilisés (à confirmer).

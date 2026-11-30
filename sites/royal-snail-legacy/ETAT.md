# ETAT · royal-snail legacy · construction-1 (phase 1 sur 3)

## Fait
- Audit sloplint `--before` du site d'origine, AUDIT.md.
- Deal (3 thèmes), draw 5ac8d0, scaffold Atelier, stamp et dérogations dans `src/styles/page.css`.
- DESIGN.md (Picks, Approche, Thème, Composants, Sur-utilisation 1 à 8 cochées), comp.md, 2 comps.
- 12 photos du client en WebP (`public/photos/`), polices Sentient 300/400 et Hanken copiées de champs-elysees-legacy.
- 7 pages statiques : `/`, `/nos-chambres/`, `/wellness/`, `/seminaire/`, `/la-table-du-royal-snail/`, `/contact/`, `404`. Emploi renvoie au site d'origine (page non sauvegardée).
- Données : `src/data/site.ts`, `carte.json` (copiés de `donnees.json`, apostrophes et insécables). Build `scripts/q.sh build pnpm build:site sites/royal-snail-legacy` passe ; noindex, KywFooter et mention vérifiés sur les 7 pages.

## Reste (phases 2 et 3)
- Nav mobile (menu), états des contrôles (hover, active), un reveal CSS, jour courant des horaires.
- sloplint `--render` sur serveur de dev (le lint de `dist/` ne voit pas le CSS externe), captures desktop et 375, contrôle du premier écran à 1280 x 800 (la carte du hero), 80 mots par écran.
- Références Hallmark non lues faute de budget : macrostructure choisie, `layout.md` § 6-7, `gates.md` § 1 à 5, `craft.md`, `imagery.md`, `patterns.md`, `design-md.md`, `comp.md`.
- Refaire la capture de c1 (sortie distincte), RAPPORT.md, JSON-LD, `og.jpg`, favicon définitif (logo client de 222 px non utilisé).
- Phase 3 : les trois questions de reproduction du comp, finish review.

## Décisions et hypothèses
- Macrostructure : annuaire multipage gardé ; hero Poster sur l'accueil ; la table en bouton principal (job : réserver une table), chambre en second (Cubilis).
- Adresse : n° 23 (dossier) ; dimanche affiché « Fermé (à confirmer) » avec `data-placeholder`.
- Aucun avis, métrique ni histoire repris (aucun récupérable). Wellness : horaires absents, un slot `.fill`. Offre wellness expirée (30/01/2026) supprimée.
- Descriptions de chambres tronquées (« … ») non reprises ; notes limitées aux phrases complètes.
- Photo 03 (table dressée) illustre la table sans affirmer qu'elle est celle du restaurant (alt neutre).
- Piège : un composant Astro ne doit pas avoir de prop nommée `slot` (lue comme nom de slot, la figure disparaît) ; renommée `zone`.

# RAPPORT QA : brasserie-126 / portfolio (phase 3)

## Résultat
- Build final : OK (`scripts/q.sh qa-build node scripts/build-site.mjs sites/brasserie-126-portfolio`, 6 pages).
- Captures de l'agent « captures » : 0 erreur console, 0 requête en échec, 0 débordement, clavier sans blocage, 0 FAIL audit (12 WARN, faux positifs ou répétitions d'horaires).
- Contrôle ciblé après correction (1440 et 390, 5 pages) : scrollWidth = innerWidth, 0 image cassée, 0 erreur console.

## Corrections
1. Pastille « attrapez-moi » (accueil, desktop et mobile) : le texte circulaire (3 répétitions) dépassait la circonférence et se chevauchait. Réduit à 2 répétitions avec `textLength="270"` (`src/pages/index.astro`). Vérifié par capture de la pastille : lecture continue, sans chevauchement.

## Non corrigé (justifié)
- 404, axe `color-contrast` (2 nœuds, 4,36:1) : `.kyw-footer__note` du paquet partagé `packages/kyw-footer`, hors périmètre de la variante.
- WARN robots/sitemap et 404 sans h1 de `audit.mjs` sous `base` : faux positifs connus. « Skip link » non testé : faux positif connu.
- Pages histoire, terrasse, carte, réservation sans dossier de captures de l'agent : vérifiées ici par défilement réel (histoire : sections « hôtes » et « À table » complètes ; invisibles seulement en capture fullPage, artefact de reveal).
- Grille « À table » : 6 tirages en 4 + 2, trou à droite de la 2e rangée (acceptable, photos libres provisoires).
- Titre de la table de l'accueil proche des tirages en 1280x720 (marge faible, signalé en phase 2).

## Placeholders
- 33 entrées `placeholder: true` dans `src/data/site.ts` : 10 photos libres Unsplash (crédits sur la page la maison), carte longue d'exemple (plats et prix, bandeau « exemple »), avis d'exemple (« Exemple d'avis »), tirages de la table.
- Données réelles : adresse, téléphone, e-mail, horaires, histoire, Facebook, photo charcuterie (851x315). Aucune note d'avis affichée.
- À valider avec le restaurant (alerte faillite du dossier) : tout le contenu au présent.

## Leçons structurelles
- Un texte sur `textPath` doit tenir dans la circonférence : utiliser `textLength` (voir data/usage/test-4/lecons-proposees/brasserie-126.md).

# ETAT · loco-lunch · legacy · phase 1 sur 3

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`), deal/draw/scaffold (Halftone, seed ci-dessus), stamp, `comp.md` (2 comps, c1), `DESIGN.md`.
- Site Astro : accueil, Loco, La carte, Business lunch et event, Contact, 404 ; données dans `src/data/` (carte et photos du client uniquement) ; 12 photos + 4 tuiles du logo en WebP.
- Build `pnpm build:site sites/loco-lunch-legacy` passe ; 6 pages avec pied KYW, noindex, mention.
- sloplint src `--render --url` : 0 FAIL sur le dernier passage hors faux positif 73 (légende du hero, corrigé par z-index, à relancer) ; reflex 59 et 26b ouverts (waive refusé).

## Reste (phases 2 et 3)
- Phase 2 : un reveal, popover de nav à vérifier, états de bouton, QA navigateur (375, 1280, 1920), contraste mesuré, comps c1/c2 comparées côte à côte (captures écrasées).
- Phase 3 : sweep sloplint, reflex 59 et 26b, RAPPORT.md, leçons, `pnpm index`, entrée de `$LOG` (`.hallmark/log.json` : les entrées deal/draw y sont déjà).

## Décisions et hypothèses
- Horaires : lundi-vendredi 11 h à 14 h (site client) ; le Petit Futé dit 14 h 30 : à confirmer.
- Aucune note ni nombre d'avis (Restaurant Guru, Nonoresto non repris : tiers non confirmés).
- /actu supprimée (vide). Aucun placeholder fictif ; aucune photo de plat fini n'existe : à fournir ou à générer plus tard.
- Texte « L'aventure » repris mot pour mot de l'accueil du site client ; « Ursule et Petula » et « mesures anti-COVID » viennent du site /loco via donnees.json.
- Lien carte : OpenStreetMap (coordonnées de donnees.json).

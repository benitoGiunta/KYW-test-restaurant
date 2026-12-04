# ETAT : de-vous-a-nous · awwwards · construction-1 (phase 1 sur 3)

## Fait
- Concept « La lettre qui change » (DESIGN.md : brief, 3 concepts notés, Concept Card, système, checklist 1 à 18 prouvée).
- Scaffold, engine verbatim (copié de le-royal-awwwards), Base.astro (head complet, JSON-LD Restaurant, noindex, KywFooter), polices Sentient et Instrument Sans.
- `src/data/site.ts` (données réelles de donnees.json), 17 photos du client via astro:assets.
- 5 pages : `/`, `/carte/`, `/histoire/`, `/reservation/`, 404 ; mise en page statique complète. Build OK (`pnpm build:site`), `dist/de-vous-a-nous/awwwards/` + `pnpm index`.
- Mesures hero aux 4 viewports : CTA dans la flottaison, aucun débordement horizontal.

## Reste (phases 2 et 3)
- Signature : la lettre v vers n (Pile.astro, attributs `data-pile-vous` / `data-pile-nous` déjà posés), repos animé, reveals (`data-split`, `data-reveal` avec `data-intro`), transition (setup.ts minimal : un seul volet), hovers à vérifier au navigateur.
- QA navigateur complète (shoot, audit, axe, clavier, reduced motion, LCP), tâches RAPPORT.md.
- og.png composé depuis le hero actuel (régénérer après la phase 2) ; favicon-32 et apple-touch sont des versions PIL simples.

## Décisions et hypothèses
- Pas de loader, pas de GL (justifié dans la Concept Card).
- Horaires : bloc Info du site (fermé lun, mar, sam midi, dim soir) + plages Restaurant Guru « à confirmer » ; affichés avec la mention « à confirmer ». Contradiction du dossier (« sauf le mardi » vs lundi aussi) : bloc Info retenu.
- Menu dégustation : le dossier liste quatre couples ; le rattachement « Saint-Jacques ou ravioles = seconde entrée (menu à 52 €) » est une hypothèse ; supplément fromages 12 € repris tel quel.
- Aucun avis, note, Michelin ou Gault&Millau affiché. Baseline `placeholder: true` (non affichée telle quelle sauf dans la donnée).
- Pas de lien RestoBookings (URL inconnue) : tel et e-mail seulement.
- Budget de prix : le dossier contredit (± 40 € vs 50 à 90 €), non affiché.

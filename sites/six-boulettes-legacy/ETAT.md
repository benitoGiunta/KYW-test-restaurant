# ETAT · six-boulettes · legacy · construction-1 (phase 1 sur 3)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`), approche conservée, deal/draw/scaffold/stamp (Halftone, draw a75421), `comp.md` (c1 retenue), `DESIGN.md` (Picks, Approche, Composants, checklist).
- Contenu réel dans `src/data/site.ts` (rien d'inventé, aucun placeholder).
- Pages statiques : `/` (hero Ledge, 600 g + 4 étapes, catalogue de 7 classiques, bande énoncé, à la maison, groupes/livraison/événements, horaires), `/carte/` (5 sections, Rows), `/404.html`. Pied KYW, noindex, mention sur les 3 pages.
- Build OK (`pnpm build:site sites/six-boulettes-legacy` → `dist/six-boulettes/legacy/`) ; sloplint src sans rendu : 0 FAIL, 1 WAIVED (23).

## Reste (phases 2 et 3)
- Phase 2 : menu mobile et lien actif, barre d'appel collante mobile (draw : sticky action bar), états des contrôles, jour courant dans les horaires, un reveal, trois questions de reproduction du comp, QA navigateur (375, 1280, 1920).
- Phase 3 : sloplint `--render` (aucun rendu lancé en phase 1), gates jugées § 5, revue, RAPPORT.md, Sweep du Picks.

## Décisions et pièges
- Une seule route de contenu en plus de l'accueil : les 8 pages de menu MimP fusionnent dans `/carte/` (ligne `dropped`).
- Portrait des frères non repris (rendu retouché ou généré, à confirmer) ; photos de plats gardées avec mention « à confirmer » dans le crédit du pied.
- Polices Ultra et Chivo hébergées en `.ttf` (pas de convertisseur woff2 dans l'environnement : fontTools absent) ; à convertir si le poids pose problème (~290 ko au total).
- Plateformes Uber Eats et TakeAway : pas d'URL dans les données, donc citées en texte sans lien.
- Hypothèse : « Fermé jours fériés » repris du site ; mercredi soir Uber Eats dès 18:00 non repris (à confirmer).
- Hero de la carte à surveiller en phase 2 (paragraphe d'une phrase) ; `scroll-padding-top` du scaffold à vérifier sous la barre sticky de 75 px.

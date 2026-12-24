# ETAT · evrard-avocat portfolio · phase 1/3 (24/12/2026)

## Fait
- Gabarit d11 copié et adapté : `src/data/site.ts` (tout le contenu), toutes les pages, en-tête, pied, panneau, photos WebP, logo, favicon, og.jpg.
- Build OK (`pnpm build:site sites/evrard-avocat-portfolio`), 18 pages. Greps : mention maquette et noindex partout, liens internes présents, aucun résidu du gabarit.
- Grep déontologie : « spécialiste » (titre publié par le cabinet), « experts » et « expertise » (médecins), pourcentages CSS. Rien d'autre.

## Reste (phases 2 et 3)
- Captures, shoot/audit, contrôle navigateur (liens d'en-tête, pied KYW, débordements à 390 : longueur des lignes du panneau « sur la route ? », « Des factures »).
- Motion : vérifier que le moteur du gabarit fonctionne avec les nouveaux blocs (`.ligne--bleue`, monogramme).
- Vérifier les contrastes sur fond bleu (`.muted`, `.link`, boutons) et la taille du logo d'en-tête.
- `pnpm index`, push (non faits : arbre partagé avec d'autres agents).

## Décisions
- « Avocat » sans barreau local (non prouvé). Titre de spécialiste repris du site, non recoupé à l'annuaire.
- Droit de la famille : une seule phrase (page Matières).
- Question gratuite en roulage, « plus de 20 ans », avis clients, formules « sans payer » : non repris.
- Téléphone principal 083 611 081, mobile 0479 576 570.
- Deux numéros BCE cités dans les mentions ; divergence à signaler au cabinet.

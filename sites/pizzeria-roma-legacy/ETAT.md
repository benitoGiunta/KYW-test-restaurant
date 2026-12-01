# ETAT · pizzeria-roma · variante legacy · construction-1 (01/12/2026)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before*`), approche conservée, deal (Vellum 1/3), draw 491658, scaffold, stamp, 2 comps (c1 choisie), `DESIGN.md` (Picks, Approche, Composants, Sur-utilisation).
- Contenu : `src/data/site.ts` (coordonnées, horaires, zones, photos) et `src/data/carte.json` (94 plats générés depuis `donnees.json`, prix en deux colonnes pour les pizzas).
- 8 pages statiques : /, /menu/, /pizzeria-roma/, /sur-place/, /livraison/, /a-emporter/, /contactez-nous/, 404. Composants Nav, Photo, Horaires, Footer, Base.
- Build OK (`dist/pizzeria-roma/legacy/`), sloplint `src` 0 FAIL, noindex, mention KYW et pied sur les 8 pages (grep).

## Reste (phases 2 et 3)
- Phase 2 : `sloplint --render` et captures (aucune faite ici), fold à 1280x800, mobile 375 (menu `<details>`, barre d'ancres sticky de la carte), états des 8 contrôles et du formulaire (`data-endpoint=""`, validation), les trois questions de reproduction de `comp.md`, aucune animation (thème immobile).
- Phase 3 : sweep, `RAPPORT.md`, revues, `pnpm index`, commit final.

## Décisions et hypothèses
- Macrostructure Photographic gardée ; Bento du tirage écarté. Hero Counter.
- Photos : 8 du client ; carpaccio écartée (verre « Brasserie Balleux », autre enseigne), logo (blanc sur noir), mosaïque (qualité 2) ; salle recadrée (coins blancs de l'image inclinée) ; `data-alt` = ce qu'elle montre.
- Réécrit : coquilles (« Rafaelle » en Raffaele, « Margherita de Savoie » en Marguerite de Savoie, « chaire » en chair, « olives noire », « oeuf » en œuf, « une seul », « mondiale »). Les dates des flyers (nouveautés du 09/11 au 22/11/2026) ne sont pas reprises : passées.
- Retirés (dropped) : bandeau cookies, carrousel de 3 vignettes de 400 px, boutons de partage, téléchargement des 4 PDF (la carte complète est maintenant en HTML), champs CV et lettre de motivation du formulaire, crédit E-net Business.
- Aucune donnée fictive : zéro `data-placeholder`, aucun slot `.fill`. Avis, équipe, e-mail absents car inconnus. Note Google et autres notes de tiers non reprises.
- Footer : horaires dits une fois, dans le pied ; l'accueil clôt sur adresse et réservation.
- `sites/_test-legacy/` n'existe pas : `astro.config.mjs` copié de `bayti-legacy`. Polices Grenze copiées de `atelier-de-bossime-legacy`, Hanken de `le-ponti-2-awwwards`.
- À vérifier au client : adresse e-mail, avis, parking, si la page « organisation d'évènements » et « nos services en ligne » du site d'origine doivent exister (liens non repris, pages vides).

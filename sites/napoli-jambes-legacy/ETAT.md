# ETAT · napoli-jambes legacy · construction-1 (phase 1 sur 3) · 2026-11-30

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.*`), deal/draw/scaffold/stamp (Solstice 3/3, draw 88717d), comp (2 construits, c1 retenu, `comp.md`), `DESIGN.md` (Picks, système, composants, cases 1 à 8).
- Contenu : `src/data/site.ts` (adresse, tel, horaires, avis verbatim, photos), `src/data/carte.json` (144 articles, 9 catégories, typographie corrigée).
- Pages statiques : `/` (hero Counter, comptoir, carte Index+Rows, bande avis, horaires et lieu), `/review`, `/contact`, `/colofon`, `404`. Nav slab + Popover, barre d'action mobile, colophon, KywFooter, noindex sur chaque page.
- Build : `scripts/q.sh build pnpm build:site sites/napoli-jambes-legacy` OK, `dist/napoli-jambes/legacy/`. sloplint page.css : 0 FAIL.

## Reste (phases 2 et 3)
- Phase 2 : un reveal CSS au plus, états des contrôles (`:active`, `:disabled`), anneau de focus à vérifier, jour courant du Schedule testé, Popover du menu testé, sticky de l'index de la carte à vérifier à 1280.
- Phase 3 : `sloplint --render` sur les 4 routes + 404, hero review, grep des liens sur `dist/`, RAPPORT.md, mobile 375 (index défilant, barre d'action, noms de plats longs), `pnpm index`.

## Décisions et hypothèses
- Draw : Conversational FAQ échangé contre Index (144 articles, aucune question-réponse dans la matière). Hero Counter, nav slab, footer colophon repris.
- Thème Solstice : la photo générique d'origine est déjà rouge, orange et crème ; Squeeze écarté (déjà Bayti), Vellum écarté.
- Lien « Commander en ligne » : vers https://www.pizzeria-napoli-jambes.be (wiring d'origine, module Takeaway.com), `rel="noopener"`.
- Téléphone 081 30 45 51 : annuaires tiers (resto.be, Bizique), absent du site client : à confirmer. Horaires : ceux du site client ; Namur CentreVille donne d'autres horaires (12:00-14:00 / 18:00-22:00, fermé sam-dim) : à confirmer.
- Avis : les 7 du site d'origine mot pour mot avec prénom et date, négatif inclus ; note 4,5 sur 952 reprise du site d'origine (clients Takeaway.com). À vérifier avec le client.
- Deux images stand-in : (1) image générique Takeaway (hero, `data-placeholder`), (2) photographie de bibliothèque d'une pizza enfournée, par Øyvind Holmstad, CC BY-SA 4.0 (bande avis). La bibliothèque n'avait rien d'autre sur la pizza napolitaine. À remplacer par des photos du restaurant.
- Abandonnés (`dropped` au stamp) : panier, bannière de cookies, liens Conditions, Confidentialité, Cookies (pages de la plateforme).
- Ajout hors origine : la barre d'action mobile (Commander, Appeler) reprend deux actions existantes.
- Aucune donnée inventée : slots `.fill` : 0 ; e-mail, réseaux, histoire absents.

## Pièges
- `q.sh` est obligatoire pour tout `node` (hook) ; la bibliothèque de photos ne répond qu'à quelques sujets (pizza, tomatoes basil) ; `capture.mjs` ne prend qu'une URL par appel.
- Polices copiées depuis `dist/le-servais/legacy/fonts/` (Archivo, Archivo Narrow) et `dist/les-potes-au-feu/legacy/fonts/` (Yeseva One).

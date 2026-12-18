# ETAT · diabolo-events-legacy · construction phase 1 (18/12/2026)

## Fait
- Audit (AUDIT.md, `.hallmark/before.*`), approche conservée, deal et draw (seed 56d133, Feature Stack refusé), scaffold Piste, stamp, DESIGN.md (Picks, Approche, Tokens, Composants, Sur-utilisation), comp.md (c1 retenu).
- Build qui passe : `dist/diabolo-events/legacy/` (index, entreprises, 404). Pied KYW, noindex et mention présents sur les trois pages (grep).
- Pages statiques : accueil (hero, tableau, règlement, formules, photo, carte, Qualifs, inscription, Grand Prix privé, FAQ, horaires) et `/entreprises/` (hero, atouts, formules, formulaire de devis).
- sloplint rendu : accueil 1 FAIL, 0 REFLEX ; entreprises 0 FAIL, 0 REFLEX.

## Reste (phases 2 et 3)
- FAIL 58 ouvert sur l'accueil (135 mots à y≈8050) : réduire FAQ ou horaires, ou espacer.
- Barre du bandeau qui se rétracte, jour courant dans les horaires, un reveal, formulaire de devis (états, `data-endpoint=""`, message de réception), disclosure FAQ, états hover/active à vérifier en navigateur.
- QA navigateur (captures 375/768/1440, clavier), hero review, jury ; entrée `$LOG` à finaliser (écrite en phase 1, signature et sections).
- Trois questions de reproduction de comp.md.

## Décisions et hypothèses
- Établissement hors Namur (Mettet) : signalé au dossier ; site conservé tel quel.
- Rouge et jaune d'origine remplacés par le cobalt de Piste (redesign full) ; logo (gris foncé et rouge) sur fond clair ou sur pastille papier.
- Données : `src/data/site.ts` repris du dossier (même source que les autres variantes), sans avis, équipe ni métrique. Aucun placeholder fictif ; aucun slot `.fill`.
- Le formulaire d'inscription d'origine n'existait pas dans le HTML sauvegardé : bouton vers `https://lapiste-bistro.be/#inscription` (wiring gardé), plus téléphone et e-mail.
- Fond de port : `base` par `KYW_BASE`, `public/photos/` : 3 photos et logo du client (WebP déjà < 400 ko).

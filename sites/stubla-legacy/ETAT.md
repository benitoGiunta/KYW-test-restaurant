# ETAT · stubla-legacy (3 phases sur 3 terminées)

## Fait
- Phase 1 : audit, deal/draw/scaffold, stamp, 2 comps, AUDIT.md, DESIGN.md, comp.md, 11 pages.
- Phase 2 : moulure tracée (seule entrée), survols et états, menu Popover (aria-expanded), ordre de tabulation (logo, nav, téléphone), rangées d'expertises cliquables, écran bas (844x390), formulaire validé, og.jpg composé, sloplint rendu par route (0 FAIL, 0 REFLEX), RAPPORT.md, entrée dans `.hallmark/log.json`.
- Build `pnpm build:site sites/stubla-legacy` passe.

## Phase 3 (QA)
- 8 pages capturées (390, 1440), 2 retouches typographiques, sloplint 0 FAIL / 0 REFLEX, RAPPORT.md et checklist complets, build passe.
## Reste
- `pnpm index` et publication : hors de cet agent.

## Contrôles et scripts
- `.hallmark/slop.sh routes|hero` (astro dev 6967), `.hallmark/p2.sh` (build + mesures, serveur 4867), `.hallmark/og.mjs`, `.hallmark/comp.sh`.
- Contrôle métier : ALERTES acceptables (titres en question = intertitres mot pour mot de la politique de vie privée ; « préférentielles » = annuaire, Me Stubla). Grep § 9 : « expert agréé » (mots exacts du cabinet, a_verifier), « spécialisés » et « expert-conseil » (tiers), « succès » (honoraire de résultat en complément), « garanties » (RGPD), « meilleurs délais » (contrat).

## Pièges et hypothèses
- `.hallmark/pages.py`, `fix.py`, `p2-css.py` : usage unique, ne pas relancer ; éditer `src/`.
- `.hallmark/log.json` est partagé et déjà modifié par d'autres sessions : entrée ajoutée, fichier non commité.
- Barreau « Namur-Dinant » (annuaire) partout, sauf citations des conditions générales.
- Conditions générales : mot pour mot, doublons retirés, « avocat spécialisé en droit fiscal » retiré.
- Carrière : adjectifs promotionnels et « Spécialisé(e) » reformulés.
- À vérifier par le cabinet : `data/avocats/stubla/donnees.json` > `a_verifier` ; statuette visible sur la photo du bureau (photo réelle).

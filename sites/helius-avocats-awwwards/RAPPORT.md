# Helius Avocats : variante awwwards

**Concept** : « L'ombre portée », un seul soleil éclaire le cabinet et déplace les ombres selon la matière regardée. **Stack** : Astro 5, GSAP, Lenis (pas d'OGL : les ombres sont en CSS). Base `/helius-avocats/awwwards/`.
**Lancer** : `scripts/q.sh helius-avocats-awwwards-build pnpm build:site sites/helius-avocats-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 5101`.

## Scores jury
Non évalué : le skill `jury` n'a pas été lancé dans cette passe (QA), aucun score ni estimation n'est avancé. Le regard indépendant revient à la revue.

## Mesures
| Mesure | Valeur | Source |
|---|---|---|
| LCP mobile bridé | accueil 1116 ms, matières 960 ms | QA-build.md |
| CLS | 0 | QA-build.md |
| loader | aucun | report.json |
| settledMs | 2428 et 2306 ms | report.json (accueil, matières) |
| FPS défilement | 60 bureau, 59 mobile | QA-build.md |
| axe sérieux | 0 | QA-build.md (accueil, matières, 404) |
| Débordement horizontal | aucun (7 pages, 320 à 1440) | scripts de phase 3 |
| Audit | 0 FAIL, 5 WARN | `.logs/helius-avocats-awwwards-audit.log` |
| Contrôle métier | 0 ALERTE | `.logs/helius-avocats-awwwards-metier.log` |

WARN justifiés : intitulés de matières et adresse répétés entre sections distinctes (mots du cabinet) ; `robots.txt` et sitemap cherchés à la racine par l'audit (meta `noindex` sur chaque page, `sitemap-index.xml` présent sous la base).
La ligne « §9 : expert » désigne les frais d'expert des débours (phrase du cabinet).

## QA de phase 3
- Corrigé : page Honoraires, bouton « Prendre rendez-vous » au texte invisible (`.prose a` imposait `color: inherit` au bouton) ; vérifié par capture.
- Vérifié : cabinet, honoraires, mentions, rendez-vous à 1440 et 390 ; nom, téléphone et adresse au premier écran à 320, 360, 390, 844x390, 900, 1000, 1100 ; formulaire désactivé sans JavaScript.

## Points non résolus
- [accessibilité] Accueil à 1440x800, Maj+Tab : les deux cartes d'avocats (liens de 880 px de haut) sont focalisées en partie sous l'en-tête. Elles restent visibles (WCAG 2.4.11 AA respecté) ; des cartes moins hautes le résoudraient.
- [jury] Pas de score.

## Placeholders et hypothèses (à confirmer par le cabinet)
Aucun contenu illustratif hors la mention du pied KYW.
- Barreau « Namur-Dinant » : libellé de l'annuaire.
- La politique de vie privée (01/07/2024) nomme Gilles Vandermeeren avec le numéro d'une SRL créée le 9 mars 2026 : texte repris mot pour mot, à corriger par le cabinet.
- Annuaire : les fiches portent encore les cabinets individuels, pas « Helius Avocats ».
- « Aides d'état » : rattaché au droit administratif, sans page propre.
- Honoraires : « du résultat obtenu » est repris comme critère de variation du taux horaire, avec les mots du cabinet.
- Non repris : phrase sur la réforme du livre 3 (périmée), « Expertise » et durées, liens LinkedIn et Facebook (pages « engepar »).

## Décisions de théâtre
Pas de loader (rien à charger, public pressé), pas de GL. Repos : dérive du soleil arrêtée après 5 s. Accessoire retiré : aucun dans cette passe.

## Leçons structurelles
Une, dans `data/usage/avocats-3/lecons-proposees/helius-avocats.md`.
